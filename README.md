# DABSTRACTER EVSE & P1 meter – Home Assistant integration + cards

Native Home Assistant integration for the DABSTRACTER EVSE wallbox and the DABSTRACTER P1 meter (with or
without a charger). It talks to the devices over their **local Wi-Fi HTTP API** — no MQTT, no cloud, works
offline. The package includes two phone-first Lovelace cards (`dabstracter-charger-card`,
`dabstracter-p1-card`) that the integration loads automatically.

[Magyar leírás → README.hu.md](README.hu.md)

| | |
|---|---|
| Version | 0.7.0 ([changelog](CHANGELOG.md)) |
| Home Assistant | 2025.1 or newer (logo display needs 2026.x) |
| Charger firmware | 2.8.76 or newer (`/api/mini`) |
| P1 meter firmware | 0.5.65 or newer |
| Connection | local HTTP polling (`local_polling`) |
| License | [MIT](LICENSE) |

## Contents

- [MQTT or this integration?](#mqtt-or-this-integration-pick-one)
- [Installation](#installation) · [Setup](#setup) · [Entities](#entities) · [Services](#services)
- [P1 meter](#p1-meter) · [Charger card](#charger-card) · [Troubleshooting](#troubleshooting) · [How it works](#how-it-works)

## MQTT or this integration? Pick one

The charger firmware can also publish **MQTT Home Assistant discovery** (Config → MQTT → “HA discovery”).
If you enable both, every measurement appears **twice** (two devices, duplicated entities).

| | This integration (HTTP) | MQTT discovery (firmware) |
|---|---|---|
| Needs | charger IP / hostname only | MQTT broker (e.g. Mosquitto add-on) |
| Updates | poll: 5 s live, 30 s status, 60 s energy | push, at the firmware publish rate |
| Control | START / STOP / CP wake, mode, current, **charge limit, deadline plan** | START / STOP, mode, current |
| Energy data | session, total, today, month kWh, price, discounted band | as published by firmware MQTT |
| Charger card | automatic, entity discovery | pick entities manually |
| Discovery | zeroconf (`devse*` / `dabstracter*` on `_http._tcp`) | MQTT discovery |

**Recommendation:** if you are not already on MQTT, use this integration. When switching, disable
*HA discovery* (or MQTT entirely) on the charger, then delete the old MQTT device in Home Assistant
(Settings → Devices → MQTT device → ⋮ → Delete).

## Installation

### With HACS
1. HACS → ⋮ → *Custom repositories* → URL: `https://github.com/dabstracter/dabstracter-evse-ha`, type: **Integration**.
2. Search for **DABSTRACTER EVSE** → *Download*.
3. Restart Home Assistant.

### Manual
1. Copy the full `custom_components/dabstracter` folder into your HA `config/custom_components/`
   (including `brand`, `translations`, and `www`). Correct path:
   `config/custom_components/dabstracter/manifest.json`.
2. Restart Home Assistant (Settings → System → power icon → *Restart*). Reloading YAML is not enough.
3. Hard-refresh the browser (Ctrl+F5) so the logo and card load.

To update: overwrite the folder the same way, then restart.

## Setup

### 1. Credentials from the charger
- **Display token:** on the charger web UI as **admin**: Config → Display. Generate one if needed.
  Enough for status, START / STOP, mode, and current.
- **Password:** `user` or `admin` password. Charge limit and deadline plan need it **only with firmware
  older than 2.8.110**; from 2.8.110 the display token is enough for those too.
- You can provide both: polling uses the token; limit / plan use the password.
- If the charger has no admin password (open UI), leave the fields empty.
- A `viewer` password is rejected: it cannot control the charger.

### 2. Add the integration
*Settings → Devices & services → Add integration → DABSTRACTER EVSE.* If the charger hostname starts with
`devse…` or `dabstracter…`, Home Assistant may also offer it under “Discovered”.

| Field | Purpose |
|---|---|
| Hostname or IP | e.g. `192.168.1.50` or `devse.local`. IP is more reliable — reserve a DHCP lease |
| Display token | see above |
| Username + password | `user` or `admin` + password |

Later: integration ⋮ menu → *Reconfigure* (host, token, password). If the charger rejects stored credentials
(e.g. password or token change), Home Assistant prompts for re-authentication.

> **Why not Basic Auth?** The firmware requires a CSRF header on every POST, and when that header is
> present it rejects Basic Auth. With a password, the integration logs in once (`POST /api/login`,
> “remember me”, 30 days) and reuses the session cookie.

## Entities

One device, 36 entities. Entity IDs follow the Home Assistant language
(e.g. on a Hungarian HA: `sensor.dabstracter_devse_toltesi_teljesitmeny`).

### Sensors

| Name (EN) | Key | Unit | Source | Notes |
|---|---|---|---|---|
| Charging power | `charging_power` | W | `/api/mini` `pW` | |
| Charging current | `charging_current` | A | `/api/mini` `a` | |
| Applied current | `set_current` | A | `/api/mini` `setA` | hidden by default; last DLM-set current |
| EV status | `ev_status` | – | `/api/mini` `st` | ready, connected, charging, stopped, error… attrs: `code`, `text`, `full` |
| Mode | `mode_sensor` | – | `/api/mini` `mode` | hidden by default (use the select for UI; this is for automations) |
| Session energy | `session_energy` | kWh | `/api/mini` `sessWh` | attrs: `duration_s`, `cost` |
| Session duration | `session_duration` | min | `/api/mini` `sessS` | |
| Session cost | `session_cost` | HUF | `/api/mini` `sessFt` | only if cost calculation is enabled on the charger |
| Total energy | `total_energy` | kWh | `/api/energy` `total` | Energy dashboard compatible; attrs: PV / battery share |
| Today energy | `today_energy` | kWh | `/api/mini` `todayWh` (2.8.110+), else `/api/energy` `days` | |
| Month energy | `month_energy` | kWh | `/api/mini` `monthWh` (2.8.110+), else `/api/energy` `months` | |
| Current price | `price` | HUF/kWh | `/api/energy` `cost.price` | only if cost calculation is enabled; attrs: `tier`, `low`, `high` |
| Discount band used | `band_used` | kWh | `cost.usedWh` | attrs: `percent`, `tier`, `period`, `monthly`, `partial` |
| Discount band limit | `band_limit` | kWh | `cost.limitWh` | |
| PV power | `pv_power` | W | `/api/mini` `pv` | |
| Grid power | `grid_power` | W | `/api/mini` `grid` | + import, − export |
| House load | `house_power` | W | `/api/mini` `house` | excluding the car |
| Home battery power | `battery_power` | W | `/api/mini` `batW` | + discharge, − charge |
| Home battery | `battery_soc` | % | `/api/mini` `soc` | |
| Wi-Fi signal | `wifi_rssi` | dBm | `/api/mini` `rssi` | diagnostic, hidden by default |

Inputs that are not wired on the charger (e.g. no P1 meter or inverter) stay “unknown”.

### Other entities

| Type | Name (EN) | Key | Behaviour |
|---|---|---|---|
| binary_sensor | Charging | `charging` | EV status 5 or 6 |
| binary_sensor | Car connected | `car_connected` | on: EV status 3–6, off: 1 (for at least 8 s). While the charge controller has no power, or in STOP / fault, the last known state stays (also after a HA restart); `live`: sure right now, `since`: since when |
| binary_sensor | Charge limit active | `limit_active` | limit details in attributes |
| binary_sensor | Deadline plan active | `plan_active` | plan details in attributes |
| binary_sensor | Inverter protection active | `inverter_protection` | high grid voltage sets the charging current now; attributes: voltage, min_current, start_voltage; only there while the protection is on (firmware 2.8.139+) |
| binary_sensor | Paused | `paused` | the pause relay has cut the charge controller's power; attributes: relay, starting, since |
| binary_sensor | Fail-safe | `fail_safe` | diagnostic |
| select | Mode | `mode` | MAN / PV / PV ECO / FAST |
| number | Max current | `max_current` | manual current in MAN, upper cap otherwise; `minA` … installation max (firmware 2.8.113+, else 32 A) |
| button | Start | `start` | switches to MAN and starts with manual current |
| button | Stop | `stop` | |
| button | Wake car (CP) | `cpwake` | CP-relay wake if the car is asleep; only there if the CP relay is set up on the charger |
| number | Charging limit (battery %) | `limit_soc` | 0 = no limit; otherwise stops at this battery % (in any mode) |
| number | Charging limit (kWh) | `limit_kwh` | 0 = no limit; otherwise stops after this much energy. The charger keeps one limit: the other type shows 0 |
| number | Target-time charging energy | `plan_energy` | kWh for the next plan (remembered); shows the active plan's value |
| time | Target-time charging ready by | `plan_time` | ready-by time for the next plan (remembered, default 07:00) |
| button | Start target-time charging | `plan_start` | sends *energy* by *ready by* |
| button | Cancel target-time charging | `plan_cancel` | |

## Options

Integration → ⚙ *Configure*: how often Home Assistant polls the charger, and whether to send the name behind a command.

| Option | Default | Range |
|---|---|---|
| Live values (`/api/mini`) | 5 s | 2–60 s |
| Status, limit, target time (`/api/status`) | 30 s | 10–600 s |
| Energy history (`/api/energy`) | 60 s | 30–3600 s; with firmware 2.8.110+ used five times less often |
| Send the name with commands | on | on / off |

The integration reloads after saving.

### What is sent with commands?

With the buttons, mode and current the charger also gets that the command came from Home Assistant, and the name of
the user, automation or script that asked for it (at most 60 characters). This can show later who or what started a
charge; it needs charger firmware that supports it, older firmware ignores it. With DABSTRACTER Cloud the name can
also appear in the portal.

- If it is not certain who asked, no name is sent.
- Sending the name can be turned off with the option above; then only that the command came from Home Assistant is sent.
- No name is sent with the limit and target time settings. The name is redacted in downloaded diagnostics.

## Services

Both services need the password with firmware older than 2.8.110 (see [Setup](#setup)); from 2.8.110 the
display token is enough. They return the charger response (`response_variable`). With multiple chargers,
pass `device_id`. The same actions are also available as entities (limit numbers, plan number / time / buttons).

```yaml
# Stop at 80 % (current battery 45 %)
action: dabstracter.set_limit
data:
  type: soc        # soc | kwh
  value: 80
  start_soc: 45    # optional; use if you have no MQTT SOC
---
action: dabstracter.set_limit
data:
  clear: true
---
# Have 20 kWh by 07:00
action: dabstracter.set_plan
data:
  type: kwh        # kwh | km | soc
  value: 20
  time: "07:00"
---
action: dabstracter.set_plan
data:
  cancel: true
```

Example automation: when the discounted band is exhausted, switch to PV ECO.

```yaml
triggers:
  - trigger: state
    entity_id: sensor.dabstracter_devse_kedvezmenyes_sav_felhasznalt
    attribute: tier
    to: high
actions:
  - action: select.select_option
    target:
      entity_id: select.dabstracter_devse_uzemmod
    data:
      option: pv_eco
```

## P1 meter

The integration also adds the **DABSTRACTER P1 meter** (firmware 0.5.65 or newer, ESP32-C3 or -C6),
with or without a charger. It reads the meter over the local network, like the charger: no cloud,
no MQTT. The meter takes no commands, so it has sensors only.

**Add it:** *Settings → Devices & services → Add integration → DABSTRACTER → P1 meter*, or accept the
discovered meter (it announces itself as `_hwenergy._tcp`). Leave the password empty unless a *user*
password is set on the meter. Then the grid values still work, but solar, battery and power factor need
the password.

The meter speaks the HomeWizard API, so Home Assistant's HomeWizard integration may offer it too.
Use one of them, not both: ignore the HomeWizard offer. A real HomeWizard dongle is not taken by this
integration.

| Entity | Notes |
|---|---|
| Grid power | W, negative = export |
| Power / current / voltage L1–L3 | only the phases the meter sends |
| Frequency, active tariff, gas | when the meter sends them |
| Energy import / export | kWh, for the Energy dashboard; per-tariff counters disabled by default |
| Import / export today and this month | kWh; export is counted from the meter's counter (marked *partial* when the day or month began while Home Assistant was not running) |
| Cost today / this month, electricity price | HUF, when cost tracking is on in the meter |
| Solar power, house power | when an inverter is set up on the meter |
| Home battery power, battery | W (+ discharging, − charging) and %, when the inverter reports a battery |
| Power factor, reactive power | when the meter sends them (reactive power disabled by default) |
| Smart meter data | diagnostic: off when no telegram came for 15 s |
| Wi-Fi strength / signal | diagnostic |

Options: live values every 5 s (`/api/v1/data`), solar / battery / power factor every 15 s (`/api/status`), today / month and cost every 60 s (`/api/energy`).

**Card:** *Add card* → **DABSTRACTER P1 meter** (`custom:dabstracter-p1-card`). Made for phones: the grid
power (import / export) is always on top; every other part can be shown, moved under the **Details** fold
or hidden, in the visual editor or in YAML (`show` | `details` | `hide`):

```yaml
type: custom:dabstracter-p1-card
device_id: <P1 meter device id>   # optional if you have only one P1 meter
title: House                       # optional
flow: show                         # energy flow (bar or diagram)
flow_view: diagram                 # diagram | bar; switchable on the card, remembered in the browser
show_car: true                     # the car in the flow when HA has one DABSTRACTER charger too
sources: hide                      # solar · house · battery tiles
today: show                        # import, export, cost today
month: show                        # the same for this month
price: details                     # electricity price and discount band
phases: details                    # L1–L3 (current when the meter sends no per-phase power)
totals: hide                       # lifetime meter readings
show_cost: true
```

## Charger card

The integration serves the card (`/dabstracter/dabstracter-charger-card.js`) and loads it on every
dashboard — **no manual resource entry**. Edit dashboard → *Add card* → **DABSTRACTER charger**.
In the visual editor, pick the charger device; entities are discovered automatically and can be overridden.

```yaml
type: custom:dabstracter-charger-card
device_id: <charger device id>   # optional if you have only one charger
title: Garage                    # optional
view: compact                    # compact (default) | full
show_why: true                   # why this is the current (while charging)
show_limits: true                # charge limit + deadline plan quick actions
show_band: true                  # monthly discounted band
show_stats: true                 # today / month / total kWh
show_flow: true                  # energy flow
flow_view: bar                   # bar | diagram; switchable on the card, remembered in the browser
entities:                        # optional per-role overrides
  power: sensor.some_other_power
```

Overridable roles: `status`, `power`, `current`, `session`, `mode`, `amps`, `start`, `stop`, `cpwake`,
`band`, `band_limit`, `price`, `pv`, `grid`, `house`, `battery`, `soc`, `charging`, `limit`, `plan`,
`today`, `month`, `total`, `vg`, `paused`.

### Compact view (default)

One screen for daily use, about a third of the height of the full card:

- status on the left, power large on the right; under them current, session kWh, duration and cost;
  when not charging, what it waits for, and with a pause relay how long the controller has had power;
- **three steps**: Power → Car → Charging; a finished step is green (without a pause relay the first is the charger);
- a thin **energy rail** showing where the power comes from (solar / grid / battery colours), with the values
  and small badges: discount band %, active limit, target time. It shimmers while the car is charging;
- **START / STOP**: only STOP while charging; both while there is something to stop (the controller has power, or the
  charger may start again by itself); only START after a manual stop. The current with −/+ is below;
- mode segments;
- while charging, **why this is the current**: limited by the fuse, the solar surplus, the car or something else, with a bar;
- **Details**: the slider, limit and target-time quick actions, band meter, today / month / total, energy flow
  (bar or diagram), CP wake, and the “Updated x s ago” footer. The browser remembers whether it was open.
  A lost connection is shown even when Details is closed.

`view: full` shows everything at once, as before (now with tighter spacing).

### Full view

Top to bottom:
- status (coloured dot, pulses while charging) + mode + power; then current, session kWh, session
  duration and cost (if cost calculation is enabled on the charger), plus active limit / plan;
- **START** and **STOP** side by side; CP wake under “More”;
- mode segments with short explanations;
- current with −/+ and a slider (debounced so multi-step changes become one command);
- **charge limit** (collapsible): 80 / 90 / 100 %, 10 / 20 / 30 kWh, “Clear limit”;
- **deadline plan** (collapsible): how much (10 / 20 / 30 kWh) + by when (06:00 / 07:00 / 08:00) → Set;
  “Cancel” when active, ETA in the header. Both need a password in the integration;
- monthly discounted band: green → yellow from 75 % → orange from 90 % → red above the limit, with price;
- today / month / total kWh tiles;
- energy flow in bar or diagram view;
- footer: “Updated 4 s ago”, or a red “No connection to charger” warning.

The card is Hungarian when the HA language is Hungarian, otherwise English. No CDN / external loads.

## Troubleshooting

| Symptom | What to do |
|---|---|
| Integration not found | Wrong folder: `manifest.json` must be at `config/custom_components/dabstracter/`. Restart required. |
| “Charger did not respond” | Check host/IP in a browser (`http://<host>/`); try IP instead of `.local`. |
| “Invalid token or password” | After five failures the charger locks for 30 s. Re-copy the token from the admin UI. |
| “View-only credentials” | You entered a `viewer` password; use the token or `user` password. |
| Limit / plan errors | Firmware older than 2.8.110: password required (Reconfigure → password), or update the firmware. |
| Duplicate entities | MQTT discovery is still enabled on the charger (see above). Home Assistant also shows a warning under Settings → Repairs while the MQTT device exists. |
| “Discovered: devse2” | Second charger, or the same one under another mDNS name. Ignore via ⋮ if it is the same device. |
| No logo | Needs HA 2026.x, `brand/` present, restart + Ctrl+F5. |
| Card missing | Ctrl+F5 / clear mobile app cache; Settings → System → Logs, search `dabstracter`. |

For bug reports: device page → ⋮ → *Download diagnostics* (token, password, IPs, SSID, and the name behind a charge are redacted),
plus the log line from Settings → System → Logs. Issues: [GitHub Issues](https://github.com/dabstracter/dabstracter-evse-ha/issues).

## How it works

| Endpoint | When | Auth |
|---|---|---|
| `GET /api/mini` | every 5 s (~0.5 kB) | token / cookie |
| `GET /api/status` | every 30 s and after commands (~6 kB) | token / cookie |
| `GET /api/energy` | every 60 s and after commands | token / cookie |
| `POST /api/cmd` | buttons, mode, current; `src`, `by`: [who asked](#what-is-sent-with-commands) | token / cookie |
| `POST /api/limit`, `POST /api/plan` | services, limit / plan entities | cookie (password); token from firmware 2.8.110 |
| `POST /api/login` | first password request and once after 401 | password |

The card also uses a Home Assistant websocket command: `dabstracter/status` (`device_id`) →
`{ok, last_update, host}` for the footer timestamp.

- Every POST sends `X-Requested-With: DABSTRACTER` (firmware CSRF protection).
- Device unique id is the charger hostname (`wifi.host`). From firmware 2.8.110 the MAC address is also attached to the device.
- If the charger is unreachable, entities go unavailable and HA retries every 5 s.
- Zeroconf hits are verified against `/api/status` before they are offered.

## Building the card

The card bundle in `custom_components/dabstracter/www/dabstracter-charger-card.js` is built from the
TypeScript source in [`card/src`](card/src) (Lit, bundled with esbuild):

```bash
cd card
npm ci
npm run build   # writes dist/ and copies the bundle into custom_components/dabstracter/www/
```

The repository's *Card build* check rebuilds it on every push and fails if the committed bundle differs
from the source.

## License

[MIT](LICENSE) © 2026 DABSTRACTER
