"""Base entities for the DABSTRACTER EVSE and P1 meter."""

from __future__ import annotations

from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC, DeviceInfo, format_mac
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN, MANUFACTURER, MODEL, P1_MODEL
from .coordinator import DabstracterCoordinator
from .p1_coordinator import P1Coordinator


class DabstracterEntity(CoordinatorEntity[DabstracterCoordinator]):
    """Common device info and unique id."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: DabstracterCoordinator, key: str) -> None:
        """Init."""
        super().__init__(coordinator)
        uid = coordinator.config_entry.unique_id or coordinator.config_entry.entry_id
        self._attr_unique_id = f"{uid}_{key}"
        data = coordinator.data
        fw = (data.status.get("health") or {}).get("firmware") or data.mini.get("fw")
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, uid)},
            manufacturer=MANUFACTURER,
            model=MODEL,
            name=f"DABSTRACTER {(data.status.get('wifi') or {}).get('host') or coordinator.api.host}",
            sw_version=fw,
            hw_version=(data.status.get("health") or {}).get("board"),
            configuration_url=coordinator.api.base_url,
        )
        if mac := data.mac:  # firmware 2.8.110+: lets HA link the device to its network entry
            self._attr_device_info["connections"] = {(CONNECTION_NETWORK_MAC, format_mac(mac))}


class P1Entity(CoordinatorEntity[P1Coordinator]):
    """Common device info and unique id of a P1 meter."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: P1Coordinator, key: str) -> None:
        """Init."""
        super().__init__(coordinator)
        uid = coordinator.config_entry.unique_id or coordinator.config_entry.entry_id
        self._attr_unique_id = f"{uid}_{key}"
        data = coordinator.data
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, uid)},
            manufacturer=MANUFACTURER,
            model=P1_MODEL,
            name=f"DABSTRACTER P1 {data.host_name or coordinator.api.host}",
            sw_version=data.firmware,
            hw_version=data.board,
            configuration_url=coordinator.api.base_url,
        )
        if mac := data.mac:
            self._attr_device_info["connections"] = {(CONNECTION_NETWORK_MAC, format_mac(mac))}
