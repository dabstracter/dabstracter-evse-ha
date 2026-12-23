"""Data update coordinator for the DABSTRACTER P1 meter."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import DabstracterAuthError, DabstracterConnectionError, DabstracterError, P1Api
from .const import (
    CONF_ENERGY_INTERVAL,
    CONF_SCAN_INTERVAL,
    CONF_STATUS_INTERVAL,
    DOMAIN,
    FAIL_TOLERANCE,
    P1_ENERGY_INTERVAL,
    P1_SCAN_INTERVAL,
    P1_STATUS_INTERVAL,
)

_LOGGER = logging.getLogger(__name__)


def _num(value: Any) -> float | None:
    try:
        return None if value is None or value == "" else float(value)
    except (TypeError, ValueError):
        return None


@dataclass
class P1Data:
    """/api/v1/data (5 s), /api/status (15 s, may be closed) and /api/diag (once)."""

    data: dict[str, Any] = field(default_factory=dict)
    status: dict[str, Any] = field(default_factory=dict)
    diag: dict[str, Any] = field(default_factory=dict)
    # /api/energy (60 s): days / months [key, importWh, ownWh, batWh, costC, saveC], cost settings
    energy: dict[str, Any] = field(default_factory=dict)
    # export kWh at the start of today / this month (the meter keeps no export per day)
    export_base: dict[str, Any] = field(default_factory=dict)

    def status_path(self, *keys: str) -> Any:
        """Nested lookup in /api/status, None when missing."""
        cur: Any = self.status
        for key in keys:
            if not isinstance(cur, dict):
                return None
            cur = cur.get(key)
        return cur

    def value(self, key: str) -> float | None:
        """Number from /api/v1/data (the firmware leaves out what the meter does not send)."""
        return _num(self.data.get(key))

    def _record(self, list_key: str, key_field: str) -> list[Any] | None:
        """Today's / this month's record of /api/energy; an empty record before the first Wh."""
        key = self.energy.get(key_field)
        if not key:
            return None
        for rec in self.energy.get(list_key) or []:
            if isinstance(rec, list) and len(rec) > 4 and rec[0] == key:
                return rec
        return [key, 0, 0, 0, 0, 0]

    def import_kwh(self, period: str) -> float | None:
        """Grid import today ("day") or this month ("month"), kWh."""
        rec = self._record("days", "today") if period == "day" else self._record("months", "month")
        return None if rec is None else round(float(rec[1]) / 1000.0, 3)

    def own_use_kwh(self, period: str) -> float | None:
        """Solar and battery energy used in the house today / this month, kWh (None without an inverter)."""
        if not (self.energy.get("cost") or {}).get("pvKnown"):
            return None
        rec = self._record("days", "today") if period == "day" else self._record("months", "month")
        return None if rec is None else round(float(rec[2]) / 1000.0, 3)

    def cost(self, period: str) -> float | None:
        """Cost of the grid import today / this month (meter's price setting), in Ft."""
        if not (self.energy.get("cost") or {}).get("on"):
            return None
        rec = self._record("days", "today") if period == "day" else self._record("months", "month")
        return None if rec is None else round(float(rec[4]) / 100.0, 2)

    def _meter_export_wh(self, period: str) -> float | None:
        """Export Wh of today / this month from /api/energy (firmware 0.5.67+: 7th field of the record).

        None when the firmware does not send it (no record has the field), e.g. older firmware or the
        meter's cost tracking off (then the lists stay empty)."""
        list_key, key_field = ("days", "today") if period == "day" else ("months", "month")
        recs = [r for r in self.energy.get(list_key) or [] if isinstance(r, list)]
        if not any(len(r) >= 7 for r in recs):
            return None
        key = self.energy.get(key_field)
        if not key:  # meter clock not set yet (boot, before NTP): the period is unknown
            return None
        for rec in recs:
            if rec and rec[0] == key:
                return _num(rec[6]) if len(rec) >= 7 else None
        return 0.0  # no record yet for the new day / month

    def _period_unknown(self, period: str) -> bool:
        """/api/energy answered, but with today / month = 0: the meter has no valid time yet."""
        key_field = "today" if period == "day" else "month"
        return bool(self.energy) and key_field in self.energy and not self.energy.get(key_field)

    def export_partial(self, period: str) -> bool:
        """The export value misses part of the period (counter method, period began without HA)."""
        if self._meter_export_wh(period) is not None:
            return False
        return bool(self.export_base.get(f"{period}_partial"))

    def export_kwh(self, period: str) -> float | None:
        """Grid export today / this month, kWh: the meter's own figure when the firmware sends it,
        otherwise from the export counter and the stored start value."""
        if self._period_unknown(period):
            # the meter just booted and has no clock yet: report nothing rather than a value that
            # would look like a reset to the long-term statistics
            return None
        wh = self._meter_export_wh(period)
        if wh is not None:
            return round(wh / 1000.0, 3)
        total = self.value("total_power_export_kwh")
        start = self.export_base.get(f"{period}_start")
        if total is None or start is None:
            return None
        return round(max(0.0, total - float(start)), 3)

    @property
    def price(self) -> float | None:
        """Current electricity price (Ft/kWh) when cost tracking is on in the meter."""
        cost = self.energy.get("cost") or {}
        return _num(cost.get("price")) if cost.get("on") else None

    @property
    def fresh(self) -> bool:
        """A current measurement: the firmware drops the active_* fields after 15 s without a telegram."""
        return "active_power_w" in self.data

    @property
    def pv_power(self) -> float | None:
        """Inverter power (W), when an inverter is set up on the meter and answering."""
        if not self.status_path("pv", "configured"):
            return None
        if not self.status_path("pv", "ok"):
            return None
        return _num(self.status_path("pv", "powerW"))

    @property
    def battery_power(self) -> float | None:
        """Battery power (W): positive = discharging, negative = charging (firmware inv.pAkku)."""
        if not self.status_path("inv", "flowOk"):
            return None
        return _num(self.status_path("inv", "pAkku"))

    @property
    def battery_soc(self) -> float | None:
        """Battery state of charge (%)."""
        if not self.status_path("inv", "flowOk"):
            return None
        soc = _num(self.status_path("inv", "soc"))
        return soc if soc is not None and 0 <= soc <= 100 else None

    @property
    def house_power(self) -> float | None:
        """House consumption (W): the inverter's own figure, else grid + PV + battery.

        The firmware sends pLoad in the Fronius convention for every inverter type: negative = consumption."""
        if self.status_path("inv", "flowOk") and (load := _num(self.status_path("inv", "pLoad"))) is not None:
            return max(0.0, -load)
        grid = self.value("active_power_w")
        pv = self.pv_power
        if grid is None or pv is None:
            return None
        return max(0.0, grid + pv + (self.battery_power or 0.0))

    @property
    def mac(self) -> str | None:
        """Wi-Fi MAC address."""
        return self.diag.get("mac")

    @property
    def firmware(self) -> str | None:
        """Firmware version."""
        return self.status.get("fw") or self.diag.get("fw")

    @property
    def board(self) -> str | None:
        """Board name (status only)."""
        return self.status.get("board") or self.diag.get("board")

    @property
    def host_name(self) -> str | None:
        """mDNS host name (status only)."""
        return self.status_path("wifi", "hostname")


class P1Coordinator(DataUpdateCoordinator[P1Data]):
    """Polls one P1 meter. Read only: the meter takes no commands."""

    def __init__(self, hass: HomeAssistant, entry: Any, api: P1Api) -> None:
        """Init."""
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=f"{DOMAIN} p1 {api.host}",
            update_interval=timedelta(seconds=entry.options.get(CONF_SCAN_INTERVAL, P1_SCAN_INTERVAL.seconds)),
        )
        self._status_every = timedelta(seconds=entry.options.get(CONF_STATUS_INTERVAL, P1_STATUS_INTERVAL.seconds))
        self.api = api
        self._energy_every = timedelta(seconds=entry.options.get(CONF_ENERGY_INTERVAL, P1_ENERGY_INTERVAL.seconds))
        self._status_at: datetime | None = None
        self._energy_at: datetime | None = None
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.p1_{entry.entry_id}")
        self._base: dict[str, Any] | None = None
        self._fails = 0
        # /api/status answered 401 and there is no password: grid values only (no PV / battery)
        self.status_locked = False
        self.last_ok: datetime | None = None

    async def _async_update_data(self) -> P1Data:
        now = dt_util.utcnow()
        old = self.data or P1Data()
        data = P1Data(data=old.data, status=old.status, diag=old.diag, energy=old.energy)
        if self._base is None:
            self._base = await self._store.async_load() or {}
            self._base["boot"] = True  # baselines set now may miss part of the day
        try:
            if not data.diag:
                data.diag = await self.api.get_diag()
            data.data = await self.api.get_data()
            if not self.status_locked and (self._status_at is None or now - self._status_at >= self._status_every):
                self._status_at = now
                try:
                    data.status = await self.api.get_status()
                except DabstracterAuthError:
                    if self.api.has_password:
                        raise
                    _LOGGER.info("%s: /api/status needs a password, only grid values are read", self.api.host)
                    self.status_locked = True
                    data.status = {}
                except DabstracterConnectionError as err:
                    # big answer on a busy ESP32: keep the previous one (grid values still come
                    # from /api/v1/data), retry next poll
                    _LOGGER.debug("status fetch failed, keeping old data: %s", err)
            if not self.status_locked and (self._energy_at is None or now - self._energy_at >= self._energy_every):
                self._energy_at = now
                try:
                    data.energy = await self.api.get_energy()
                except DabstracterAuthError:
                    if self.api.has_password:
                        raise
                except DabstracterError as err:
                    # optional data: never let it break the poll
                    _LOGGER.debug("energy fetch failed, keeping old data: %s", err)
        except DabstracterAuthError as err:
            raise ConfigEntryAuthFailed(str(err)) from err
        except DabstracterConnectionError as err:
            self._fails += 1
            if self.data is not None and self._fails <= FAIL_TOLERANCE:
                _LOGGER.debug("poll %s/%s without answer, keeping last data: %s", self._fails, FAIL_TOLERANCE, err)
                return data
            raise UpdateFailed(str(err)) from err
        except DabstracterError as err:
            raise UpdateFailed(str(err)) from err
        self._fails = 0
        self.last_ok = dt_util.utcnow()
        data.export_base = self._update_export_base(data.value("total_power_export_kwh"))
        return data

    def _update_export_base(self, total: float | None) -> dict[str, Any]:
        """Start value of the export counter for today and this month; a new period starts at the counter's
        current value. "partial" when the period began while Home Assistant was not polling the meter."""
        base = self._base if self._base is not None else {}
        if total is None:
            return dict(base)
        local = dt_util.now()
        keys = {"day": local.strftime("%Y%m%d"), "month": local.strftime("%Y%m")}
        changed = False
        for period, key in keys.items():
            if base.get(period) != key:
                # a period that began while HA was running (rollover seen live) is complete
                live = not base.get("boot") and base.get(period) is not None
                base[period] = key
                base[f"{period}_start"] = total
                base[f"{period}_partial"] = not live
                changed = True
        base["boot"] = False
        if changed:
            self._store.async_delay_save(lambda: {k: v for k, v in base.items() if k != "boot"}, 5)
        return dict(base)
