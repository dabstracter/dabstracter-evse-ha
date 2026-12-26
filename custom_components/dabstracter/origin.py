"""Who or what in Home Assistant asked for a command: the ``by`` field of POST /api/cmd.

Home Assistant gives every automation run a new Context without a user; the actions of the run
(also after a delay, and in the scripts it calls) carry the same context id. The name is only in
the ``automation_triggered`` / ``script_started`` event fired with that context, so the last
events are remembered by context id, in memory only.
"""

from __future__ import annotations

from collections import OrderedDict

from homeassistant.const import ATTR_ENTITY_ID, ATTR_NAME
from homeassistant.core import Context, Event, HomeAssistant, callback
from homeassistant.util.hass_dict import HassKey

from .const import DOMAIN

# plain strings: importing the automation / script component only for these is not worth it
EVENT_AUTOMATION_TRIGGERED = "automation_triggered"
EVENT_SCRIPT_STARTED = "script_started"

MAX_NAME = 60  # characters, limit of the charger
# Limited by count, not by time: an automation may press START hours after it was triggered.
MAX_RUNS = 1000

_RUNS: HassKey[OrderedDict[str, str]] = HassKey(f"{DOMAIN}_runs")


def _clean(name: object) -> str | None:
    """One line, at most MAX_NAME characters; None when nothing is left."""
    return " ".join(str(name or "").split())[:MAX_NAME].rstrip() or None


@callback
def async_track_runs(hass: HomeAssistant) -> None:
    """Remember which automation / script a context belongs to."""
    runs = hass.data.setdefault(_RUNS, OrderedDict())

    @callback
    def _started(event: Event) -> None:
        # a script called by an automation has the automation's context: the first one is the initiator
        if event.context.id in runs:
            return
        state = hass.states.get(event.data.get(ATTR_ENTITY_ID) or "")
        if name := _clean(state.name if state else event.data.get(ATTR_NAME)):
            runs[event.context.id] = name
            if len(runs) > MAX_RUNS:
                runs.popitem(last=False)

    hass.bus.async_listen(EVENT_AUTOMATION_TRIGGERED, _started)
    hass.bus.async_listen(EVENT_SCRIPT_STARTED, _started)


async def async_origin_name(hass: HomeAssistant, context: Context | None) -> str | None:
    """Name of the user, automation or script behind a call; None when it is not known for sure.

    ``parent_id`` is not used: it is what triggered the automation, not the automation itself.
    """
    if context is None:
        return None
    if context.user_id:
        user = await hass.auth.async_get_user(context.user_id)
        return _clean(user.name) if user else None
    return hass.data.get(_RUNS, {}).get(context.id)
