"""The DABSTRACTER integration: EVSE charger and P1 meter (local HTTP API, no cloud, no MQTT)."""

from __future__ import annotations

import logging
from pathlib import Path
import re
from typing import Any

import voluptuous as vol

from homeassistant.const import CONF_HOST, Platform
from homeassistant.core import HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv, device_registry as dr
from homeassistant.helpers.typing import ConfigType

from .api import DabstracterApi, P1Api
from .const import (
    ATTR_CANCEL,
    ATTR_CLEAR,
    ATTR_DEVICE_ID,
    ATTR_START_SOC,
    ATTR_TIME,
    ATTR_TYPE,
    ATTR_VALUE,
    CONF_DEVICE_TYPE,
    CONF_PASSWORD,
    CONF_TOKEN,
    CONF_USERNAME,
    DEVICE_P1,
    DOMAIN,
    SERVICE_SET_LIMIT,
    SERVICE_SET_PLAN,
)
from .coordinator import DabstracterConfigEntry, DabstracterCoordinator, plug_store
from .p1_coordinator import P1Coordinator
from .entity import track_firmware
from .helpers import run_api
from .mqtt_check import async_track_mqtt_duplicate
from .origin import async_track_runs
from .session import new_session, release_session

_LOGGER = logging.getLogger(__name__)

PLATFORMS: list[Platform] = [
    Platform.BINARY_SENSOR,
    Platform.BUTTON,
    Platform.NUMBER,
    Platform.SELECT,
    Platform.SENSOR,
    Platform.TIME,
]
# the P1 meter is read only
P1_PLATFORMS: list[Platform] = [Platform.BINARY_SENSOR, Platform.SENSOR]


def _platforms(entry: DabstracterConfigEntry) -> list[Platform]:
    return P1_PLATFORMS if entry.data.get(CONF_DEVICE_TYPE) == DEVICE_P1 else PLATFORMS

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)

_HM = re.compile(r"^([01]?\d|2[0-3]):[0-5]\d$")

SET_LIMIT_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_DEVICE_ID): cv.string,
        vol.Optional(ATTR_CLEAR, default=False): cv.boolean,
        vol.Optional(ATTR_TYPE, default="soc"): vol.In(["soc", "kwh"]),
        vol.Optional(ATTR_VALUE): vol.All(vol.Coerce(float), vol.Range(min=0.1, max=200)),
        vol.Optional(ATTR_START_SOC): vol.All(vol.Coerce(int), vol.Range(min=0, max=100)),
    }
)
SET_PLAN_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_DEVICE_ID): cv.string,
        vol.Optional(ATTR_CANCEL, default=False): cv.boolean,
        vol.Optional(ATTR_TYPE, default="kwh"): vol.In(["kwh", "km", "soc"]),
        vol.Optional(ATTR_VALUE): vol.All(vol.Coerce(float), vol.Range(min=0.1, max=2000)),
        vol.Optional(ATTR_START_SOC): vol.All(vol.Coerce(int), vol.Range(min=0, max=100)),
        vol.Optional(ATTR_TIME): cv.string,
    }
)


CARD_URL = "/dabstracter/dabstracter-charger-card.js"


async def _register_card(hass: HomeAssistant) -> None:
    """Serve the bundled Lovelace card and load it on every dashboard (no manual resource)."""
    card = Path(__file__).parent / "www" / "dabstracter-charger-card.js"
    if (
        not card.is_file()
        or not {"http", "frontend"} <= hass.config.components
        or getattr(hass, "http", None) is None
    ):
        return
    try:
        from homeassistant.components.frontend import add_extra_js_url
        from homeassistant.components.http import StaticPathConfig

        await hass.http.async_register_static_paths([StaticPathConfig(CARD_URL, str(card), True)])
        version = hass.data.setdefault(f"{DOMAIN}_card", card.stat().st_mtime_ns)
        add_extra_js_url(hass, f"{CARD_URL}?v={version}")
    except (ImportError, RuntimeError, KeyError) as err:  # pragma: no cover
        _LOGGER.warning("Could not register the DABSTRACTER card: %s", err)


def _device_entry_ids(device: dr.DeviceEntry) -> set[str]:
    """Config entry ids of a device: config_entry_id on HA 2026.10+, config_entries before."""
    if cid := getattr(device, "config_entry_id", None):
        return {cid}
    return set(device.config_entries)


