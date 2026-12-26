"""Config flow for the DABSTRACTER EVSE charger and P1 meter."""

from __future__ import annotations

from collections.abc import Mapping
import logging
from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import callback
from homeassistant.const import CONF_HOST
from homeassistant.helpers.selector import (
    BooleanSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)

try:  # HA 2025.1+
    from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo
except ImportError:  # pragma: no cover
    from homeassistant.components.zeroconf import ZeroconfServiceInfo  # type: ignore[attr-defined]

from .api import (
    DabstracterApi,
    DabstracterAuthError,
    DabstracterConnectionError,
    DabstracterError,
    P1Api,
    normalize_host,
    p1_unique_id,
    probe,
    probe_p1,
)
from .const import (
    CONF_DEVICE_TYPE,
    CONF_ENERGY_INTERVAL,
    CONF_PASSWORD,
    CONF_SCAN_INTERVAL,
    CONF_SEND_NAME,
    CONF_STATUS_INTERVAL,
    CONF_TOKEN,
    CONF_USERNAME,
    DEFAULT_USERNAME,
    DEVICE_P1,
    DOMAIN,
    ENERGY_INTERVAL,
    P1_ENERGY_INTERVAL,
    P1_SCAN_INTERVAL,
    P1_STATUS_INTERVAL,
    P1_USERNAMES,
    SCAN_INTERVAL,
    SEND_NAME_DEFAULT,
    STATUS_INTERVAL,
    USERNAMES,
)
from .session import new_session, release_session

_LOGGER = logging.getLogger(__name__)

_PASSWORD = TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD))
_USER_SEL = SelectSelector(
    SelectSelectorConfig(options=list(USERNAMES), mode=SelectSelectorMode.DROPDOWN, translation_key="username")
)


def _cred_schema(defaults: Mapping[str, Any]) -> dict[Any, Any]:
    return {
        vol.Optional(CONF_TOKEN, default=defaults.get(CONF_TOKEN, "")): _PASSWORD,
        vol.Optional(CONF_USERNAME, default=defaults.get(CONF_USERNAME, DEFAULT_USERNAME)): _USER_SEL,
        vol.Optional(CONF_PASSWORD, default=defaults.get(CONF_PASSWORD, "")): _PASSWORD,
    }


_P1_USER_SEL = SelectSelector(
    SelectSelectorConfig(options=list(P1_USERNAMES), mode=SelectSelectorMode.DROPDOWN, translation_key="p1_username")
)


def _p1_cred_schema(defaults: Mapping[str, Any]) -> dict[Any, Any]:
    """P1 meter: the password is only needed when the meter has a user password (PV, battery)."""
    return {
        vol.Optional(CONF_USERNAME, default=defaults.get(CONF_USERNAME, DEFAULT_USERNAME)): _P1_USER_SEL,
        vol.Optional(CONF_PASSWORD, default=defaults.get(CONF_PASSWORD, "")): _PASSWORD,
    }


def _is_p1(entry: ConfigEntry) -> bool:
    return entry.data.get(CONF_DEVICE_TYPE) == DEVICE_P1


def _clean(data: Mapping[str, Any]) -> dict[str, Any]:
    out = {k: v.strip() if isinstance(v, str) else v for k, v in data.items()}
    if not out.get(CONF_TOKEN):
        out.pop(CONF_TOKEN, None)
    if not out.get(CONF_PASSWORD):
        out.pop(CONF_PASSWORD, None)
        out.pop(CONF_USERNAME, None)
    return out


class DabstracterConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Poll intervals."""
        return DabstracterOptionsFlow()

    def __init__(self) -> None:
        """Init."""
        self._host: str | None = None
        self._name: str | None = None

    async def _validate(self, data: Mapping[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
        """Try the credentials. Returns (status json, errors)."""
        session = new_session(self.hass)  # own session, released after the check
        api = DabstracterApi(
            session,
            data[CONF_HOST],
            token=data.get(CONF_TOKEN),
            username=data.get(CONF_USERNAME),
            password=data.get(CONF_PASSWORD),
        )
        try:
            if api.has_password:
                await api.login()  # password checked even when a token is given too
            status = await api.get_status()
        except DabstracterAuthError:
            return {}, {"base": "invalid_auth"}
        except DabstracterConnectionError:
            return {}, {"base": "cannot_connect"}
        except DabstracterError:
            _LOGGER.exception("Unexpected answer from %s", data[CONF_HOST])
            return {}, {"base": "unknown"}
        finally:
            release_session(session)
        if "dlm" not in status or "ev" not in status:
            return {}, {"base": "not_dabstracter"}
        role = (status.get("auth") or {}).get("role")
        if role not in ("user", "admin"):
            # viewer password: reading works, START / STOP / mode would answer 403
            return {}, {"base": "role_too_low"}
        return status, {}

    @staticmethod
    def _unique_id(status: Mapping[str, Any], host: str) -> str:
        name = ((status.get("wifi") or {}).get("host") or host).strip().lower()
        return name.removesuffix(".local")

    # ------------------------------------------------------------------ user
    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Manual setup: charger or P1 meter."""
        return self.async_show_menu(step_id="user", menu_options=["evse", "p1"])

    async def async_step_evse(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Charger: host + display token and / or password."""
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input)
            data[CONF_HOST] = normalize_host(data[CONF_HOST])
            status, errors = await self._validate(data)
            if not errors:
                await self.async_set_unique_id(self._unique_id(status, data[CONF_HOST]))
                self._abort_if_unique_id_configured(updates={CONF_HOST: data[CONF_HOST]})
                return self.async_create_entry(title=self._title(status, data[CONF_HOST]), data=data)
        defaults = user_input or {}
        schema = vol.Schema(
            {vol.Required(CONF_HOST, default=defaults.get(CONF_HOST, self._host or "")): str, **_cred_schema(defaults)}
        )
        return self.async_show_form(step_id="evse", data_schema=schema, errors=errors)

    @staticmethod
    def _title(status: Mapping[str, Any], host: str) -> str:
        return f"DABSTRACTER {(status.get('wifi') or {}).get('host') or host}"

    # ------------------------------------------------------------------ zeroconf
    async def async_step_zeroconf(self, discovery_info: ZeroconfServiceInfo) -> ConfigFlowResult:
        """A _http._tcp host whose name matched the manifest filter, or a _hwenergy._tcp P1 meter."""
        host = discovery_info.host
        if discovery_info.port and discovery_info.port != 80:
            host = f"{host}:{discovery_info.port}"
        if discovery_info.type.startswith("_hwenergy."):
            return await self._async_discovered_p1(discovery_info, host)
        session = new_session(self.hass)
        try:
            found = await probe(session, host)
        finally:
            release_session(session)
        if not found:
            return self.async_abort(reason="not_dabstracter")
        name = (discovery_info.hostname or discovery_info.name or host).split(".")[0].lower()
        await self.async_set_unique_id(name)
        self._abort_if_unique_id_configured(updates={CONF_HOST: host})
        self._host, self._name = host, name
        self.context["title_placeholders"] = {"name": name}
        return await self.async_step_zeroconf_confirm()

    async def async_step_zeroconf_confirm(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for the credentials of a discovered charger."""
        assert self._host
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input)
            data[CONF_HOST] = self._host
            status, errors = await self._validate(data)
            if not errors:
                return self.async_create_entry(title=self._title(status, self._host), data=data)
        return self.async_show_form(
            step_id="zeroconf_confirm",
            data_schema=vol.Schema(_cred_schema(user_input or {})),
            errors=errors,
            description_placeholders={"name": self._name or self._host, "host": self._host},
        )

    # ------------------------------------------------------------------ reauth
    async def async_step_reauth(self, entry_data: Mapping[str, Any]) -> ConfigFlowResult:
        """Credentials stopped working."""
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """New token / password."""
        entry = self._get_reauth_entry()
        if _is_p1(entry):
            return await self.async_step_p1_reauth()
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input)
            data[CONF_HOST] = entry.data[CONF_HOST]
            _status, errors = await self._validate(data)
            if not errors:
                return self.async_update_reload_and_abort(entry, data=data)
        return self.async_show_form(
            step_id="reauth_confirm",
            data_schema=vol.Schema(_cred_schema({CONF_USERNAME: entry.data.get(CONF_USERNAME, DEFAULT_USERNAME)})),
            errors=errors,
            description_placeholders={"host": entry.data[CONF_HOST]},
        )

    # ------------------------------------------------------------------ reconfigure
    async def async_step_reconfigure(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Change host / credentials."""
        entry = self._get_reconfigure_entry()
        if _is_p1(entry):
            return await self.async_step_p1_reconfigure()
        errors: dict[str, str] = {}
        if user_input is not None:
            data = _clean(user_input)
            data[CONF_HOST] = normalize_host(data[CONF_HOST])
            status, errors = await self._validate(data)
            if not errors:
                await self.async_set_unique_id(self._unique_id(status, data[CONF_HOST]))
                self._abort_if_unique_id_mismatch(reason="wrong_device")
                return self.async_update_reload_and_abort(entry, data=data)
        schema = vol.Schema(
            {
                vol.Required(CONF_HOST, default=entry.data[CONF_HOST]): str,
                **_cred_schema({CONF_USERNAME: entry.data.get(CONF_USERNAME, DEFAULT_USERNAME)}),
            }
        )
        return self.async_show_form(step_id="reconfigure", data_schema=schema, errors=errors)

    # ------------------------------------------------------------------ P1 meter
    async def _validate_p1(self, data: Mapping[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
        """Is it a DABSTRACTER P1 meter, and is the password right? Returns (diag json, errors)."""
        session = new_session(self.hass)
        try:
            diag = await probe_p1(session, data[CONF_HOST])
            if diag is None:
                api = P1Api(session, data[CONF_HOST])
                try:
                    await api.request("GET", "/api")
                except DabstracterConnectionError:
                    return {}, {"base": "cannot_connect"}
                except DabstracterError:
                    pass
                return {}, {"base": "not_p1"}
            if data.get(CONF_PASSWORD):
                api = P1Api(
                    session, data[CONF_HOST], username=data.get(CONF_USERNAME), password=data[CONF_PASSWORD]
                )
                await api.login()
                await api.get_status()
        except DabstracterAuthError:
            return {}, {"base": "invalid_auth"}
        except DabstracterConnectionError:
            return {}, {"base": "cannot_connect"}
        except DabstracterError:
            _LOGGER.exception("Unexpected answer from %s", data[CONF_HOST])
            return {}, {"base": "unknown"}
        finally:
            release_session(session)
        return diag, {}

    @staticmethod
    def _p1_data(user_input: Mapping[str, Any], host: str) -> dict[str, Any]:
        data = _clean(user_input)
        data[CONF_HOST] = host
        data[CONF_DEVICE_TYPE] = DEVICE_P1
        data.pop(CONF_TOKEN, None)
        return data

    async def async_step_p1(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """P1 meter: host, and a password only when the meter has a user password."""
        errors: dict[str, str] = {}
        if user_input is not None:
            data = self._p1_data(user_input, normalize_host(user_input[CONF_HOST]))
            diag, errors = await self._validate_p1(data)
            if not errors:
                await self.async_set_unique_id(p1_unique_id(diag["mac"]))
                self._abort_if_unique_id_configured(updates={CONF_HOST: data[CONF_HOST]})
                return self.async_create_entry(title=f"DABSTRACTER P1 {data[CONF_HOST]}", data=data)
        defaults = user_input or {}
        schema = vol.Schema(
            {vol.Required(CONF_HOST, default=defaults.get(CONF_HOST, self._host or "")): str, **_p1_cred_schema(defaults)}
        )
        return self.async_show_form(step_id="p1", data_schema=schema, errors=errors)

    async def _async_discovered_p1(self, discovery_info: ZeroconfServiceInfo, host: str) -> ConfigFlowResult:
        """_hwenergy._tcp: a real HomeWizard P1 dongle announces itself the same way, /api/diag tells them apart."""
        if discovery_info.properties.get("product_type") != "HWE-P1":
            return self.async_abort(reason="not_dabstracter")
        session = new_session(self.hass)
        try:
            diag = await probe_p1(session, host)
        finally:
            release_session(session)
        if diag is None:
            return self.async_abort(reason="not_dabstracter")
        await self.async_set_unique_id(p1_unique_id(diag["mac"]))
        self._abort_if_unique_id_configured(updates={CONF_HOST: host})
        name = (discovery_info.hostname or host).split(".")[0].lower()
        self._host, self._name = host, name
        self.context["title_placeholders"] = {"name": f"P1 {name}"}
        return await self.async_step_p1_confirm()

    async def async_step_p1_confirm(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Add a discovered P1 meter (password optional)."""
        assert self._host
        errors: dict[str, str] = {}
        if user_input is not None:
            data = self._p1_data(user_input, self._host)
            _diag, errors = await self._validate_p1(data)
            if not errors:
                return self.async_create_entry(title=f"DABSTRACTER P1 {self._name or self._host}", data=data)
        return self.async_show_form(
            step_id="p1_confirm",
            data_schema=vol.Schema(_p1_cred_schema(user_input or {})),
            errors=errors,
            description_placeholders={"name": self._name or self._host, "host": self._host},
        )

    async def async_step_p1_reauth(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """The P1 meter's password changed."""
        entry = self._get_reauth_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            data = self._p1_data(user_input, entry.data[CONF_HOST])
            _diag, errors = await self._validate_p1(data)
            if not errors:
                return self.async_update_reload_and_abort(entry, data=data)
        return self.async_show_form(
            step_id="p1_reauth",
            data_schema=vol.Schema(_p1_cred_schema({CONF_USERNAME: entry.data.get(CONF_USERNAME, DEFAULT_USERNAME)})),
            errors=errors,
            description_placeholders={"host": entry.data[CONF_HOST]},
        )

    async def async_step_p1_reconfigure(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Change the P1 meter's host / password."""
        entry = self._get_reconfigure_entry()
        errors: dict[str, str] = {}
        if user_input is not None:
            data = self._p1_data(user_input, normalize_host(user_input[CONF_HOST]))
            diag, errors = await self._validate_p1(data)
            if not errors:
                await self.async_set_unique_id(p1_unique_id(diag["mac"]))
                self._abort_if_unique_id_mismatch(reason="wrong_device")
                return self.async_update_reload_and_abort(entry, data=data)
        schema = vol.Schema(
            {
                vol.Required(CONF_HOST, default=entry.data[CONF_HOST]): str,
                **_p1_cred_schema({CONF_USERNAME: entry.data.get(CONF_USERNAME, DEFAULT_USERNAME)}),
            }
        )
        return self.async_show_form(step_id="p1_reconfigure", data_schema=schema, errors=errors)


def _seconds(lo: int, hi: int, step: int) -> NumberSelector:
    return NumberSelector(
        NumberSelectorConfig(min=lo, max=hi, step=step, mode=NumberSelectorMode.BOX, unit_of_measurement="s")
    )


class DabstracterOptionsFlow(OptionsFlow):
    """Polling and, for a charger, sending the name (the integration reloads after saving)."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Single form."""
        if _is_p1(self.config_entry):
            return await self.async_step_p1()
        if user_input is not None:
            return self.async_create_entry(data={k: v if k == CONF_SEND_NAME else int(v) for k, v in user_input.items()})
        opts = self.config_entry.options
        schema = vol.Schema(
            {
                vol.Required(CONF_SCAN_INTERVAL, default=opts.get(CONF_SCAN_INTERVAL, SCAN_INTERVAL.seconds)): _seconds(2, 60, 1),
                vol.Required(CONF_STATUS_INTERVAL, default=opts.get(CONF_STATUS_INTERVAL, STATUS_INTERVAL.seconds)): _seconds(10, 600, 5),
                vol.Required(CONF_ENERGY_INTERVAL, default=opts.get(CONF_ENERGY_INTERVAL, ENERGY_INTERVAL.seconds)): _seconds(30, 3600, 30),
                vol.Required(CONF_SEND_NAME, default=opts.get(CONF_SEND_NAME, SEND_NAME_DEFAULT)): BooleanSelector(),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)

    async def async_step_p1(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """P1 meter: live values and status interval."""
        if user_input is not None:
            return self.async_create_entry(data={k: int(v) for k, v in user_input.items()})
        opts = self.config_entry.options
        return self.async_show_form(
            step_id="p1",
            data_schema=vol.Schema(
                {
                    vol.Required(CONF_SCAN_INTERVAL, default=opts.get(CONF_SCAN_INTERVAL, P1_SCAN_INTERVAL.seconds)): _seconds(2, 60, 1),
                    vol.Required(CONF_STATUS_INTERVAL, default=opts.get(CONF_STATUS_INTERVAL, P1_STATUS_INTERVAL.seconds)): _seconds(5, 600, 5),
                    vol.Required(CONF_ENERGY_INTERVAL, default=opts.get(CONF_ENERGY_INTERVAL, P1_ENERGY_INTERVAL.seconds)): _seconds(30, 3600, 30),
                }
            ),
        )
