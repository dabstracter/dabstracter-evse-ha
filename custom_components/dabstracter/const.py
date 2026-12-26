"""Constants for the DABSTRACTER integration (EVSE charger and P1 meter)."""

from __future__ import annotations

from datetime import timedelta
from typing import Final

DOMAIN: Final = "dabstracter"
MANUFACTURER: Final = "DABSTRACTER"
MODEL: Final = "EVSE wallbox"
P1_MODEL: Final = "P1 meter"

# Device kind of a config entry; entries made before 0.4.0 have no key and are chargers.
CONF_DEVICE_TYPE: Final = "device_type"
DEVICE_EVSE: Final = "evse"
DEVICE_P1: Final = "p1"
P1_USERNAMES: Final = ("user", "admin")

CONF_TOKEN: Final = "token"  # X-Display-Token (user role, limited endpoints)
CONF_USERNAME: Final = "username"
CONF_PASSWORD: Final = "password"

DEFAULT_USERNAME: Final = "user"
USERNAMES: Final = ("user", "admin")

# Polling: /api/mini is ~0.5 kB (live values), /api/status ~6 kB (plan, limit, device
# info), /api/energy carries the day / month / session history.
SCAN_INTERVAL: Final = timedelta(seconds=5)
STATUS_INTERVAL: Final = timedelta(seconds=30)
ENERGY_INTERVAL: Final = timedelta(seconds=60)

REQUEST_TIMEOUT: Final = 8
# Consecutive failed polls (no answer / timeout) answered with the last data before the
# entities go unavailable: one lost request on a busy Wi-Fi is not an outage.
FAIL_TOLERANCE: Final = 2

# P1 meter: /api/v1/data (HomeWizard API, ~1 kB, no login) every 5 s, /api/status (PV, battery,
# power factor; login when a user password is set) every 15 s.
P1_SCAN_INTERVAL: Final = timedelta(seconds=5)
P1_STATUS_INTERVAL: Final = timedelta(seconds=15)
P1_ENERGY_INTERVAL: Final = timedelta(seconds=60)

# options flow (seconds)
CONF_SCAN_INTERVAL: Final = "scan_interval"
CONF_STATUS_INTERVAL: Final = "status_interval"
CONF_ENERGY_INTERVAL: Final = "energy_interval"
# charger only: send the name of the user / automation with the commands
CONF_SEND_NAME: Final = "send_name"
SEND_NAME_DEFAULT: Final = True

MODE_OPTIONS: Final = ("man", "pv", "pv_eco", "fast")  # select option keys, index = firmware mode

# ev.status codes (firmware 14_vezerles.ino statusInfo)
EV_STATUS: Final = {
    0: "selftest",
    1: "ready",
    2: "init",
    3: "connected",
    4: "connected_b2",
    5: "charging",
    6: "charging_vent",
    7: "cp_pe_short",
    8: "rcmu_fault",
    9: "diode_short",
    10: "over_dlb",
    11: "fault",
    19: "stopped",
}
EV_STATUS_OPTIONS: Final = [*EV_STATUS.values(), "unknown"]
CHARGING_STATES: Final = (5, 6)
CONNECTED_STATES: Final = (3, 4, 5, 6)

SERVICE_SET_LIMIT: Final = "set_limit"
SERVICE_SET_PLAN: Final = "set_plan"
ATTR_DEVICE_ID: Final = "device_id"
ATTR_TYPE: Final = "type"
ATTR_VALUE: Final = "value"
ATTR_START_SOC: Final = "start_soc"
ATTR_TIME: Final = "time"
ATTR_CLEAR: Final = "clear"
ATTR_CANCEL: Final = "cancel"
