"""Why the car gets the current it gets now (the box on the card, same rules as the portal's src/why_current.ts).

FAST: only the fuse protection can hold the current under the upper limit, and it raises by itself. MAN: the protection
only lowers, it never raises back. PV and PV ECO: the solar surplus decides. When the reason is not certain it is "on".
Unlike the portal, the charger's own answer has the phase currents and the reserve, so the free room is exact.
"""

from __future__ import annotations

from datetime import datetime
import math
from typing import Any

MODES = ("man", "pv", "pv_eco", "fast")
SETTLE_S = 40  # the charger raises in small steps, each waits for a new meter reading
RUNNING_S = 90  # a session running for this long at our first look is no longer starting
SYNC_S = 10  # the meter's reading is older than the car's current: after a change they do not belong together
ROOM_S = 10  # free room has to last
ROOM_A = 2  # the charger's own step to raise (hysteresis)
CAR_S = 20  # the car takes clearly less than offered for this long


def _num(value: Any) -> float | None:
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        return None
    return float(value)


def _dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _reserve(dlm: dict[str, Any]) -> float | None:
    """The reserve under the fuse; not sent as such: head = fuse - reserve - phase current."""
    fuse, i_max = _num(dlm.get("fuse")), _num(dlm.get("iMax"))
    heads = [_num(dlm.get(f"headL{n}")) for n in (1, 2, 3)]
    if fuse is None or i_max is None or None in heads:
        return None
    reserve = round(fuse - i_max - min(heads), 1)
    return reserve if 0 <= reserve < fuse else None


def _phase_max(mini: dict[str, Any]) -> float | None:
    """Current of the most loaded phase, None without a meter reading."""
    amps = mini.get("i")
    if not isinstance(amps, list) or len(amps) != 3:
        return None
    values = [_num(a) for a in amps]
    return None if None in values else max(values)


