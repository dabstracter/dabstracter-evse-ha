"""Base entities for the DABSTRACTER EVSE and P1 meter."""

from __future__ import annotations

from collections.abc import Callable

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC, DeviceInfo, format_mac
from homeassistant.helpers.entity import Entity
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import DOMAIN, MANUFACTURER, MODEL, P1_MODEL
from .coordinator import DabstracterCoordinator, DabstracterData
from .p1_coordinator import P1Coordinator


@callback
def track_firmware(hass: HomeAssistant, entry: ConfigEntry, coordinator: DabstracterCoordinator | P1Coordinator) -> None:
    """Keep the device page's firmware version current after an update of the device (DeviceInfo is read once)."""
    uid = entry.unique_id or entry.entry_id

    @callback
    def _update() -> None:
        fw = coordinator.data.firmware if coordinator.data else None
        registry = dr.async_get(hass)
        for device in dr.async_entries_for_config_entry(registry, entry.entry_id):
            if fw and (DOMAIN, uid) in device.identifiers and device.sw_version != fw:
                registry.async_update_device(device.id, sw_version=fw)

    entry.async_on_unload(coordinator.async_add_listener(_update))


@callback
def track_optional(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
    platform: Platform,
    key: str,
    wanted: Callable[[DabstracterData], bool],
    create: Callable[[], Entity],
) -> None:
    """Keep an entity only while the charger has its function set up, without a reload."""
    coordinator: DabstracterCoordinator = entry.runtime_data
    shown: bool | None = None

    @callback
    def _sync() -> None:
        nonlocal shown
        want = wanted(coordinator.data)
        if want == shown:
            return
        shown = want
        if want:
            async_add_entities([create()])
            return
        # out of the registry too, else it stays on the device page as unavailable;
        # HA gives the entity_id and the user's settings back when it is added again
        registry = er.async_get(hass)
        if entity_id := registry.async_get_entity_id(platform, DOMAIN, f"{entry.unique_id or entry.entry_id}_{key}"):
            registry.async_remove(entity_id)

    _sync()
    entry.async_on_unload(coordinator.async_add_listener(_sync))


class DabstracterEntity(CoordinatorEntity[DabstracterCoordinator]):
    """Common device info and unique id."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: DabstracterCoordinator, key: str) -> None:
        """Init."""
        super().__init__(coordinator)
        uid = coordinator.config_entry.unique_id or coordinator.config_entry.entry_id
        self._attr_unique_id = f"{uid}_{key}"
        data = coordinator.data
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, uid)},
            manufacturer=MANUFACTURER,
            model=MODEL,
            name=f"DABSTRACTER {(data.status.get('wifi') or {}).get('host') or coordinator.api.host}",
            sw_version=data.firmware,
            hw_version=(data.status.get("health") or {}).get("board"),
            configuration_url=coordinator.api.base_url,
            # firmware 2.8.110+ reports the MAC: lets HA link the device to its network entry
            connections={(CONNECTION_NETWORK_MAC, format_mac(data.mac))} if data.mac else set(),
        )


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
            connections={(CONNECTION_NETWORK_MAC, format_mac(data.mac))} if data.mac else set(),
        )
