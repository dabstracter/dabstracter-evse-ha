"""Data update coordinator for the DABSTRACTER P1 meter."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timedelta
import logging
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import DabstracterAuthError, DabstracterConnectionError, DabstracterError, P1Api
from .const import (
    CONF_SCAN_INTERVAL,
    CONF_STATUS_INTERVAL,
    DOMAIN,
    FAIL_TOLERANCE,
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
        """House consumption (W): the inverter's own figure, else grid + PV + battery."""
        if self.status_path("inv", "flowOk") and (load := _num(self.status_path("inv", "pLoad"))) is not None:
            return max(0.0, load)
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
        self._status_at: datetime | None = None
        self._fails = 0
        # /api/status answered 401 and there is no password: grid values only (no PV / battery)
        self.status_locked = False
        self.last_ok: datetime | None = None

    async def _async_update_data(self) -> P1Data:
        now = dt_util.utcnow()
        old = self.data or P1Data()
        data = P1Data(data=old.data, status=old.status, diag=old.diag)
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
        return data