def _register_websocket(hass: HomeAssistant) -> None:
    """dabstracter/status: last successful poll for the card footer (no recorder writes)."""
    if "websocket_api" not in hass.config.components:
        return
    from homeassistant.components import websocket_api

    @websocket_api.websocket_command({vol.Required("type"): "dabstracter/status", vol.Required("device_id"): str})
    @callback
    def ws_status(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
        device = dr.async_get(hass).async_get(msg["device_id"])
        for entry in hass.config_entries.async_loaded_entries(DOMAIN):
            if device and entry.entry_id in _device_entry_ids(device):
                coord: DabstracterCoordinator | P1Coordinator = entry.runtime_data
                connection.send_result(
                    msg["id"],
                    {
                        "ok": coord.last_update_success,
                        "last_update": coord.last_ok.isoformat() if coord.last_ok else None,
                        "host": coord.api.host,
                    },
                )
                return
        connection.send_error(msg["id"], "not_found", "Unknown DABSTRACTER device")

    websocket_api.async_register_command(hass, ws_status)


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register the services, the websocket command and the card once."""
    await _register_card(hass)
    _register_websocket(hass)
    async_track_runs(hass)

    async def _set_limit(call: ServiceCall) -> ServiceResponse:
        coord = _coordinator_for_call(hass, call)
        if call.data[ATTR_CLEAR]:
            payload: dict[str, Any] = {"clear": True}
        else:
            if ATTR_VALUE not in call.data:
                raise ServiceValidationError(
                    translation_domain=DOMAIN, translation_key="value_required"
                )
            payload = {"type": call.data[ATTR_TYPE], "value": call.data[ATTR_VALUE]}
            if ATTR_START_SOC in call.data:
                payload["startSoc"] = call.data[ATTR_START_SOC]
        return await run_api(coord, coord.api.set_limit, payload)

    async def _set_plan(call: ServiceCall) -> ServiceResponse:
        coord = _coordinator_for_call(hass, call)
        if call.data[ATTR_CANCEL]:
            payload: dict[str, Any] = {"cancel": True}
        else:
            if ATTR_VALUE not in call.data or ATTR_TIME not in call.data:
                raise ServiceValidationError(
                    translation_domain=DOMAIN, translation_key="value_time_required"
                )
            hm = str(call.data[ATTR_TIME])[:5]
            if not _HM.match(hm):
                raise ServiceValidationError(
                    translation_domain=DOMAIN, translation_key="bad_time"
                )
            payload = {"type": call.data[ATTR_TYPE], "value": call.data[ATTR_VALUE], "time": hm}
            if ATTR_START_SOC in call.data:
                payload["startSoc"] = call.data[ATTR_START_SOC]
        return await run_api(coord, coord.api.set_plan, payload)

    hass.services.async_register(
        DOMAIN, SERVICE_SET_LIMIT, _set_limit, SET_LIMIT_SCHEMA, supports_response=SupportsResponse.OPTIONAL
    )
    hass.services.async_register(
        DOMAIN, SERVICE_SET_PLAN, _set_plan, SET_PLAN_SCHEMA, supports_response=SupportsResponse.OPTIONAL
    )
    return True


def _coordinator_for_call(hass: HomeAssistant, call: ServiceCall) -> DabstracterCoordinator:
    # chargers only: the P1 meter takes no commands
    entries: list[DabstracterConfigEntry] = [
        e
        for e in hass.config_entries.async_loaded_entries(DOMAIN)
        if isinstance(e.runtime_data, DabstracterCoordinator)
    ]
    device_id = call.data.get(ATTR_DEVICE_ID)
    if device_id:
        device = dr.async_get(hass).async_get(device_id)
        if device:
            for entry in entries:
                if entry.entry_id in _device_entry_ids(device):
                    return entry.runtime_data
        raise ServiceValidationError(translation_domain=DOMAIN, translation_key="unknown_device")
    if len(entries) == 1:
        return entries[0].runtime_data
    raise ServiceValidationError(translation_domain=DOMAIN, translation_key="device_required")


async def async_setup_entry(hass: HomeAssistant, entry: DabstracterConfigEntry) -> bool:
    """Set up a charger or a P1 meter from a config entry."""
    session = new_session(hass)  # own session: the login cookie stays with this entry
    if entry.data.get(CONF_DEVICE_TYPE) == DEVICE_P1:
        return await _async_setup_p1(hass, entry, session)
    api = DabstracterApi(
        session,
        entry.data[CONF_HOST],
        token=entry.data.get(CONF_TOKEN),
        username=entry.data.get(CONF_USERNAME),
        password=entry.data.get(CONF_PASSWORD),
    )
    coordinator = DabstracterCoordinator(hass, entry, api)
    try:
        await coordinator.async_config_entry_first_refresh()
    except BaseException:
        release_session(session)
        raise
    entry.runtime_data = coordinator
    entry.async_on_unload(lambda: release_session(session))  # HA does it too; explicit is safe
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    track_firmware(hass, entry, coordinator)
    async_track_mqtt_duplicate(hass, entry)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    return True


async def _async_setup_p1(hass: HomeAssistant, entry: DabstracterConfigEntry, session: Any) -> bool:
    """P1 meter: sensors only."""
    api = P1Api(
        session,
        entry.data[CONF_HOST],
        username=entry.data.get(CONF_USERNAME),
        password=entry.data.get(CONF_PASSWORD),
    )
    coordinator = P1Coordinator(hass, entry, api)
    try:
        await coordinator.async_config_entry_first_refresh()
    except BaseException:
        release_session(session)
        raise
    entry.runtime_data = coordinator
    entry.async_on_unload(lambda: release_session(session))  # HA does it too; explicit is safe
    await hass.config_entries.async_forward_entry_setups(entry, P1_PLATFORMS)
    track_firmware(hass, entry, coordinator)
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))
    return True


async def _async_options_updated(hass: HomeAssistant, entry: DabstracterConfigEntry) -> None:
    """New poll intervals: reload."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: DabstracterConfigEntry) -> bool:
    """Unload a config entry."""
    return await hass.config_entries.async_unload_platforms(entry, _platforms(entry))


async def async_remove_entry(hass: HomeAssistant, entry: DabstracterConfigEntry) -> None:
    """Forget the saved plug state with the charger."""
    if entry.data.get(CONF_DEVICE_TYPE) != DEVICE_P1:
        await plug_store(hass, entry.entry_id).async_remove()
