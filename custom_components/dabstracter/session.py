"""HTTP session of the integration.

The charger's login cookie (devse_sid) must not land in Home Assistant's shared session, which every
integration uses. Each config entry (and each config-flow check) gets its own session; it keeps no
cookies at all, because api.py sends the session cookie itself.
"""

from __future__ import annotations

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_create_clientsession


def new_session(hass: HomeAssistant) -> aiohttp.ClientSession:
    """A private session without a cookie jar (closed by the caller, or when HA stops)."""
    return async_create_clientsession(hass, cookie_jar=aiohttp.DummyCookieJar())
