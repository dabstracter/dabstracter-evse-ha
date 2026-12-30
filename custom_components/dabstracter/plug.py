"""Is a car on the cable? The same rule as in the portal (dabstracter-portal src/plug.ts).

The charger only knows while its controller has power: with the relay off (its usual resting state) or
in STOP the last sure answer stands. The coordinator keeps it, also over a restart of Home Assistant.
"""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from homeassistant.util import dt as dt_util

from .const import CONNECTED_STATES

STATUS_NO_CAR = 1
# "no car" can show for a moment while the controller starts with a car on it: it has to stand this long
UNPLUG_HOLD = timedelta(seconds=8)


def plug_from_mini(mini: dict[str, Any]) -> bool | None:
    """True / False: sure. None: this answer cannot tell (no power, no reply, STOP, a fault, start-up)."""
    if mini.get("ok") is False or mini.get("paused"):
        return None
    status = mini.get("st")
    if status == STATUS_NO_CAR:
        return False
    return True if status in CONNECTED_STATES else None


class PlugTracker:
    """The last sure state, since when, and whether the charger says so now."""

    def __init__(self) -> None:
        """Nothing known yet."""
        self.plugged: bool | None = None
        self.since: datetime | None = None
        self.live = False
        self._off_since: datetime | None = None

    def restore(self, saved: Any) -> None:
        """Take over what was saved; anything unexpected is ignored."""
        if not isinstance(saved, dict) or not isinstance(saved.get("in"), bool):
            return
        self.plugged = saved["in"]
        self.since = dt_util.parse_datetime(str(saved.get("at")))

    def as_dict(self) -> dict[str, Any]:
        """For the storage."""
        return {"in": self.plugged, "at": self.since.isoformat() if self.since else None}

    def step(self, now_in: bool | None, now: datetime) -> bool:
        """Take one answer (None: unknown or no answer); True when the state changed."""
        if now_in is None or now_in == self.plugged:
            self.live = now_in is not None
            self._off_since = None
            return False
        if now_in is False:
            self._off_since = self._off_since or now
            if now - self._off_since < UNPLUG_HOLD:
                self.live = False
                return False
        self.plugged, self.since, self.live, self._off_since = now_in, now, True, None
        return True


class PowerTracker:
    """Whether the charge controller has power (pause relay), and since when; None: not known since when."""

    def __init__(self) -> None:
        """Nothing known yet."""
        self.on: bool | None = None
        self.since: datetime | None = None

    def restore(self, saved: Any) -> None:
        """Take over what was saved; anything unexpected is ignored."""
        if not isinstance(saved, dict) or not isinstance(saved.get("on"), bool):
            return
        self.on = saved["on"]
        self.since = dt_util.parse_datetime(str(saved.get("at")))

    def as_dict(self) -> dict[str, Any]:
        """For the storage."""
        return {"on": self.on, "at": self.since.isoformat() if self.since else None}

    def step(self, paused: Any, now: datetime) -> bool:
        """Take the "paused" value of one answer; True when the state changed."""
        if not isinstance(paused, bool) or self.on is (not paused):
            return False
        # the first answer ever: it may have been so for a long time
        self.since = None if self.on is None else now
        self.on = not paused
        return True
