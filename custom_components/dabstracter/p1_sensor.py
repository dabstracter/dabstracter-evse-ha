"""Sensors of the DABSTRACTER P1 meter (read only)."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass
from typing import Any

from homeassistant.components.binary_sensor import (
    BinarySensorDeviceClass,
    BinarySensorEntity,
    BinarySensorEntityDescription,
)
from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorEntityDescription,
    SensorStateClass,
)
from homeassistant.const import (
    PERCENTAGE,
    SIGNAL_STRENGTH_DECIBELS_MILLIWATT,
    EntityCategory,
    UnitOfElectricCurrent,
    UnitOfElectricPotential,
    UnitOfEnergy,
    UnitOfFrequency,
    UnitOfPower,
    UnitOfReactivePower,
    UnitOfVolume,
)
from homeassistant.core import callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .entity import P1Entity
from .p1_coordinator import P1Coordinator, P1Data, _num


@dataclass(frozen=True, kw_only=True)
class P1SensorDescription(SensorEntityDescription):
    """P1 sensor: value function and when to create it."""

    value_fn: Callable[[P1Data], Any]
    # created once this is true (a single-phase meter has no L2 / L3, PV needs an inverter)
    exists_fn: Callable[[P1Data], bool] = lambda d: True
    placeholders: dict[str, str] | None = None


def _data(key: str, **kwargs: Any) -> dict[str, Any]:
    """value_fn / exists_fn for one /api/v1/data field."""
    return {"value_fn": lambda d: d.value(key), "exists_fn": lambda d: key in d.data, **kwargs}


def _phases() -> list[P1SensorDescription]:
    out: list[P1SensorDescription] = []
    for n in (1, 2, 3):
        ph = {"phase": f"L{n}"}
        out += [
            P1SensorDescription(
                key=f"power_l{n}",
                translation_key="power_phase",
                placeholders=ph,
                native_unit_of_measurement=UnitOfPower.WATT,
                device_class=SensorDeviceClass.POWER,
                state_class=SensorStateClass.MEASUREMENT,
                **_data(f"active_power_l{n}_w"),
            ),
            P1SensorDescription(
                key=f"voltage_l{n}",
                translation_key="voltage_phase",
                placeholders=ph,
                native_unit_of_measurement=UnitOfElectricPotential.VOLT,
                device_class=SensorDeviceClass.VOLTAGE,
                state_class=SensorStateClass.MEASUREMENT,
                suggested_display_precision=1,
                **_data(f"active_voltage_l{n}_v"),
            ),
            P1SensorDescription(
                key=f"current_l{n}",
                translation_key="current_phase",
                placeholders=ph,
                native_unit_of_measurement=UnitOfElectricCurrent.AMPERE,
                device_class=SensorDeviceClass.CURRENT,
                state_class=SensorStateClass.MEASUREMENT,
                suggested_display_precision=1,
                **_data(f"active_current_l{n}_a"),
            ),
        ]
    return out


def _energy(key: str, field: str, *, enabled: bool = True) -> P1SensorDescription:
    return P1SensorDescription(
        key=key,
        translation_key=key,
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=3,
        entity_registry_enabled_default=enabled,
        **_data(field),
    )


def _has_inverter(d: P1Data) -> bool:
    return bool(d.status_path("pv", "configured"))


def _has_battery(d: P1Data) -> bool:
    inv = d.status.get("inv") or {}
    return "pAkku" in inv or "soc" in inv


P1_SENSORS: tuple[P1SensorDescription, ...] = (
    P1SensorDescription(
        key="grid_power",
        translation_key="grid_power",
        native_unit_of_measurement=UnitOfPower.WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.value("active_power_w"),
    ),
    *_phases(),
    P1SensorDescription(
        key="frequency",
        translation_key="frequency",
        native_unit_of_measurement=UnitOfFrequency.HERTZ,
        device_class=SensorDeviceClass.FREQUENCY,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=2,
        **_data("active_frequency_hz"),
    ),
    P1SensorDescription(
        key="energy_import",
        translation_key="energy_import",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=3,
        value_fn=lambda d: d.value("total_power_import_kwh"),
    ),
    P1SensorDescription(
        key="energy_export",
        translation_key="energy_export",
        native_unit_of_measurement=UnitOfEnergy.KILO_WATT_HOUR,
        device_class=SensorDeviceClass.ENERGY,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=3,
        value_fn=lambda d: d.value("total_power_export_kwh"),
    ),
    _energy("energy_import_t1", "total_power_import_t1_kwh", enabled=False),
    _energy("energy_import_t2", "total_power_import_t2_kwh", enabled=False),
    _energy("energy_export_t1", "total_power_export_t1_kwh", enabled=False),
    _energy("energy_export_t2", "total_power_export_t2_kwh", enabled=False),
    P1SensorDescription(
        key="tariff",
        translation_key="tariff",
        value_fn=lambda d: d.data.get("active_tariff"),
        exists_fn=lambda d: "active_tariff" in d.data,
    ),
    P1SensorDescription(
        key="gas",
        translation_key="gas",
        native_unit_of_measurement=UnitOfVolume.CUBIC_METERS,
        device_class=SensorDeviceClass.GAS,
        state_class=SensorStateClass.TOTAL_INCREASING,
        suggested_display_precision=3,
        **_data("total_gas_m3"),
    ),
    # ---- /api/status (inverter on the meter, power quality)
    P1SensorDescription(
        key="pv_power",
        translation_key="pv_power",
        native_unit_of_measurement=UnitOfPower.WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.pv_power,
        exists_fn=_has_inverter,
    ),
    P1SensorDescription(
        key="house_power",
        translation_key="house_power",
        native_unit_of_measurement=UnitOfPower.WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.house_power,
        exists_fn=_has_inverter,
    ),
    P1SensorDescription(
        key="battery_power",
        translation_key="battery_power",
        native_unit_of_measurement=UnitOfPower.WATT,
        device_class=SensorDeviceClass.POWER,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.battery_power,
        exists_fn=_has_battery,
    ),
    P1SensorDescription(
        key="battery_soc",
        translation_key="battery_soc",
        native_unit_of_measurement=PERCENTAGE,
        device_class=SensorDeviceClass.BATTERY,
        state_class=SensorStateClass.MEASUREMENT,
        value_fn=lambda d: d.battery_soc,
        exists_fn=lambda d: "soc" in (d.status.get("inv") or {}),
    ),
    P1SensorDescription(
        key="power_factor",
        translation_key="power_factor",
        device_class=SensorDeviceClass.POWER_FACTOR,
        state_class=SensorStateClass.MEASUREMENT,
        suggested_display_precision=3,
        value_fn=lambda d: _num(d.status_path("quality", "pf")),
        exists_fn=lambda d: d.status_path("quality", "pf") is not None,
    ),
    P1SensorDescription(
        key="reactive_power",
        translation_key="reactive_power",
        native_unit_of_measurement=UnitOfReactivePower.VOLT_AMPERE_REACTIVE,
        device_class=SensorDeviceClass.REACTIVE_POWER,
        state_class=SensorStateClass.MEASUREMENT,
        entity_registry_enabled_default=False,
        value_fn=lambda d: _num(d.status_path("quality", "qVar")),
        exists_fn=lambda d: d.status_path("quality", "qVar") is not None,
    ),
    # ---- diagnostics
    P1SensorDescription(
        key="wifi_strength",
        translation_key="wifi_strength",
        native_unit_of_measurement=PERCENTAGE,
        state_class=SensorStateClass.MEASUREMENT,
        entity_category=EntityCategory.DIAGNOSTIC,
        **_data("wifi_strength"),
    ),
    P1SensorDescription(
        key="wifi_rssi",
        translation_key="wifi_rssi",
        native_unit_of_measurement=SIGNAL_STRENGTH_DECIBELS_MILLIWATT,
        device_class=SensorDeviceClass.SIGNAL_STRENGTH,
        state_class=SensorStateClass.MEASUREMENT,
        entity_category=EntityCategory.DIAGNOSTIC,
        entity_registry_enabled_default=False,
        value_fn=lambda d: _num(d.status_path("wifi", "rssi")),
        exists_fn=lambda d: d.status_path("wifi", "rssi") is not None,
    ),
)


def async_setup_p1_sensors(coordinator: P1Coordinator, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    """Add the sensors the meter has data for now, and the rest when their data shows up."""
    added: set[str] = set()

    @callback
    def _add_new() -> None:
        data = coordinator.data
        if data is None:
            return
        new = [desc for desc in P1_SENSORS if desc.key not in added and desc.exists_fn(data)]
        if new:
            added.update(desc.key for desc in new)
            async_add_entities(P1Sensor(coordinator, desc) for desc in new)

    _add_new()
    coordinator.config_entry.async_on_unload(coordinator.async_add_listener(_add_new))


class P1Sensor(P1Entity, SensorEntity):
    """One value of the P1 meter."""

    entity_description: P1SensorDescription

    def __init__(self, coordinator: P1Coordinator, description: P1SensorDescription) -> None:
        """Init."""
        super().__init__(coordinator, description.key)
        self.entity_description = description
        if description.placeholders:
            self._attr_translation_placeholders = description.placeholders

    @property
    def native_value(self) -> Any:
        """Current value (None when the meter did not send it)."""
        return self.entity_description.value_fn(self.coordinator.data)


# ---------------------------------------------------------------------- binary sensor
P1_METER_OK = BinarySensorEntityDescription(
    key="meter_ok",
    translation_key="meter_ok",
    device_class=BinarySensorDeviceClass.CONNECTIVITY,
    entity_category=EntityCategory.DIAGNOSTIC,
)


class P1MeterOk(P1Entity, BinarySensorEntity):
    """On while the smart meter sends telegrams (current measurement on the P1 port)."""

    entity_description = P1_METER_OK

    def __init__(self, coordinator: P1Coordinator) -> None:
        """Init."""
        super().__init__(coordinator, P1_METER_OK.key)

    @property
    def is_on(self) -> bool:
        """Fresh measurement."""
        return self.coordinator.data.fresh