class WhyTracker:
    """Follows the offered current over the polls, so a rise in progress is not taken for a limit."""

    def __init__(self) -> None:
        """Nothing known yet."""
        self._reset()

    def _reset(self) -> None:
        self._set: int | None = None
        self._mode = self._cap = 0
        self._settled = 0.0  # when a current under the limit starts to mean a limit
        self._up = False
        self._car_a = 0.0
        self._sync = 0.0  # when the car's and the meter's current belong together again
        self._house_a: float | None = None
        self._room = False
        self._room_at: float | None = None
        self._car_at: float | None = None

    def step(self, mini: dict[str, Any], status: dict[str, Any], when: datetime) -> dict[str, Any] | None:
        """One fresh answer; None while there is nothing to tell."""
        now = when.timestamp()
        ev, dlm = _dict(status.get("ev")), _dict(status.get("dlm"))
        mode = mini.get("mode")
        # /api/mini has the load management's current; in MAN (-1) only the controller's register in /api/status tells it
        offered = _num(mini.get("setA"))
        if mode == 0 or offered is None or offered <= 0:
            offered = _num(ev.get("setA"))
        cap = _num(mini.get("manA" if mode == 0 else "maxA"))
        charging = mini.get("st") in (5, 6) and mini.get("ok") is not False and not mini.get("paused")
        if not charging or mode not in (0, 1, 2, 3) or not offered or not cap or cap <= 0:
            self._reset()
            return None
        self._follow(int(offered), mode, int(cap), _num(mini.get("a")) or 0.0, _num(mini.get("sessS")) or 0.0, now)
        self._measure(mini, dlm, now)
        if mini.get("failSafe"):
            return None  # no meter reading: the charger holds a safe current, it has its own sensor
        reason, watts = self._reason(mini, dlm, now)
        why: dict[str, Any] = {"reason": reason, "mode": MODES[mode], "set": self._set, "cap": self._cap}
        if watts is not None:
            why["watts"] = round(watts)
        if bar := self._source_bar(mini) if mode in (1, 2) else self._fuse_bar(mini, dlm):
            why["bar"] = bar
        return why

    def _follow(self, offered: int, mode: int, cap: int, car_a: float, session_s: float, now: float) -> None:
        old, moved = self._set, abs(car_a - self._car_a) > 1
        if old is None:
            running = session_s > RUNNING_S
            self._settled = now if running else now + SETTLE_S
            self._sync = now if running else now + SYNC_S
        else:
            if mode != self._mode or cap > self._cap:  # it has to find its place again
                self._settled, self._up = now + SETTLE_S, False
            elif offered > old:
                self._settled, self._up = now + SETTLE_S, True
            elif offered < old:  # a cut is told at once; in the PV modes the surplus moves it all the time
                self._settled, self._up = now if mode in (0, 3) else now + SETTLE_S, False
            if offered != old or moved:
                self._sync = now + SYNC_S
                self._room, self._room_at = False, None
        # the car takes clearly less than offered: measured values only (checked in _measure), after it held
        if car_a <= 0.5 or car_a >= offered - 2 or (old is not None and (offered != old or moved)):
            self._car_at = None
        elif self._car_at is None:
            self._car_at = now
        self._set, self._mode, self._cap, self._car_a = offered, mode, cap, car_a

    def _measure(self, mini: dict[str, Any], dlm: dict[str, Any], now: float) -> None:
        """The house's part of the most loaded phase, and whether the fuse has room for more."""
        if mini.get("est") is not False:
            self._car_at = None
        i_max = _phase_max(mini)
        if i_max is None or mini.get("ph") != 3:
            self._house_a = None  # a one-phase car's phase is not known
        elif now >= self._sync:
            self._house_a = max(0.0, i_max - self._car_a)
        if i_max is None:
            self._room, self._room_at = False, None
            return
        if now < self._sync:
            return
        fuse, reserve = _num(mini.get("fuse")), _reserve(dlm)
        if mini.get("ph") == 3 and fuse and reserve is not None:
            safe = min(self._car_a, 32.0) + fuse - reserve - i_max
        else:
            safe = _num(dlm.get("safeTarget"))
        if safe is None or math.floor(safe) - self._set < ROOM_A:
            self._room, self._room_at = False, None
            return
        if self._room_at is None:
            self._room_at = now
        self._room = now - self._room_at >= ROOM_S

    def _reason(self, mini: dict[str, Any], dlm: dict[str, Any], now: float) -> tuple[str, float | None]:
        offered, cap, mode = self._set, self._cap, self._mode
        grid, pv, bat, car, house = (_num(mini.get(k)) for k in ("grid", "pv", "batW", "pW", "house"))
        if self._car_at is not None and now - self._car_at >= CAR_S:
            return "car", None
        if offered < cap and now < self._settled:
            return ("ramp" if self._up else "on"), None
        if mode in (0, 3):
            if offered >= cap:
                # full current only thanks to the sun: without it the load would be over the fuse itself
                fuse = _num(mini.get("fuse"))
                if mode == 3 and mini.get("ph") == 3 and fuse and grid is not None and pv is not None:
                    if pv > 1000 and (grid + pv) / 690 > fuse:
                        return "sun", pv
                return "full", None
            # FAST holds a 1 A gap back on purpose (hysteresis); without a meter reading nothing is certain
            if (mode == 3 and cap - offered < ROOM_A) or _phase_max(mini) is None:
                return "on", None
            if self._room:
                return ("room" if mode == 0 else "ramp"), None
            if house is None and grid is not None and car is not None:
                house = grid + (pv or 0) + (bat or 0) - car
            return "fuse", house if house is not None and house >= 500 else None
        if _dict(dlm.get("vg")).get("act") is True:
            return "inverter", None
        low = _num(mini.get("minA")) or 6
        if cap <= low:
            return "on", None  # there is only one current to give
        if offered >= cap:
            return "solar_full", None
        if offered <= low:
            return "solar_min", None
        # between the two the surplus sets it; a large import means something else is going on (a cloud, the fuse)
        return ("on" if grid is not None and grid > 1500 else "solar"), None

    def _fuse_bar(self, mini: dict[str, Any], dlm: dict[str, Any]) -> dict[str, Any] | None:
        """Whole amperes of the most loaded phase that add up to the fuse."""
        fuse = _num(mini.get("fuse"))
        if not fuse or fuse <= 0 or self._house_a is None:
            return None
        total, house, car = round(fuse), round(self._house_a), round(self._car_a)
        left = max(0, total - house - car)
        reserve = min(left, round(_reserve(dlm) or 0))
        return {
            "house": house,
            "house_net": (_num(mini.get("pv")) or 0) > 1000,  # the sun already covers a part of the house
            "car": car,
            "reserve": reserve,
            "free": left - reserve,
            "fuse": total,
        }

    def _source_bar(self, mini: dict[str, Any]) -> dict[str, Any] | None:
        """Where the car's current comes from: the grid first, as in the flow diagram."""
        grid, car = _num(mini.get("grid")), _num(mini.get("pW"))
        amps = round(self._car_a)
        if amps <= 0 or grid is None or car is None or car < 50:
            return None
        from_grid = min(car, max(0.0, grid))
        from_bat = min(car - from_grid, max(0.0, _num(mini.get("batW")) or 0.0))
        grid_a = round(amps * from_grid / car)
        bat_a = min(amps - grid_a, round(amps * from_bat / car))
        return {"sun": amps - grid_a - bat_a, "battery": bat_a, "grid": grid_a, "cap": self._cap}
