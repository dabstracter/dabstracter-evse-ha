"""Buttons: START / STOP / CP wake, start / cancel target-time charging."""

from __future__ import annotations

from homeassistant.components.button import ButtonEntity, ButtonEntityDescription
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN
from .coordinator import DabstracterConfigEntry
from .entity import DabstracterEntity
from .helpers import run_api, run_command

PARALLEL_UPDATES = 1

BUTTONS: tuple[ButtonEntityDescription, ...] = (
    ButtonEntityDescription(key="start", translation_key="start"),
    ButtonEntityDescription(key="stop", translation_key="stop"),
    ButtonEntityDescription(key="plan_start", translation_key="plan_start"),
    ButtonEntityDescription(key="plan_cancel", translation_key="plan_cancel"),
)
CP_WAKE = ButtonEntityDescription(key="cpwake", translation_key="cpwake")


async def async_setup_entry(
    hass: HomeAssistant,
    entry: DabstracterConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Add buttons; CP wake only while the charger has a CP relay set up (cp.enabled in /api/status)."""
    coordinator = entry.runtime_data
    async_add_entities(DabButton(coordinator, desc) for desc in BUTTONS)
    shown: bool | None = None

    @callback
    def _sync_cp_wake() -> None:
        nonlocal shown
        enabled = coordinator.data.status_path("cp", "enabled") is True
        if enabled == shown:
            return
        shown = enabled
        if enabled:
            async_add_entities([DabButton(coordinator, CP_WAKE)])
            return
        # out of the registry too, else it stays on the device page as an unavailable button;
        # HA gives the entity_id and the user's settings back when it is added again
        registry = er.async_get(hass)
        unique_id = f"{entry.unique_id or entry.entry_id}_{CP_WAKE.key}"
        if entity_id := registry.async_get_entity_id(Platform.BUTTON, DOMAIN, unique_id):
            registry.async_remove(entity_id)

    _sync_cp_wake()
    entry.async_on_unload(coordinator.async_add_listener(_sync_cp_wake))


class DabButton(DabstracterEntity, ButtonEntity):
    """One /api/cmd command, or a target-time charging action."""

    def __init__(self, coordinator, description: ButtonEntityDescription) -> None:
        """Init."""
        super().__init__(coordinator, description.key)
        self.entity_description = description

    async def async_press(self) -> None:
        """Send the command."""
        key = self.entity_description.key
        coord = self.coordinator
        if key == "plan_start":
            payload = {"type": "kwh", "value": coord.plan_kwh, "time": coord.plan_time.strftime("%H:%M")}
            await run_api(coord, coord.api.set_plan, payload)
        elif key == "plan_cancel":
            await run_api(coord, coord.api.set_plan, {"cancel": True})
        else:
            await run_command(coord, key, self._context)
