"""Diagnostics for the DABSTRACTER EVSE."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .const import CONF_PASSWORD, CONF_TOKEN
from .coordinator import DabstracterConfigEntry
from .p1_coordinator import P1Coordinator

TO_REDACT = {
    CONF_TOKEN,
    CONF_PASSWORD,
    "ip",
    "gw",
    "dns",
    "mask",
    "bssid",
    "aps",
    "ssid",
    "serial",
    "deviceId",
    "pvIp",
    "mqttUri",
    "unique_id",
    "mac",
    "hostname",
    # who started the charge (personal data)
    "by",
    "srcName",
}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: DabstracterConfigEntry
) -> dict[str, Any]:
    """Config (secrets redacted) and the last answers of the charger."""
    coordinator = entry.runtime_data
    if isinstance(coordinator, P1Coordinator):
        p1 = coordinator.data
        return {
            "entry": async_redact_data(dict(entry.data), TO_REDACT),
            "auth": {"password": coordinator.api.has_password, "status_locked": coordinator.status_locked},
            "last_update_success": coordinator.last_update_success,
            "data": async_redact_data(p1.data, TO_REDACT),
            "status": async_redact_data(p1.status, TO_REDACT),
            "diag": async_redact_data(p1.diag, TO_REDACT),
            "energy": {k: (f"{len(v)} records" if isinstance(v, list) else v) for k, v in p1.energy.items()},
            "export_base": p1.export_base,
        }
    data = coordinator.data
    energy = dict(data.energy)
    for key in ("days", "months", "sessions"):  # keep it short: counts only
        if isinstance(energy.get(key), list):
            energy[key] = f"{len(energy[key])} records"
    return {
        "entry": async_redact_data(dict(entry.data), TO_REDACT),
        "auth": {"token": coordinator.api.has_token, "password": coordinator.api.has_password},
        "last_update_success": coordinator.last_update_success,
        "mini": async_redact_data(data.mini, TO_REDACT),
        "status": async_redact_data(data.status, TO_REDACT),
        "energy": async_redact_data(energy, TO_REDACT),
    }
