// DABSTRACTER charger card for Home Assistant (Lit). Phone-first, in the style of the portal's
// "Vezérlés" tab: status + power hero (session time / cost), START / STOP, mode segments, current −/+
// and slider, charging limit and target-time quick chips, monthly discount band meter, today / month /
// total kWh, energy flow as bar or diagram, and a "last update" footer. Entities are found by
// device + translation_key of the dabstracter integration; each one can be overridden in the editor.
import { LitElement, html, svg, css, unsafeCSS, nothing, type PropertyValues, type TemplateResult } from "lit";
import "./dabstracter-p1-card";
import { svgIcon, ICON_CSS, type IconName } from "./icons";  // the P1 meter card ships in the same file

const VERSION = "0.4.2";

type HassEntity = { entity_id: string; state: string; attributes: Record<string, any> };
type EntReg = { entity_id: string; device_id?: string; platform?: string; translation_key?: string };
type Hass = {
  states: Record<string, HassEntity>;
  entities?: Record<string, EntReg>;
  devices?: Record<string, { id: string; name?: string; name_by_user?: string }>;
  locale?: { language: string };
  language?: string;
  connection?: { sendMessagePromise: (msg: Record<string, any>) => Promise<any> };
  callService: (domain: string, service: string, data: Record<string, any>) => Promise<any>;
  formatEntityState?: (s: HassEntity) => string;
};

type Role =
  | "status" | "power" | "current" | "session" | "mode" | "amps" | "start" | "stop" | "cpwake"
  | "band" | "band_limit" | "price" | "pv" | "grid" | "house" | "battery" | "soc" | "charging" | "limit" | "plan"
  | "today" | "month" | "total";

// role -> [domain, translation_key]
const ROLES: Record<Role, [string, string]> = {
  status: ["sensor", "ev_status"],
  power: ["sensor", "charging_power"],
  current: ["sensor", "charging_current"],
  session: ["sensor", "session_energy"],
  mode: ["select", "mode"],
  amps: ["number", "max_current"],
  start: ["button", "start"],
  stop: ["button", "stop"],
  cpwake: ["button", "cpwake"],
  band: ["sensor", "band_used"],
  band_limit: ["sensor", "band_limit"],
  price: ["sensor", "price"],
  pv: ["sensor", "pv_power"],
  grid: ["sensor", "grid_power"],
  house: ["sensor", "house_power"],
  battery: ["sensor", "battery_power"],
  soc: ["sensor", "battery_soc"],
  charging: ["binary_sensor", "charging"],
  limit: ["binary_sensor", "limit_active"],
  plan: ["binary_sensor", "plan_active"],
  today: ["sensor", "today_energy"],
  month: ["sensor", "month_energy"],
  total: ["sensor", "total_energy"],
};

interface CardConfig {
  type: string;
  device_id?: string;
  title?: string;
  show_band?: boolean;
  show_flow?: boolean;
  show_stats?: boolean;
  show_limits?: boolean;
  flow_view?: "bar" | "diagram";
  view?: "compact" | "full";
  entities?: Partial<Record<Role, string>>;
}

const MODES: [string, string][] = [["man", "MAN"], ["pv", "PV"], ["pv_eco", "PV ECO"], ["fast", "FAST"]];
const LIMIT_CHIPS: [string, number][] = [["soc", 80], ["soc", 90], ["soc", 100], ["kwh", 10], ["kwh", 20], ["kwh", 30]];
const PLAN_KWH = [10, 20, 30];
const PLAN_TIMES = ["06:00", "07:00", "08:00"];
const FLOW_VIEW_KEY = "dabstracter-flow-view";

const C = { pv: "#facc15", grid: "#3b82f6", house: "#2dd4bf", bat: "#22c55e", ev: "#a78bfa", exp: "#38bdf8" };

const I18N: Record<string, Record<string, string>> = {
  en: {
    start: "START", stop: "STOP", mode: "Mode", cur_man: "Manual current", cur_cap: "Max current",
    band: "Discount band", low: "low price", high: "high price", flow: "Energy flow", sources: "In", loads: "Out",
    pv: "PV", grid: "Grid", battery: "Battery", house: "House", ev: "Car", export: "Export", charge: "Battery",
    unavailable: "Charger unavailable", missing: "Pick the DABSTRACTER device in the card editor.",
    cpwake: "Wake car (CP)", limit: "Charging limit", plan: "Target time", more: "More", over: "over the limit",
    device: "Charger", title: "Title", show_band: "Show discount band", show_flow: "Show energy flow",
    show_stats: "Show today / month / total", show_limits: "Show limit and target time", flow_view: "Energy flow view",
    entities: "Entities (optional overrides)",
    mode_d0: "Manual: fixed current, no solar control.",
    mode_d1: "Solar surplus only; stops when there is not enough.",
    mode_d2: "Solar surplus + minimum current from the grid.",
    mode_d3: "Fastest: the most the fuse allows.",
    none: "none", clear: "Clear limit", cancel: "Cancel", set: "Set", how_much: "How much", by_when: "Ready by",
    eta: "ETA", left: "left", today: "Today", month: "This month", total: "Total", bar: "Bar", diagram: "Diagram",
    updated: "Updated {t} ago", offline: "No connection to the charger · last data {t} ago", now: "just now",
    s: "{n} s", m: "{n} min", h: "{h} h {m} min", limit_set: "Limit set", plan_set: "Target time set",
    details: "Details", less: "Less", plug_in: "Plug in the car", view: "Layout", compact: "Compact", full: "Full",
    band_short: "Band", limit_short: "Limit", plan_short: "Ready by", nothing_flows: "No power flow", manual: "manual", cap: "max",
    min_short: "min", self: "self", pv_long: "Solar", house_tot: "House total", grid_in: "From grid",
    bat_chg: "Charging", bat_dis: "Discharging", ev_own: "{n} % own",
  },
  hu: {
    start: "START", stop: "STOP", mode: "Üzemmód", cur_man: "Kézi áram", cur_cap: "Max. áram",
    band: "Kedvezményes sáv", low: "kedvezményes ár", high: "magas ár", flow: "Energiafolyam", sources: "Be", loads: "Ki",
    pv: "PV", grid: "Hálózat", battery: "Akku", house: "Ház", ev: "Autó", export: "Betáplálás", charge: "Akku",
    unavailable: "A töltő nem elérhető", missing: "Válaszd ki a DABSTRACTER eszközt a kártya-szerkesztőben.",
    cpwake: "Autó ébresztése (CP)", limit: "Töltési limit", plan: "Célidős töltés", more: "Továbbiak", over: "a sáv felett",
    device: "Töltő", title: "Cím", show_band: "Kedvezményes sáv mutatása", show_flow: "Energiafolyam mutatása",
    show_stats: "Mai / havi / összes kWh mutatása", show_limits: "Limit és célidő mutatása", flow_view: "Energiafolyam nézet",
    entities: "Entitások (opcionális felülírás)",
    mode_d0: "Kézi: fix áram, napelem-szabályozás nélkül.",
    mode_d1: "Csak napelem-többlet; ha kevés, leáll.",
    mode_d2: "Napelem-többlet + minimum áram a hálózatról.",
    mode_d3: "Leggyorsabb: amennyit a biztosíték enged.",
    none: "nincs", clear: "Limit törlése", cancel: "Megszakítás", set: "Beállítás", how_much: "Mennyit", by_when: "Mikorra",
    eta: "várható", left: "hátra", today: "Ma", month: "E hónap", total: "Összesen", bar: "Sáv", diagram: "Diagram",
    updated: "Frissítve {t}", offline: "Nincs kapcsolat a töltővel · utolsó adat {t}", now: "most",
    s: "{n} mp-e", m: "{n} perce", h: "{h} ó {m} perce", limit_set: "Limit beállítva", plan_set: "Célidő beállítva",
    details: "Részletek", less: "Kevesebb", plug_in: "Csatlakoztasd az autót", view: "Elrendezés", compact: "Kompakt", full: "Teljes",
    band_short: "Sáv", limit_short: "Limit", plan_short: "Kész", nothing_flows: "Nincs energiaáramlás", manual: "kézi", cap: "max",
    min_short: "perc", self: "önellátás", pv_long: "Napelem", house_tot: "Ház összesen", grid_in: "Hálózatból",
    bat_chg: "Akku töltés", bat_dis: "Akku kisütés", ev_own: "{n} % saját",
  },
};

function lang(hass?: Hass): string {
  const l = hass?.locale?.language || hass?.language || "en";
  return l.startsWith("hu") ? "hu" : "en";
}

export function resolveEntities(hass: Hass, cfg: CardConfig): Partial<Record<Role, string>> {
  const out: Partial<Record<Role, string>> = {};
  const reg = Object.values(hass.entities || {});
  for (const role of Object.keys(ROLES) as Role[]) {
    const override = cfg.entities?.[role];
    if (override) { out[role] = override; continue; }
    if (!cfg.device_id) continue;
    const [domain, key] = ROLES[role];
    const hit = reg.find((e) => e.device_id === cfg.device_id && e.platform === "dabstracter"
      && e.translation_key === key && e.entity_id.startsWith(domain + "."));
    if (hit) out[role] = hit.entity_id;
  }
  return out;
}

function firstDevice(hass: Hass): string | undefined {
  // a charger: P1 meters of the same integration have no ev_status sensor
  const e = Object.values(hass.entities || {}).find((x) => x.platform === "dabstracter" && x.device_id && x.translation_key === "ev_status");
  return e?.device_id;
}

const num = (s?: HassEntity): number | null => {
  if (!s) return null;
  const v = Number(s.state);
  return Number.isFinite(v) && s.state !== "" ? v : null;
};

function bandColor(p: number): string {
  return p > 100 ? "#ef4444" : p >= 90 ? "#f97316" : p >= 75 ? "#eab308" : "#10b981";
}

function fmtW(w: number, loc: string): string {
  if (Math.abs(w) >= 1000) return `${(w / 1000).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kW`;
  return `${Math.round(w)} W`;
}

function fmtKwh(v: number, loc: string, digits = 1): string {
  return `${v.toLocaleString(loc, { maximumFractionDigits: digits })} kWh`;
}

function readView(): "bar" | "diagram" | null {
  try { const v = localStorage.getItem(FLOW_VIEW_KEY); return v === "bar" || v === "diagram" ? v : null; } catch { return null; }
}
function saveView(v: string) { try { localStorage.setItem(FLOW_VIEW_KEY, v); } catch { /* private mode */ } }
const DETAILS_KEY = "dabstracter-details-open";
function readOpen(): boolean { try { return localStorage.getItem(DETAILS_KEY) === "1"; } catch { return false; } }
function saveOpen(v: boolean) { try { localStorage.setItem(DETAILS_KEY, v ? "1" : "0"); } catch { /* private mode */ } }

class DabstracterChargerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _pendingA: { state: true },
    _busy: { state: true },
    _more: { state: true },
    _view: { state: true },
    _planKwh: { state: true },
    _planTime: { state: true },
    _link: { state: true },
    _tick: { state: true },
    _open: { state: true },
  };

  hass?: Hass;
  _config?: CardConfig;
  _pendingA: number | null = null;
  _busy = "";
  _more = false;
  _view: "bar" | "diagram" = "bar";
  _planKwh: number | null = null;
  _planTime: string | null = null;
  _link: { ok: boolean; last: number | null } | null = null;
  _tick = 0;
  _open = false;
  private _aTimer = 0;
  private _clock = 0;
  private _ents: Partial<Record<Role, string>> = {};
  private _deviceId?: string;
  private _linkAt = 0;

  static getConfigElement() { return document.createElement("dabstracter-charger-card-editor"); }

  static getStubConfig(hass: Hass): Partial<CardConfig> {
    return { device_id: firstDevice(hass) };
  }

  setConfig(config: CardConfig) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { show_band: true, show_flow: true, show_stats: true, show_limits: true, ...config };
    this._view = readView() ?? config.flow_view ?? "bar";
    this._open = readOpen();
  }

  getCardSize() { return this._config?.view === "full" ? 9 : this._open ? 8 : 4; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

  connectedCallback() {
    super.connectedCallback();
    // re-render the "updated x s ago" text and refresh the link info now and then
    this._clock = window.setInterval(() => { this._tick++; this._fetchLink(); }, 5000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._clock);
  }

  protected willUpdate(changed: PropertyValues) {
    if ((changed.has("hass") || changed.has("_config")) && this.hass && this._config) {
      const cfg = this._config.device_id || this._config.entities ? this._config : { ...this._config, device_id: firstDevice(this.hass) };
      this._ents = resolveEntities(this.hass, cfg);
      const st = this._ents.status;
      this._deviceId = cfg.device_id || (st ? this.hass.entities?.[st]?.device_id : undefined);
      if (!this._linkAt) this._fetchLink();
    }
  }

  /** Last successful poll of the integration (websocket dabstracter/status); hidden on older versions. */
  private async _fetchLink() {
    if (!this.hass?.connection || !this._deviceId || Date.now() - this._linkAt < 9000) return;
    this._linkAt = Date.now();
    try {
      const r = await this.hass.connection.sendMessagePromise({ type: "dabstracter/status", device_id: this._deviceId });
      this._link = { ok: !!r.ok, last: r.last_update ? Date.parse(r.last_update) : null };
    } catch {
      this._link = null;
    }
  }

  private t(k: string, p: Record<string, string | number> = {}): string {
    const l = lang(this.hass);
    let s = I18N[l][k] ?? I18N.en[k] ?? k;
    for (const [a, b] of Object.entries(p)) s = s.replace(`{${a}}`, String(b));
    return s;
  }
  private s(role: Role): HassEntity | undefined { const id = this._ents[role]; return id ? this.hass?.states[id] : undefined; }

  private _ago(ms: number): string {
    const sec = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (sec < 3) return this.t("now");
    if (sec < 60) return this.t("s", { n: sec });
    if (sec < 3600) return this.t("m", { n: Math.floor(sec / 60) });
    return this.t("h", { h: Math.floor(sec / 3600), m: Math.floor((sec % 3600) / 60) });
  }

  private _dur(sec: number): string {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    const hu = lang(this.hass) === "hu";
    return h ? `${h} ${hu ? "ó" : "h"} ${m} ${this.t("min_short")}` : `${m} ${this.t("min_short")}`;
  }

  private async _call(domain: string, service: string, data: Record<string, any>, busy: string, ok?: string) {
    if (!this.hass) return false;
    this._busy = busy;
    try {
      await this.hass.callService(domain, service, data);
      if (ok) this._toast(ok);
      return true;
    } catch (err: any) {
      this._toast(err?.message || String(err));
      return false;
    } finally { this._busy = ""; }
  }

  private _toast(message: string) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  private _press(role: "start" | "stop" | "cpwake") {
    const id = this._ents[role]; if (!id) return;
    if (navigator.vibrate) { try { navigator.vibrate(20); } catch { /* ignore */ } }
    this._call("button", "press", { entity_id: id }, role);
  }

  private _mode(option: string) {
    const id = this._ents.mode; if (!id) return;
    this._call("select", "select_option", { entity_id: id, option }, "mode:" + option);
  }

  /** −/+ and slider: show the new value at once, send it after a short pause (one command for many steps). */
  private _setA(value: number) {
    const st = this.s("amps"); if (!st) return;
    const min = Number(st.attributes.min ?? 6), max = Number(st.attributes.max ?? 32);
    this._pendingA = Math.max(min, Math.min(max, Math.round(value)));
    clearTimeout(this._aTimer);
    this._aTimer = window.setTimeout(async () => {
      const v = this._pendingA; if (v == null) return;
      await this._call("number", "set_value", { entity_id: st.entity_id, value: v }, "amps");
      this._pendingA = null;
    }, 900);
  }

  private _step(delta: number) {
    const st = this.s("amps"); if (!st) return;
    this._setA((this._pendingA ?? num(st) ?? Number(st.attributes.min ?? 6)) + delta);
  }

  private _setLimit(type: string, value: number) {
    if (!this._deviceId) return;
    this._call("dabstracter", "set_limit", { device_id: this._deviceId, type, value }, `lim:${type}:${value}`, this.t("limit_set"));
  }

  private _clearLimit() {
    if (!this._deviceId) return;
    this._call("dabstracter", "set_limit", { device_id: this._deviceId, clear: true }, "lim:clear");
  }

  private async _setPlan() {
    if (!this._deviceId || this._planKwh == null || !this._planTime) return;
    const ok = await this._call("dabstracter", "set_plan",
      { device_id: this._deviceId, type: "kwh", value: this._planKwh, time: this._planTime }, "plan:set", this.t("plan_set"));
    if (ok) { this._planKwh = null; this._planTime = null; }
  }

  private _cancelPlan() {
    if (!this._deviceId) return;
    this._call("dabstracter", "set_plan", { device_id: this._deviceId, cancel: true }, "plan:cancel");
  }

  private _setView(v: "bar" | "diagram") { this._view = v; saveView(v); }

  private _unit(type?: string) { return type === "soc" ? " %" : type === "km" ? " km" : " kWh"; }

  // ------------------------------------------------------------------ render
  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const status = this.s("status");
    if (!status) {
      return html`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;
    }
    const loc = this.hass.locale?.language || "en";
    const unavailable = status.state === "unavailable";
    const st = status.state;
    const cls = st === "charging" || st === "charging_vent" ? "chg"
      : ["cp_pe_short", "rcmu_fault", "diode_short", "over_dlb", "fault"].includes(st) ? "flt"
      : st === "stopped" ? "stp" : ["connected", "connected_b2", "init"].includes(st) ? "con" : "";
    const charging = cls === "chg";
    const stText = unavailable ? this.t("unavailable") : (this.hass.formatEntityState?.(status) ?? st);
    const modeSt = this.s("mode");
    const modeIdx = MODES.findIndex(([k]) => k === modeSt?.state);
    const pw = num(this.s("power"));
    const [pv, pu] = pw == null ? ["—", ""] : fmtW(pw, loc).split(" ");

    // hero sub line: current · session kWh · duration · cost
    const sub: string[] = [];
    const amps = num(this.s("current"));
    if (charging && amps != null) sub.push(`${amps.toLocaleString(loc, { maximumFractionDigits: 1 })} A`);
    const sessSt = this.s("session");
    const sess = num(sessSt);
    if (sess != null && sess > 0) {
      sub.push(fmtKwh(sess, loc, 2));
      const dur = Number(sessSt?.attributes.duration_s);
      if (dur > 0) sub.push(this._dur(dur));
      const cost = sessSt?.attributes.cost;
      if (cost != null && Number.isFinite(Number(cost))) sub.push(`${Math.round(Number(cost)).toLocaleString(loc)} Ft`);
    }
    const extra: string[] = [];
    const lim = this.s("limit"), plan = this.s("plan");
    if (lim?.state === "on") extra.push(`${this.t("limit")}: ${this._limitText(lim.attributes, loc)}`);
    if (plan?.state === "on") extra.push(`${this.t("plan")}: ${this._planText(plan.attributes)}`);

    if (this._config.view !== "full") {
      return this._compact({ loc, unavailable, cls, charging, stText, modeSt, modeIdx, pw, pv, pu, sub, st });
    }

    return html`<ha-card>
      ${this._config.title ? html`<div class="title">${this._config.title}</div>` : nothing}
      <div class="hero">
        <div class="hst"><span class="hdot ${unavailable ? "flt" : cls}"></span><span>${stText}</span>
          ${modeIdx >= 0 ? html`<span class="hmode">${MODES[modeIdx][1]}</span>` : nothing}</div>
        <div class="hpow">${pv}<small>${pu}</small></div>
        <div class="hsub">${sub.join(" · ")}</div>
        ${extra.length ? html`<div class="hsub">${extra.join(" · ")}</div>` : nothing}
        <div class="bigrow">
          <button class="bigbtn go ${charging ? "dim" : ""} ${this._busy === "start" ? "busy" : ""}" ?disabled=${unavailable || !this._ents.start || !!this._busy}
            @click=${() => this._press("start")}>${this.t("start")}</button>
          <button class="bigbtn stop ${charging ? "" : "dim"} ${this._busy === "stop" ? "busy" : ""}" ?disabled=${unavailable || !this._ents.stop || !!this._busy}
            @click=${() => this._press("stop")}>${this.t("stop")}</button>
        </div>
        ${this._ents.cpwake ? html`<div class="hfoot"><button class="lnk" @click=${() => (this._more = !this._more)}>${this.t("more")} ${this._more ? "▴" : "▾"}</button></div>
          ${this._more ? html`<button class="btn wide" ?disabled=${unavailable || !!this._busy} @click=${() => this._press("cpwake")}>${this.t("cpwake")}</button>` : nothing}` : nothing}
      </div>

      ${modeSt ? html`<div class="sec">
        <div class="h2">${this.t("mode")}</div>
        <div class="segm">${MODES.map(([k, label]) => html`<button class="${modeSt.state === k ? "on" : ""} ${this._busy === "mode:" + k ? "busy" : ""}"
          ?disabled=${unavailable || !!this._busy} @click=${() => this._mode(k)}>${label}</button>`)}</div>
        ${modeIdx >= 0 ? html`<p class="desc">${this.t("mode_d" + modeIdx)}</p>` : nothing}
      </div>` : nothing}

      ${this._amps(unavailable, modeIdx === 0)}
      ${this._config.show_limits !== false ? this._limits(unavailable, loc) : nothing}
      ${this._config.show_band !== false ? this._band(loc) : nothing}
      ${this._config.show_stats !== false ? this._stats(loc) : nothing}
      ${this._config.show_flow !== false ? this._flow(loc, pw) : nothing}
      ${this._footer()}
    </ha-card>`;
  }

  private _limitText(a: Record<string, any>, loc: string) {
    let s = `${a.value}${this._unit(a.type)}`;
    if (a.remainWh != null) s += ` · ${fmtKwh(a.remainWh / 1000, loc)} ${this.t("left")}`;
    return s;
  }

  private _planText(a: Record<string, any>) {
    let s = `${a.value}${this._unit(a.type)}`;
    if (a.deadlineHm) s += ` · ${a.deadlineHm}`;
    if (a.etaHm) s += ` · ${this.t("eta")} ${a.etaHm}`;
    return s;
  }

  private _amps(unavailable: boolean, isMan: boolean) {
    const st = this.s("amps");
    if (!st) return nothing;
    const min = Number(st.attributes.min ?? 6), max = Number(st.attributes.max ?? 32);
    const val = this._pendingA ?? num(st);
    return html`<div class="sec">
      <div class="h2">${this.t(isMan ? "cur_man" : "cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${unavailable} @click=${() => this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA != null ? "dirty" : ""}">${val ?? "—"}<small>A</small></div>
        <button class="step" ?disabled=${unavailable} @click=${() => this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${min} max=${max} step="1" .value=${String(val ?? min)} ?disabled=${unavailable}
        aria-label=${this.t(isMan ? "cur_man" : "cur_cap")} @input=${(e: Event) => this._setA(Number((e.target as HTMLInputElement).value))} />
      <div class="arange"><span>${min} A</span><span>${max} A</span></div>
    </div>`;
  }

  private _limits(unavailable: boolean, loc: string) {
    const lim = this.s("limit"), plan = this.s("plan");
    if (!lim && !plan) return nothing;
    const off = unavailable || !!this._busy || !this._deviceId;
    const limOn = lim?.state === "on", planOn = plan?.state === "on";
    return html`
      ${lim ? html`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${limOn ? "act" : ""}">${limOn ? this._limitText(lim.attributes, loc) : this.t("none")}</span></summary>
        <div class="chips">${LIMIT_CHIPS.map(([ty, v]) => {
          const on = limOn && lim.attributes.type === ty && Number(lim.attributes.value) === v;
          return html`<button class="chip ${on ? "on" : ""} ${this._busy === `lim:${ty}:${v}` ? "busy" : ""}" ?disabled=${off}
            @click=${() => this._setLimit(ty, v)}>${v}${this._unit(ty)}</button>`;
        })}</div>
        ${limOn ? html`<button class="btn wide ${this._busy === "lim:clear" ? "busy" : ""}" ?disabled=${off} @click=${this._clearLimit}>${this.t("clear")}</button>` : nothing}
      </details>` : nothing}
      ${plan ? html`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${planOn ? "act" : ""}">${planOn ? this._planText(plan.attributes) : this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${PLAN_KWH.map((v) => html`<button class="chip ${this._planKwh === v ? "on" : ""}" ?disabled=${off}
          @click=${() => (this._planKwh = v)}>${v} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${PLAN_TIMES.map((v) => html`<button class="chip ${this._planTime === v ? "on" : ""}" ?disabled=${off}
          @click=${() => (this._planTime = v)}>${v}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy === "plan:set" ? "busy" : ""}" ?disabled=${off || this._planKwh == null || !this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${planOn ? html`<button class="btn ${this._busy === "plan:cancel" ? "busy" : ""}" ?disabled=${off} @click=${this._cancelPlan}>${this.t("cancel")}</button>` : nothing}
        </div>
      </details>` : nothing}`;
  }

  private _band(loc: string) {
    const used = this.s("band"), limit = num(this.s("band_limit"));
    const u = num(used);
    if (u == null || !limit) return nothing;
    const p = (u / limit) * 100;
    const tier = used?.attributes.tier as string | undefined;
    const price = this.s("price");
    const priceTxt = price && num(price) != null ? `${num(price)!.toLocaleString(loc, { maximumFractionDigits: 2 })} ${price.attributes.unit_of_measurement || ""}` : "";
    return html`<div class="sec band">
      <div class="bh"><span><b>${this.t("band")}</b></span>
        ${tier ? html`<span class="bp ${tier === "high" ? "high" : "low"}">${this.t(tier === "high" ? "high" : "low")}${priceTxt ? " · " + priceTxt : ""}</span>` : nothing}</div>
      <div class="bm"><i style="width:${Math.min(100, p).toFixed(1)}%;background:${bandColor(p)}"></i></div>
      <div class="bs">${u.toLocaleString(loc, { maximumFractionDigits: 0 })} / ${limit.toLocaleString(loc, { maximumFractionDigits: 0 })} kWh · ${p.toLocaleString(loc, { maximumFractionDigits: 0 })} %${p > 100 ? " · " + this.t("over") : ""}</div>
    </div>`;
  }

  private _stats(loc: string) {
    const items = (["today", "month", "total"] as Role[])
      .map((r) => [r, num(this.s(r))] as const).filter(([, v]) => v != null);
    if (!items.length) return nothing;
    return html`<div class="sec stats">${items.map(([r, v]) => html`<div class="st">
      <span>${this.t(r)}</span><b>${v!.toLocaleString(loc, { maximumFractionDigits: r === "total" ? 0 : 1 })}<small> kWh</small></b></div>`)}</div>`;
  }

  // ------------------------------------------------------------------ energy flow
  private _flow(loc: string, evW: number | null) {
    const pv = num(this.s("pv")), grid = num(this.s("grid")), house = num(this.s("house")), bat = num(this.s("battery"));
    if (pv == null && grid == null) return nothing;
    const soc = num(this.s("soc"));
    const socTxt = soc != null ? ` ${Math.round(soc)}%` : "";
    type Part = { w: number; c: string; label: string };
    const src: Part[] = [], dst: Part[] = [];
    if (pv && pv > 0) src.push({ w: pv, c: C.pv, label: this.t("pv") });
    if (grid && grid > 0) src.push({ w: grid, c: C.grid, label: this.t("grid") });
    if (bat && bat > 0) src.push({ w: bat, c: C.bat, label: this.t("battery") + socTxt });
    if (evW && evW > 0) dst.push({ w: evW, c: C.ev, label: this.t("ev") });
    if (house && house > 0) dst.push({ w: house, c: C.house, label: this.t("house") });
    if (bat && bat < 0) dst.push({ w: -bat, c: C.bat, label: this.t("charge") + socTxt });
    if (grid && grid < 0) dst.push({ w: -grid, c: C.grid, label: this.t("export") });
    const sIn = src.reduce((a, b) => a + b.w, 0), sOut = dst.reduce((a, b) => a + b.w, 0);
    const total = Math.max(sIn, sOut, 1);

    // Wide slice (>= 28 %): bracket with name + value; medium (>= 12 %): value inside the bar;
    // narrow: colour only. Every slice is listed in the legend below with the same colour dot.
    const row = (parts: Part[], pos: "top" | "bot") => html`<div class="flbr ${pos}">${parts.map((x) => {
      const style = `width:${(x.w / total) * 100}%;color:${x.c}`;
      if (x.w / total < 0.28) return html`<div class="bk" style=${style}></div>`;
      const lbl = html`<span>${x.label} ${fmtW(x.w, loc)}</span>`;
      return html`<div class="bk" style=${style}>${pos === "top" ? html`${lbl}<i></i>` : html`<i></i>${lbl}`}</div>`;
    })}</div>`;
    const bar = (parts: Part[]) => html`<div class="flbar">${parts.map((x) => {
      const f = x.w / total;
      return html`<i style="width:${f * 100}%;background:${x.c}">${f >= 0.12 && f < 0.28 ? html`<span>${fmtW(x.w, loc)}</span>` : nothing}</i>`;
    })}</div>`;
    const legend = (title: string, parts: Part[], sum: number) => html`<div class="lg"><div class="lgh"><b>${title}</b><b>${fmtW(sum, loc)}</b></div>
      ${parts.map((x) => html`<div class="lgi"><span><i style="background:${x.c}"></i>${x.label}</span><b>${fmtW(x.w, loc)}</b></div>`)}</div>`;

    return html`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>
        <div class="flseg">${(["bar", "diagram"] as const).map((v) => html`<button class="${this._view === v ? "on" : ""}" @click=${() => this._setView(v)}>${this.t(v)}</button>`)}</div></div>
      ${this._view === "diagram"
        ? this._diagram(loc, { pv, grid, house, bat, ev: evW, soc })
        : html`${row(src, "top")}${bar(src)}<div class="gap"></div>${bar(dst)}${row(dst, "bot")}`}
      <div class="lgs">${legend(this.t("sources"), src, sIn)}${legend(this.t("loads"), dst, sOut)}</div>
    </div>`;
  }

  // Same cross layout as the portal and the charger's own web UI: PV on top, grid left, battery below the
  // hub (with a charge gauge), house right (total incl. the car), the car hanging below the house.
  private _diagram(loc: string, v: { pv: number | null; grid: number | null; house: number | null; bat: number | null; ev: number | null; soc: number | null }) {
    const pos = (n: number | null) => (n == null ? 0 : Math.max(0, n)), neg = (n: number | null) => (n == null ? 0 : Math.max(0, -n));
    const pv = pos(v.pv), gIn = pos(v.grid), gOut = neg(v.grid), bDis = pos(v.bat), bChg = neg(v.bat), house = pos(v.house), ev = pos(v.ev);
    const cons = house + ev;
    const self = cons > 20 ? Math.max(0, Math.min(100, Math.round(100 * (1 - gIn / cons)))) : null;
    const evOwn = ev >= 50 ? Math.round((100 * (ev - Math.min(ev, gIn))) / ev) : null;
    const W = (w: number) => fmtW(w, loc);
    // node: glow + box + value, label above (top / sides) or below (bottom row)
    const node = (x: number, y: number, color: string, ic: IconName, label: string, value: string, w: number, below = false) => svg`
      <g class="fn ${w >= 10 ? "act" : ""}" style="--c:${color}">
        <rect class="fg" x=${x - 46} y=${y - 19} width="92" height="38" rx="12"/>
        <rect class="fb" x=${x - 44} y=${y - 17} width="88" height="34" rx="11"/>
        <g class="fi">${svgIcon(ic, x - 38, y - 7)}</g>
        <text x=${x + 8} y=${y + 5} text-anchor="middle" class="fv">${value}</text>
        <text x=${x} y=${below ? y + 34 : y - 26} text-anchor="middle" class="ft">${label}</text></g>`;
    // wire: thicker and faster with more power; rev = the dots run backwards
    const wire = (x1: number, y1: number, x2: number, y2: number, color: string, w: number, rev = false) => {
      const on = w >= 10;
      const style = on ? `stroke-width:${(3.5 + Math.min(4, w / 2000)).toFixed(1)};animation-duration:${Math.max(0.4, 1.6 - w / 6000).toFixed(2)}s` : "";
      return svg`<line class="flb" x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke=${color}/>
        ${on ? svg`<line class="fl ${rev ? "rev" : ""}" style=${style} x1=${x1} y1=${y1} x2=${x2} y2=${y2} stroke=${color}/>` : nothing}`;
    };
    const dash = (n: number | null, s: string) => (n == null ? "–" : s);
    const socPct = v.soc == null ? null : Math.max(0, Math.min(100, v.soc));
    const gridSub = v.grid == null ? "" : gOut >= 10 ? this.t("export") : gIn >= 10 ? this.t("grid_in") : "";
    const batSub = v.bat == null ? "" : bChg >= 10 ? this.t("bat_chg") : bDis >= 10 ? this.t("bat_dis") : "";
    return html`<svg class="flsvg" viewBox="0 0 360 318" role="img" aria-label=${this.t("flow")}>
      ${wire(180, 68, 180, 124, C.pv, pv)}
      ${wire(108, 150, 154, 150, gOut > gIn ? C.exp : C.grid, gIn + gOut, gOut > gIn)}
      ${wire(206, 150, 252, 150, C.house, cons)}
      ${wire(180, 176, 180, 233, C.bat, bChg + bDis, bDis > bChg)}
      ${wire(298, 169, 298, 233, C.ev, ev)}
      <rect x="154" y="124" width="52" height="52" rx="14" class="fhub"/>
      <text x="180" y="149" text-anchor="middle" class="fhi">⇄</text>
      ${self != null ? svg`<text x="180" y="166" text-anchor="middle" class="fhs">${self} %</text>` : nothing}
      ${node(180, 49, C.pv, "sun", `${this.t("pv_long")}`, dash(v.pv, W(pv)), pv)}
      ${node(62, 150, gOut > gIn ? C.exp : C.grid, "grid-power", `${this.t("grid")}`, dash(v.grid, W(Math.max(gIn, gOut))), gIn + gOut)}
      <text x="62" y="186" text-anchor="middle" class="fs2">${gridSub}</text>
      ${node(298, 150, C.house, "home", `${this.t("house_tot")}`, dash(v.house, W(cons)), cons)}
      ${node(180, 252, C.bat, "battery", `${this.t("battery")}`, dash(v.bat, W(Math.max(bChg, bDis))), bChg + bDis, true)}
      <text x="128" y="257" text-anchor="end" class="fs2">${batSub}</text>
      ${socPct != null ? svg`
        <rect x="148" y="296" width="60" height="16" rx="4" fill="none" stroke=${C.bat} stroke-width="1.6"/>
        <rect x="208" y="301" width="3" height="6" rx="1" fill=${C.bat}/>
        <rect x="150" y="298" width=${(56 * socPct / 100).toFixed(1)} height="12" rx="2.5" fill=${C.bat} opacity=".45"/>
        <text x="178" y="308" text-anchor="middle" class="fsoc">${Math.round(socPct)} %</text>` : nothing}
      ${node(298, 252, C.ev, "car", `${this.t("ev")}${evOwn != null ? " · " + this.t("ev_own", { n: evOwn }) : ""}`, W(ev), ev, true)}
    </svg>`;
  }

  // ------------------------------------------------------------------ compact view
  // Everything for daily use in one screen: state + power, the energy rail, one action button with the
  // current next to it, the mode. The rest (slider, limit, target time, band, stats, full flow) opens
  // under "Details"; the browser remembers whether it was open.
  private _compact(c: {
    loc: string; unavailable: boolean; cls: string; charging: boolean; stText: string; modeSt?: HassEntity;
    modeIdx: number; pw: number | null; pv: string; pu: string; sub: string[]; st: string;
  }) {
    const { loc, unavailable, cls, charging, stText, modeSt, modeIdx, pv, pu } = c;
    const sub = c.sub.length ? c.sub : c.st === "ready" && !unavailable ? [this.t("plug_in")] : [];
    const action = charging ? "stop" : "start";
    const ampSt = this.s("amps");
    const ampVal = this._pendingA ?? num(ampSt);
    const offline = this._link && !this._link.ok;
    return html`<ha-card class="cmp ${cls}">
      ${this._config!.title ? html`<div class="title">${this._config!.title}</div>` : nothing}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${unavailable ? "flt" : cls}"></span><span class="cst">${stText}</span>
          ${modeIdx >= 0 ? html`<span class="hmode">${MODES[modeIdx][1]}</span>` : nothing}
        </div>
        <div class="cpw ${sub.length ? "two" : ""}">${pv}<small>${pu}</small></div>
        ${sub.length ? html`<div class="csub">${sub.map((x) => html`<span>${x}</span>`)}</div>` : nothing}
      </div>
      ${this._rail(loc, c.pw, charging)}
      <div class="cact">
        <button class="cbtn ${action} ${this._busy === action ? "busy" : ""}" ?disabled=${unavailable || !this._ents[action] || !!this._busy}
          @click=${() => this._press(action)}>${this.t(action)}</button>
        ${ampSt ? html`<div class="camp ${this._pendingA != null ? "dirty" : ""}">
          <button ?disabled=${unavailable} @click=${() => this._step(-1)} aria-label="−1 A">−</button>
          <div class="cav"><b>${ampVal ?? "—"}<small>A</small></b><span>${this.t(modeIdx === 0 ? "manual" : "cap")}</span></div>
          <button ?disabled=${unavailable} @click=${() => this._step(1)} aria-label="+1 A">+</button>
        </div>` : nothing}
      </div>
      ${modeSt ? html`<div class="segm cseg">${MODES.map(([k, label]) => html`<button class="${modeSt.state === k ? "on" : ""} ${this._busy === "mode:" + k ? "busy" : ""}"
        ?disabled=${unavailable || !!this._busy} @click=${() => this._mode(k)}>${label}</button>`)}</div>` : nothing}
      <button class="cmore" aria-expanded=${this._open ? "true" : "false"} @click=${() => { this._open = !this._open; saveOpen(this._open); }}>
        ${this.t(this._open ? "less" : "details")}<span class="chev ${this._open ? "up" : ""}"></span></button>
      ${this._open ? html`<div class="cdet">
        ${ampSt ? this._slider(unavailable, modeIdx === 0) : nothing}
        ${this._config!.show_limits !== false ? this._limits(unavailable, loc) : nothing}
        ${this._config!.show_band !== false ? this._band(loc) : nothing}
        ${this._config!.show_stats !== false ? this._stats(loc) : nothing}
        ${this._config!.show_flow !== false ? this._flow(loc, c.pw) : nothing}
        ${this._ents.cpwake ? html`<div class="sec"><button class="btn wide" ?disabled=${unavailable || !!this._busy}
          @click=${() => this._press("cpwake")}>${this.t("cpwake")}</button></div>` : nothing}
        ${this._footer()}
      </div>` : offline ? this._footer() : nothing}
    </ha-card>`;
  }

  /** Thin bar of where the power comes from, plus the most important figures. */
  private _rail(loc: string, evW: number | null, charging: boolean) {
    const pv = num(this.s("pv")), grid = num(this.s("grid")), bat = num(this.s("battery"));
    const parts: { w: number; c: string; label: string }[] = [];
    if (pv && pv > 0) parts.push({ w: pv, c: C.pv, label: this.t("pv") });
    if (grid && grid > 0) parts.push({ w: grid, c: C.grid, label: this.t("grid") });
    if (bat && bat > 0) parts.push({ w: bat, c: C.bat, label: this.t("battery") });
    const known = pv != null || grid != null;
    const total = parts.reduce((a, b) => a + b.w, 0);
    const main = [...parts].sort((a, b) => b.w - a.w)[0];
    const exp = grid != null && grid < -20 ? -grid : 0;
    const pills: TemplateResult[] = [];
    const used = num(this.s("band")), limit = num(this.s("band_limit"));
    if (this._config!.show_band !== false && used != null && limit) {
      const p = (used / limit) * 100;
      pills.push(html`<span class="pill" style="--pc:${bandColor(p)}">${this.t("band_short")} ${Math.round(p)} %</span>`);
    }
    const lim = this.s("limit"), plan = this.s("plan");
    if (lim?.state === "on") pills.push(html`<span class="pill" style="--pc:${C.ev}">${this.t("limit_short")} ${lim.attributes.value}${this._unit(lim.attributes.type)}</span>`);
    if (plan?.state === "on" && plan.attributes.deadlineHm) pills.push(html`<span class="pill" style="--pc:${C.ev}">${this.t("plan_short")} ${plan.attributes.deadlineHm}</span>`);
    if (!known && !pills.length) return nothing;
    return html`<div class="rail">
      ${known ? html`<div class="rbar ${charging && (evW ?? 0) > 0 ? "live" : ""}">${parts.map((x) => html`<i style="flex:${x.w / Math.max(total, 1)};background:${x.c}"></i>`)}</div>` : nothing}
      <div class="rtx">
        <span class="rsrc">${!known ? "" : main
          ? html`${parts.map((x) => html`<span><i style="background:${x.c}"></i>${x.label} ${fmtW(x.w, loc)}</span>`)}`
          : this.t("nothing_flows")}${exp ? html`<span><i style="background:${C.exp}"></i>${this.t("export")} ${fmtW(exp, loc)}</span>` : nothing}</span>
        ${pills.length ? html`<span class="pills">${pills}</span>` : nothing}
      </div>
    </div>`;
  }

  private _slider(unavailable: boolean, isMan: boolean) {
    const st = this.s("amps");
    if (!st) return nothing;
    const min = Number(st.attributes.min ?? 6), max = Number(st.attributes.max ?? 32);
    const val = this._pendingA ?? num(st);
    return html`<div class="sec">
      <div class="h2">${this.t(isMan ? "cur_man" : "cur_cap")}</div>
      <input class="range" type="range" min=${min} max=${max} step="1" .value=${String(val ?? min)} ?disabled=${unavailable}
        aria-label=${this.t(isMan ? "cur_man" : "cur_cap")} @input=${(e: Event) => this._setA(Number((e.target as HTMLInputElement).value))} />
      <div class="arange"><span>${min} A</span><span>${max} A</span></div>
    </div>`;
  }

  private _footer() {
    void this._tick;  // re-render every 5 s
    if (!this._link || this._link.last == null) return nothing;
    const ago = this._ago(this._link.last);
    return this._link.ok
      ? html`<div class="foot">${this.t("updated", { t: ago })}</div>`
      : html`<div class="foot err">${this.t("offline", { t: ago })}</div>`;
  }

  static styles = [unsafeCSS(ICON_CSS), css`
    :host { --dab-green: #10b981; --dab-red: #f87171; --dab-amber: #f59e0b; --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { padding: 16px; }
    .title { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 1.05rem; font-weight: 700; flex-wrap: wrap; }
    .hdot { width: 12px; height: 12px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .hdot.chg { background: var(--dab-green); animation: hpulse 1.6s infinite; }
    .hdot.con { background: var(--dab-accent); }
    .hdot.stp { background: var(--dab-amber); }
    .hdot.flt { background: var(--error-color, #ef4444); }
    @keyframes hpulse { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,.6); } 70% { box-shadow: 0 0 0 10px rgba(16,185,129,0); } 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0); } }
    .hmode { font-size: .75rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.5rem; font-weight: 800; line-height: 1.1; margin-top: 6px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.1rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .hsub { color: var(--secondary-text-color); font-size: .875rem; margin-top: 2px; min-height: 1.2em; font-variant-numeric: tabular-nums; }
    .bigrow { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
    .bigbtn { position: relative; min-height: 60px; border-radius: 14px; border: 0; font: inherit; font-size: 1.25rem; font-weight: 800; letter-spacing: .06em; cursor: pointer; background: var(--dab-green); color: #04150f; touch-action: manipulation; }
    .bigbtn.stop { background: var(--dab-red); color: #1a0505; }
    .bigbtn.dim { background: transparent; color: var(--primary-text-color); }
    .bigbtn.go.dim { box-shadow: inset 0 0 0 2px rgba(16,185,129,.55); }
    .bigbtn.stop.dim { box-shadow: inset 0 0 0 2px rgba(248,113,113,.55); }
    button:disabled, input:disabled { opacity: .45; cursor: not-allowed; }
    .busy { color: transparent !important; position: relative; }
    .busy::after { content: ""; position: absolute; left: 50%; top: 50%; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; border: 3px solid rgba(128,128,128,.35); border-top-color: var(--primary-text-color); animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hfoot { display: flex; justify-content: flex-end; margin-top: 6px; }
    .lnk { background: none; border: 0; color: var(--dab-accent); font: inherit; font-size: .875rem; padding: 6px 0; cursor: pointer; }
    .btn { position: relative; min-height: 44px; padding: 0 16px; border-radius: 12px; border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); font: inherit; font-weight: 600; cursor: pointer; }
    .btn.wide { width: 100%; }
    .btn.prim { background: var(--dab-accent); border-color: transparent; color: var(--text-primary-color, #05131f); }
    .sec { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    .h2 { font-weight: 700; margin-bottom: 8px; }
    .segm { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; border: 1px solid var(--divider-color); }
    .segm button { position: relative; min-height: 46px; border: 0; border-radius: 9px; background: none; color: var(--primary-text-color); font: inherit; font-weight: 700; font-size: .9rem; cursor: pointer; }
    .segm button.on { background: var(--dab-accent); color: var(--text-primary-color, #05131f); }
    .desc { color: var(--secondary-text-color); font-size: .85rem; margin: 6px 0 0; }
    .amp { display: grid; grid-template-columns: 64px 1fr 64px; align-items: center; gap: 10px; }
    .step { height: 56px; border-radius: 14px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.08); color: var(--primary-text-color); font-size: 1.8rem; font-weight: 600; cursor: pointer; touch-action: manipulation; }
    .aval { text-align: center; font-size: 2.2rem; font-weight: 800; font-variant-numeric: tabular-nums; }
    .aval small { font-size: 1rem; color: var(--secondary-text-color); margin-left: 4px; }
    .aval.dirty { color: var(--dab-accent); }
    .range { width: 100%; margin: 12px 0 0; height: 32px; accent-color: var(--dab-accent); }
    .arange { display: flex; justify-content: space-between; color: var(--secondary-text-color); font-size: .8rem; }
    details.fold > summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 12px; font-weight: 700; min-height: 32px; }
    details.fold > summary::-webkit-details-marker { display: none; }
    details.fold > summary::after { content: "▾"; color: var(--secondary-text-color); transition: transform .15s; }
    details.fold[open] > summary::after { transform: rotate(180deg); }
    details.fold[open] > summary { margin-bottom: 8px; }
    .fs { margin-left: auto; font-weight: 500; font-size: .85rem; color: var(--secondary-text-color); text-align: right; }
    .fs.act { color: var(--dab-green); }
    .lbl { font-size: .8rem; color: var(--secondary-text-color); margin-top: 4px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
    .chip { position: relative; min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.06); color: var(--primary-text-color); font: inherit; font-size: .875rem; font-weight: 600; cursor: pointer; }
    .chip.on { background: var(--dab-accent); border-color: transparent; color: var(--text-primary-color, #05131f); }
    .row2 { display: flex; gap: 8px; }
    .row2 .btn { flex: 1; }
    .band .bh { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; font-size: .875rem; }
    .band .bp { font-size: .78rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
    .band .bp.low { background: rgba(16,185,129,.15); color: var(--dab-green); border: 1px solid rgba(16,185,129,.4); }
    .band .bp.high { background: rgba(245,158,11,.15); color: var(--dab-amber); border: 1px solid rgba(245,158,11,.45); }
    .band .bm { height: 12px; border-radius: 999px; background: rgba(128,128,128,.15); overflow: hidden; margin-top: 8px; }
    .band .bm i { display: block; height: 100%; border-radius: 999px; transition: width .4s, background .4s; }
    .band .bs { font-size: .85rem; color: var(--secondary-text-color); margin-top: 6px; font-variant-numeric: tabular-nums; }
    .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .st { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border-radius: 12px; background: rgba(128,128,128,.08); min-width: 0; }
    .st span { font-size: .78rem; color: var(--secondary-text-color); }
    .st b { font-size: 1.1rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .st small { font-size: .75rem; font-weight: 600; color: var(--secondary-text-color); }
    .flh { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .flh .h2 { margin: 0; }
    .flseg { display: inline-flex; gap: 3px; padding: 3px; border-radius: 10px; border: 1px solid var(--divider-color); }
    .flseg button { border: 0; background: none; color: var(--primary-text-color); font: inherit; font-size: .8rem; font-weight: 700; padding: 5px 12px; border-radius: 7px; cursor: pointer; min-height: 32px; }
    .flseg button.on { background: var(--dab-accent); color: var(--text-primary-color, #05131f); }
    .flbar { display: flex; height: 22px; border-radius: 8px; overflow: hidden; background: rgba(128,128,128,.12); }
    .flbar i { display: flex; align-items: center; justify-content: center; height: 100%; min-width: 4px; overflow: hidden; font-style: normal; transition: width .5s; }
    .flbar i + i { border-left: 2px solid var(--card-background-color, var(--ha-card-background, #1c1c1c)); }
    .flbar i span { font-size: .72rem; font-weight: 800; color: #05131f; white-space: nowrap; padding: 0 3px; font-variant-numeric: tabular-nums; }
    .gap { height: 4px; }
    .flbr { display: flex; min-height: 24px; }
    .flbr.top { align-items: flex-end; }
    .flbr .bk { display: flex; flex-direction: column; min-width: 4px; transition: width .5s; }
    .flbr .bk i { display: block; height: 6px; border: 2px solid; margin: 0 2px; }
    .flbr.top .bk i { border-bottom: 0; border-radius: 6px 6px 0 0; }
    .flbr.bot .bk i { border-top: 0; border-radius: 0 0 6px 6px; }
    .flbr .bk span { font-size: .78rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center; padding: 2px 0; font-variant-numeric: tabular-nums; }
    .flsvg { width: 100%; max-width: 420px; display: block; margin: 0 auto; overflow: visible; }
    .flsvg .fv { fill: var(--primary-text-color); font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; }
    .flsvg .ft { fill: var(--secondary-text-color); font-size: 11.5px; font-weight: 700; }
    .flsvg .fb { fill: rgba(128,128,128,.06); stroke: var(--c); stroke-width: 2; opacity: .45; transition: all .4s; }
    .flsvg .fg { fill: none; stroke: var(--c); stroke-width: 6; opacity: 0; filter: blur(4px); transition: opacity .4s; }
    .flsvg .fn.act .fg { opacity: .35; }
    .flsvg .fs2 { fill: var(--secondary-text-color); font-size: 11px; }
    .flsvg .fhs { fill: var(--primary-text-color); font-size: 10.5px; font-weight: 800; }
    .flsvg .fsoc { fill: var(--primary-text-color); font-size: 10.5px; font-weight: 800; }
    .flsvg .fn.act .fb { opacity: 1; fill: color-mix(in srgb, var(--c) 16%, transparent); }
    .flsvg .fn.act .ft { fill: var(--c); }
    .flsvg .fi { color: var(--secondary-text-color); }
    .flsvg .fn.act .fi { color: var(--c); }
    .flsvg .fhub { fill: rgba(128,128,128,.1); stroke: var(--divider-color); stroke-width: 2; }
    .flsvg .fhi { fill: var(--secondary-text-color); font-size: 18px; }
    .flsvg .flb { stroke-width: 2; opacity: .18; }
    .flsvg .fl { stroke-width: 4; stroke-linecap: round; stroke-dasharray: 0 13; animation: flmove 1.2s linear infinite; }
    .flsvg .fl.rev { animation-direction: reverse; }
    @keyframes flmove { to { stroke-dashoffset: -13; } }
    .lgs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; margin-top: 10px; font-size: .82rem; }
    .lgh { display: flex; justify-content: space-between; border-bottom: 1px solid var(--divider-color); padding-bottom: 3px; }
    .lgi { display: flex; justify-content: space-between; gap: 6px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); font-variant-numeric: tabular-nums; }
    .lgi span { display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .lgi i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .foot { margin-top: 14px; text-align: center; font-size: .78rem; color: var(--secondary-text-color); }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (prefers-reduced-motion: reduce) { .hdot.chg, .flsvg .fl { animation: none; } .flsvg .fl { stroke-dasharray: none; opacity: .7; } }
    /* compact view */
    ha-card.cmp { padding: 14px 16px 6px; }
    .ch { display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px; }
    .cs { display: flex; align-items: center; gap: 8px; min-width: 0; font-weight: 700; font-size: 1rem; }
    .cst { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .cpw.two { grid-row: span 2; }
    .cpw { font-size: 2.15rem; font-weight: 800; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; text-align: right; }
    .cpw small { font-size: .95rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 3px; letter-spacing: 0; }
    .csub { display: flex; flex-wrap: wrap; gap: 2px 12px; margin: 3px 0 0 20px; color: var(--secondary-text-color); font-size: .82rem; font-variant-numeric: tabular-nums; }
    .rail { margin-top: 12px; }
    .rbar { position: relative; display: flex; gap: 2px; height: 6px; border-radius: 3px; overflow: hidden; background: rgba(128,128,128,.16); }
    .rbar i { display: block; min-width: 3px; transition: flex .6s; }
    .rbar.live::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 0, rgba(255,255,255,.55) 50%, transparent 100%); width: 40%; animation: rsheen 2.4s ease-in-out infinite; }
    @keyframes rsheen { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
    .rtx { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 6px; font-size: .8rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .rsrc { display: flex; flex-wrap: wrap; gap: 2px 12px; min-width: 0; }
    .rsrc span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
    .rsrc i { width: 7px; height: 7px; border-radius: 50%; }
    .pills { display: flex; gap: 6px; flex: none; }
    .pill { padding: 2px 8px; border-radius: 999px; font-weight: 700; font-size: .75rem; white-space: nowrap; color: var(--pc); background: color-mix(in srgb, var(--pc) 14%, transparent); }
    .cact { display: grid; grid-template-columns: 1fr auto; gap: 10px; margin-top: 14px; }
    .cbtn { position: relative; height: 52px; border: 0; border-radius: 14px; font: inherit; font-size: 1.1rem; font-weight: 800; letter-spacing: .08em; cursor: pointer; touch-action: manipulation; transition: background .25s, transform .1s; }
    .cbtn:active:not(:disabled) { transform: scale(.98); }
    .cbtn.start { background: var(--dab-green); color: #04150f; }
    .cbtn.stop { background: var(--dab-red); color: #1a0505; }
    .camp { display: grid; grid-template-columns: 40px auto 40px; align-items: center; height: 52px; border-radius: 14px; border: 1px solid var(--divider-color); overflow: hidden; }
    .camp button { height: 100%; border: 0; background: none; color: var(--primary-text-color); font-size: 1.4rem; cursor: pointer; touch-action: manipulation; }
    .camp button:active:not(:disabled) { background: rgba(128,128,128,.14); }
    .cav { display: flex; flex-direction: column; align-items: center; min-width: 44px; line-height: 1.05; }
    .cav b { font-size: 1.25rem; font-weight: 800; font-variant-numeric: tabular-nums; }
    .cav b small { font-size: .75rem; color: var(--secondary-text-color); margin-left: 1px; }
    .cav span { font-size: .68rem; color: var(--secondary-text-color); }
    .camp.dirty b { color: var(--dab-accent); }
    .cseg { margin-top: 10px; padding: 3px; gap: 3px; }
    .cseg button { min-height: 38px; font-size: .85rem; }
    .cmore { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; margin-top: 6px; padding: 8px 0; border: 0; background: none; color: var(--secondary-text-color); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
    .chev { width: 7px; height: 7px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); transition: transform .2s; }
    .chev.up { transform: translateY(2px) rotate(-135deg); }
    .cdet .sec:first-child { margin-top: 4px; }
    .cdet { padding-bottom: 8px; }
    button:focus-visible, input:focus-visible { outline: 2px solid var(--dab-accent); outline-offset: 2px; }
    @media (prefers-reduced-motion: reduce) { .rbar.live::after { animation: none; display: none; } }
    @media (max-width: 420px) { .hpow { font-size: 2.3rem; } ha-card { padding: 14px; } .st b { font-size: 1rem; } }
  `];
}

// ---------------------------------------------------------------------- editor
class DabstracterChargerCardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  hass?: Hass;
  _config?: CardConfig;

  setConfig(config: CardConfig) { this._config = config; }

  private t(k: string) { const l = lang(this.hass); return I18N[l][k] ?? I18N.en[k] ?? k; }

  private get _schema() {
    return [
      { name: "device_id", selector: { device: { integration: "dabstracter" } } },
      { name: "title", selector: { text: {} } },
      { name: "view", selector: { select: { mode: "list", options: [
        { value: "compact", label: this.t("compact") }, { value: "full", label: this.t("full") }] } } },
      { type: "grid", name: "", schema: [
        { name: "show_limits", selector: { boolean: {} } },
        { name: "show_band", selector: { boolean: {} } },
        { name: "show_stats", selector: { boolean: {} } },
        { name: "show_flow", selector: { boolean: {} } },
      ] },
      { name: "flow_view", selector: { select: { mode: "dropdown", options: [
        { value: "bar", label: this.t("bar") }, { value: "diagram", label: this.t("diagram") }] } } },
      { type: "expandable", name: "entities", title: this.t("entities"),
        schema: (Object.keys(ROLES) as Role[]).map((r) => ({ name: r, selector: { entity: { domain: ROLES[r][0] } } })) },
    ];
  }

  private _label = (s: { name: string }) => {
    const own = ["device_id", "title", "view", "show_band", "show_flow", "show_stats", "show_limits", "flow_view"];
    if (own.includes(s.name)) return this.t(s.name === "device_id" ? "device" : s.name);
    return `${s.name} (${ROLES[s.name as Role]?.join(".") ?? ""})`;
  };

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const data = { view: "compact", show_band: true, show_flow: true, show_stats: true, show_limits: true, flow_view: "bar", ...this._config };
    return html`<ha-form .hass=${this.hass} .data=${data} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`;
  }

  private _changed(ev: CustomEvent) {
    const config = { ...ev.detail.value } as CardConfig;
    if (config.entities) {
      const ents = Object.fromEntries(Object.entries(config.entities).filter(([, v]) => !!v));
      if (Object.keys(ents).length) config.entities = ents; else delete config.entities;
    }
    if (!config.title) delete config.title;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("dabstracter-charger-card")) customElements.define("dabstracter-charger-card", DabstracterChargerCard);
if (!customElements.get("dabstracter-charger-card-editor")) customElements.define("dabstracter-charger-card-editor", DabstracterChargerCardEditor);

(window as any).customCards = (window as any).customCards || [];
if (!(window as any).customCards.some((c: any) => c.type === "dabstracter-charger-card")) {
  (window as any).customCards.push({
    type: "dabstracter-charger-card",
    name: "DABSTRACTER charger",
    description: "START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",
    preview: true,
    documentationURL: "https://github.com/dabstracter/dabstracter-evse-ha",
  });
}
console.info(`%c DABSTRACTER-CHARGER-CARD %c ${VERSION} `, "background:#10b981;color:#04150f;font-weight:700", "");
