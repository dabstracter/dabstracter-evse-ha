// DABSTRACTER P1 meter card for Home Assistant (Lit). Read only, phone first. The grid power (import /
// export) is always on top; every other part — energy flow scene, solar · house · battery, today, this month, electricity
// price, phases, lifetime totals — can be shown, moved under the "Details" fold or hidden in the editor.
// Icons: the line icon set of the DABSTRACTER portal. Entities are found by device + translation_key.
import { LitElement, html, css, unsafeCSS, nothing, type PropertyValues, type TemplateResult } from "lit";
import { icon, ICON_CSS } from "./icons";
import { CarMotion, flowScene, isDark, FLOW_SCENE_CSS, type FlowPower } from "./flow_scene";
import { flowBars, flowSwitch, FLOW_BAR_CSS, type FlowView } from "./flow_bar";
import { bandBar, BAND_CSS } from "./band_bar";
import { C } from "./colors";
import { homeCar, meterDay } from "./home_day";

type HassEntity = { entity_id: string; state: string; attributes: Record<string, any> };
type EntReg = { entity_id: string; device_id?: string; platform?: string; translation_key?: string };
type Hass = {
  states: Record<string, HassEntity>;
  entities?: Record<string, EntReg>;
  locale?: { language: string };
  language?: string;
  connection?: { sendMessagePromise: (msg: Record<string, any>) => Promise<any> };
};

type Place = "show" | "details" | "hide";
const SECTIONS = ["flow", "sources", "today", "month", "price", "phases", "totals"] as const;
type Section = (typeof SECTIONS)[number];
const DEFAULTS: Record<Section, Place> = {
  flow: "show", sources: "hide", today: "show", month: "show", price: "details", phases: "details", totals: "hide",
};

interface P1Config extends Partial<Record<Section, Place>> {
  type: string;
  device_id?: string;
  title?: string;
  show_cost?: boolean;
  show_car?: boolean;
  flow_view?: FlowView;
}

const OPEN_KEY = "dabstracter-p1-details-open";

const I18N: Record<string, Record<string, string>> = {
  en: {
    import: "From grid", export: "To grid", idle: "Balanced", pv: "Solar", house: "House", battery: "Battery",
    chg: "charging", dis: "discharging", phases: "Phases", total_in: "Imported total", total_out: "Exported total",
    tariff: "Tariff {n}", stale: "No meter data", unavailable: "P1 meter unavailable",
    missing: "Pick the DABSTRACTER P1 meter in the card editor.", device: "P1 meter", title: "Title",
    today: "Today", month: "This month", in: "Import", out: "Export", cost: "Cost", price: "Electricity price",
    low: "low price", high: "high price", band: "Discount band", details: "Details", less: "Less",
    flow: "Energy flow", sources: "Solar · house · battery", totals: "Lifetime totals", show_cost: "Show cost", show_car: "Show the car (charger)", flow_view: "Energy flow view", bar: "Bar", diagram: "Diagram",
    show: "Show", hide: "Hide", fold: "Under Details", partial: "since the start of Home Assistant",
    updated: "Updated {t} ago", offline: "No connection to the meter · last data {t} ago", now: "just now",
    s: "{n} s", m: "{n} min", h: "{h} h {m} min",
  },
  hu: {
    import: "Vételezés", export: "Betáplálás", idle: "Egyensúlyban", pv: "Napelem", house: "Ház", battery: "Akku",
    chg: "töltés", dis: "kisütés", phases: "Fázisok", total_in: "Vételezett összesen", total_out: "Betáplált összesen",
    tariff: "{n}. tarifa", stale: "Nincs mérő-adat", unavailable: "A P1 mérő nem elérhető",
    missing: "Válaszd ki a DABSTRACTER P1 mérőt a kártya-szerkesztőben.", device: "P1 mérő", title: "Cím",
    today: "Ma", month: "E hónap", in: "Vétel", out: "Betáp.", cost: "Költség", price: "Áramár",
    low: "kedvezményes ár", high: "magas ár", band: "Kedvezményes sáv", details: "Részletek", less: "Kevesebb",
    flow: "Energiafolyam", sources: "Napelem · ház · akku", totals: "Összesítők (mérőállás)", show_cost: "Költség mutatása", show_car: "Autó mutatása (töltő)", flow_view: "Energiafolyam nézet", bar: "Sáv", diagram: "Diagram",
    show: "Látszik", hide: "Rejtve", fold: "Részletek alatt", partial: "a Home Assistant indulása óta",
    updated: "Frissítve {t}", offline: "Nincs kapcsolat a mérővel · utolsó adat {t}", now: "most",
    s: "{n} mp-e", m: "{n} perce", h: "{h} ó {m} perce",
  },
};

function lang(hass?: Hass): string {
  const l = hass?.locale?.language || hass?.language || "en";
  return l.startsWith("hu") ? "hu" : "en";
}

function findEntity(hass: Hass, deviceId: string, domain: string, key: string, suffix?: string): string | undefined {
  return Object.values(hass.entities || {}).find((e) => e.device_id === deviceId && e.platform === "dabstracter"
    && e.translation_key === key && e.entity_id.startsWith(domain + ".") && (!suffix || e.entity_id.endsWith(suffix)))?.entity_id;
}

/** The first dabstracter device that is a P1 meter (it has the meter_ok binary sensor). */
function firstP1(hass: Hass): string | undefined {
  return Object.values(hass.entities || {}).find((e) => e.platform === "dabstracter" && e.translation_key === "meter_ok" && e.device_id)?.device_id;
}

const num = (s?: HassEntity): number | null => {
  if (!s || s.state === "" || s.state === "unknown" || s.state === "unavailable") return null;
  const v = Number(s.state);
  return Number.isFinite(v) ? v : null;
};

function fmtW(w: number, loc: string): string {
  if (Math.abs(w) >= 1000) return `${(w / 1000).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} kW`;
  return `${Math.round(w)} W`;
}

function fmtKwh(v: number, loc: string): string {
  return v.toLocaleString(loc, { maximumFractionDigits: v >= 100 ? 0 : 1 });
}

function readOpen(): boolean { try { return localStorage.getItem(OPEN_KEY) === "1"; } catch { return false; } }
function saveOpen(v: boolean) { try { localStorage.setItem(OPEN_KEY, v ? "1" : "0"); } catch { /* private mode */ } }

const VIEW_KEY = "dabstracter-p1-flow-view";
function readView(): FlowView | null {
  try { const v = localStorage.getItem(VIEW_KEY); return v === "bar" || v === "diagram" ? v : null; } catch { return null; }
}
function saveView(v: FlowView) { try { localStorage.setItem(VIEW_KEY, v); } catch { /* private mode */ } }

type Ents = Record<string, string | undefined>;

class DabstracterP1Card extends LitElement {
  static properties = {
    hass: { attribute: false }, _config: { state: true }, _link: { state: true }, _tick: { state: true }, _open: { state: true }, _view: { state: true },
  };

  hass?: Hass;
  _config?: P1Config;
  _link: { ok: boolean; last: number | null } | null = null;
  _tick = 0;
  _open = false;
  _view: FlowView = "diagram";
  private _e: Ents = {};
  private _ph: { p?: string; a?: string; v?: string }[] = [];
  private _deviceId?: string;
  private _linkAt = 0;
  private _clock = 0;

  static getConfigElement() { return document.createElement("dabstracter-p1-card-editor"); }
  static getStubConfig(hass: Hass): Partial<P1Config> { return { device_id: firstP1(hass) }; }

  setConfig(config: P1Config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { show_cost: true, ...config };
    this._open = readOpen();
    this._view = readView() ?? config.flow_view ?? "diagram";
  }

  private place(s: Section): Place { return this._config?.[s] ?? DEFAULTS[s]; }

  getCardSize() { return this._open ? 7 : 4; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }

  connectedCallback() {
    super.connectedCallback();
    this._clock = window.setInterval(() => { this._tick++; this._fetchLink(); }, 5000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._clock);
  }

  protected willUpdate(changed: PropertyValues) {
    if ((changed.has("hass") || changed.has("_config")) && this.hass && this._config) {
      const dev = this._config.device_id || firstP1(this.hass);
      this._deviceId = dev;
      if (!dev) { this._e = {}; this._ph = []; return; }
      const f = (domain: string, key: string, suffix?: string) => findEntity(this.hass!, dev, domain, key, suffix);
      this._e = Object.fromEntries([
        "grid_power", "pv_power", "house_power", "battery_power", "battery_soc", "tariff", "energy_import", "energy_export",
        "import_today", "import_month", "export_today", "export_month", "cost_today", "cost_month", "price",
      ].map((k) => [k, f("sensor", k)]));
      this._e.ok = f("binary_sensor", "meter_ok");
      this._ph = [1, 2, 3].map((n) => ({
        p: f("sensor", "power_phase", `_l${n}`), a: f("sensor", "current_phase", `_l${n}`), v: f("sensor", "voltage_phase", `_l${n}`),
      }));
      if (!this._linkAt) this._fetchLink();
    }
  }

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
    let s = I18N[lang(this.hass)][k] ?? I18N.en[k] ?? k;
    for (const [a, b] of Object.entries(p)) s = s.replace(`{${a}}`, String(b));
    return s;
  }

  private st(id?: string): HassEntity | undefined { return id ? this.hass?.states[id] : undefined; }
  private n(key: string): number | null { return num(this.st(this._e[key])); }

  private _ago(ms: number): string {
    const sec = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (sec < 3) return this.t("now");
    if (sec < 60) return this.t("s", { n: sec });
    if (sec < 3600) return this.t("m", { n: Math.floor(sec / 60) });
    return this.t("h", { h: Math.floor(sec / 3600), m: Math.floor((sec % 3600) / 60) });
  }

  // ------------------------------------------------------------------ render
  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const gridSt = this.st(this._e.grid_power);
    if (!gridSt) return html`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;
    const loc = this.hass.locale?.language || "en";
    const unavailable = gridSt.state === "unavailable";
    const okSt = this.st(this._e.ok);
    const fresh = okSt ? okSt.state === "on" : !unavailable;
    const grid = this.n("grid_power");
    const dir = grid == null ? "" : grid > 20 ? "imp" : grid < -20 ? "exp" : "idle";
    const [val, unit] = grid == null ? ["—", ""] : fmtW(Math.abs(grid), loc).split(" ");
    const stText = unavailable ? this.t("unavailable") : !fresh ? this.t("stale")
      : dir === "imp" ? this.t("import") : dir === "exp" ? this.t("export") : this.t("idle");
    const tariff = this.n("tariff");

    const parts: Record<Section, () => TemplateResult | typeof nothing> = {
      flow: () => this._flow(loc, unavailable || !fresh),
      sources: () => this._sources(loc),
      today: () => this._period("today", loc),
      month: () => this._period("month", loc),
      price: () => this._price(loc),
      phases: () => this._phases(loc),
      totals: () => this._totals(loc),
    };
    const shown = SECTIONS.filter((s) => this.place(s) === "show").map((s) => parts[s]()).filter((x) => x !== nothing);
    const folded = SECTIONS.filter((s) => this.place(s) === "details").map((s) => parts[s]()).filter((x) => x !== nothing);

    return html`<ha-card class="${dir}">
      ${this._config.title ? html`<div class="title">${this._config.title}</div>` : nothing}
      <div class="hero">
        <div class="hst">
          <span class="dot ${unavailable || !fresh ? "flt" : dir}"></span><span>${stText}</span>
          ${tariff != null ? html`<span class="chip">${this.t("tariff", { n: tariff })}</span>` : nothing}
        </div>
        <div class="hpow"><span class="arrow">${dir === "imp" ? "↓" : dir === "exp" ? "↑" : ""}</span>${val}<small>${unit}</small></div>
        ${this._gauge(grid)}
      </div>
      ${shown}
      ${folded.length ? html`
        <button class="more" aria-expanded=${this._open ? "true" : "false"}
          @click=${() => { this._open = !this._open; saveOpen(this._open); }}>
          ${this.t(this._open ? "less" : "details")}${icon("chevron", this._open ? "chev up" : "chev")}</button>
        ${this._open ? html`<div class="fold">${folded}</div>` : nothing}` : nothing}
      ${this._footer()}
    </ha-card>`;
  }

  /** Centre-zero bar: import to the left (blue), export to the right (light blue). */
  private _gauge(grid: number | null) {
    if (grid == null) return nothing;
    const phases = this._ph.filter((p) => p.p || p.a || p.v).length || 1;
    const full = phases * 230 * 16;
    const f = Math.min(1, Math.abs(grid) / full) * 50;
    return html`<div class="gauge" aria-hidden="true">
      <i style="left:${grid > 0 ? 50 - f : 50}%;width:${f}%;background:${grid > 0 ? C.grid : C.exp}"></i><b></b></div>`;
  }

  private _car = new CarMotion();

  /** The portal's energy flow, as bar or diagram; drawn only with solar, battery or house data. */
  private _flow(loc: string, stale: boolean) {
    const has = (k: string) => !!this._e[k];
    if (!has("pv_power") && !has("house_power") && !has("battery_power") && !has("battery_soc")) return nothing;
    // a present entity with no value yet still draws its node (0), a missing one leaves it out
    const node = (k: string) => (has(k) ? this.n(k) ?? 0 : null);
    // the home's charger: the meter's house figures include the car
    const car = this._config!.show_car !== false ? homeCar(this.hass!) : null;
    const house = this.n("house_power"), day = meterDay(this.hass!, this._deviceId!);
    const P: FlowPower = { grid: this.n("grid_power"), pv: node("pv_power"), bat: node("battery_power"), soc: this.n("battery_soc"),
      ev: car ? car.w : null, house: house != null ? Math.max(0, house - (car?.w ?? 0)) : null, plug: car?.plug };
    const D = { ...day, ev: car?.day, houseNoEv: car?.day != null && day.house != null ? Math.max(0, day.house - car.day) : null };
    const l = lang(this.hass);
    return html`<div class="sec flow">
      <div class="flh"><span class="ph2">${icon("flow")}<span>${this.t("flow")}</span></span>
        ${flowSwitch(this._view, l, (v) => { this._view = v; saveView(v); })}</div>
      ${this._view === "diagram" ? flowScene(P, D, l, loc, { stale, dark: isDark(this.hass), motion: this._car }) : flowBars(P, l, loc, this.n("price"), stale)}</div>`;
  }

  private _sources(loc: string) {
    const has = (k: string) => !!this._e[k];
    if (!has("pv_power") && !has("house_power") && !has("battery_power") && !has("battery_soc")) return nothing;
    const pv = this.n("pv_power"), house = this.n("house_power"), bat = this.n("battery_power"), soc = this.n("battery_soc");
    const tiles: TemplateResult[] = [];
    if (has("pv_power")) tiles.push(this._tile("sun", this.t("pv"), pv == null ? "—" : fmtW(pv, loc), C.pv, (pv ?? 0) > 10));
    if (has("house_power")) tiles.push(this._tile("home", this.t("house"), house == null ? "—" : fmtW(house, loc), C.house, (house ?? 0) > 10));
    if (has("battery_power") || has("battery_soc")) {
      const sub = bat == null || Math.abs(bat) < 10 ? "" : bat < 0 ? this.t("chg") : this.t("dis");
      tiles.push(this._tile("battery", soc != null ? `${Math.round(soc)} %` : this.t("battery"),
        bat == null ? "—" : fmtW(Math.abs(bat), loc), C.bat, Math.abs(bat ?? 0) > 10, sub, soc));
    }
    return html`<div class="tiles">${tiles}</div>`;
  }

  private _tile(ic: "sun" | "home" | "battery", label: string, value: string, color: string, on: boolean, sub = "", soc: number | null = null) {
    return html`<div class="tile ${on ? "on" : ""}" style="--c:${color}">
      <div class="tl">${icon(ic)}<span>${label}</span></div>
      <div class="tv">${value}</div>
      ${sub ? html`<div class="ts">${sub}</div>` : nothing}
      ${soc != null ? html`<div class="soc"><i style="width:${Math.max(0, Math.min(100, soc))}%"></i></div>` : nothing}
    </div>`;
  }

  /** Today / this month: import, export and (if the meter tracks it) cost, in one row of three. */
  private _period(p: "today" | "month", loc: string) {
    const imp = this.n(`import_${p}`), exp = this.n(`export_${p}`), cost = this.n(`cost_${p}`);
    if (!this._e[`import_${p}`] && !this._e[`export_${p}`]) return nothing;
    const partial = !!this.st(this._e[`export_${p}`])?.attributes.partial;
    const showCost = this._config!.show_cost !== false && !!this._e[`cost_${p}`];
    return html`<div class="per">
      <div class="ph2">${icon(p === "today" ? "clock" : "calendar")}<span>${this.t(p)}</span></div>
      <div class="pcells ${showCost ? "c3" : "c2"}">
        <div class="pc"><span><i style="background:${C.grid}"></i>${this.t("in")}</span><b>${imp == null ? "—" : fmtKwh(imp, loc)}<small> kWh</small></b></div>
        <div class="pc" title=${partial ? this.t("partial") : ""}><span><i style="background:${C.exp}"></i>${this.t("out")}${partial ? "*" : ""}</span>
          <b>${exp == null ? "—" : fmtKwh(exp, loc)}<small> kWh</small></b></div>
        ${showCost ? html`<div class="pc"><span>${icon("receipt")}${this.t("cost")}</span>
          <b>${cost == null ? "—" : Math.round(cost).toLocaleString(loc)}<small> Ft</small></b></div>` : nothing}
      </div>
      ${partial ? html`<div class="note">* ${this.t("out")} ${this.t("partial")}</div>` : nothing}
    </div>`;
  }

  private _price(loc: string) {
    const st = this.st(this._e.price);
    const price = num(st);
    if (!st || price == null) return nothing;
    const a = st.attributes;
    const used = Number(a.usedWh), limit = Number(a.limitWh);
    return html`<div class="sec">
      <div class="prow">
        <span class="ph2">${icon("tag")}<span>${this.t("price")}</span></span>
        <b>${price.toLocaleString(loc, { maximumFractionDigits: 1 })}<small> Ft/kWh</small></b>
        ${a.tier ? html`<span class="tier ${a.tier === "high" ? "high" : "low"}">${this.t(a.tier === "high" ? "high" : "low")}</span>` : nothing}
      </div>
      ${limit > 0 && Number.isFinite(used) ? html`<div class="pband">${bandBar({ usedKwh: used / 1000, limitKwh: limit / 1000, monthly: a.monthly,
        partial: a.partial, tier: a.tier }, lang(this.hass), loc)}</div>` : nothing}
    </div>`;
  }

  private _phases(loc: string) {
    const rows = this._ph.map((p, i) => ({ i, w: num(this.st(p.p)), a: num(this.st(p.a)), v: num(this.st(p.v)), has: !!(p.p || p.a || p.v) }))
      .filter((r) => r.has);
    if (!rows.length) return nothing;
    // Many meters send current and voltage per phase but no power: then the bar shows the current
    // (unsigned, neutral colour) and the line below the apparent power U·I.
    const byPower = rows.some((r) => r.w != null);
    const maxW = Math.max(230 * 16, ...rows.map((r) => Math.abs(r.w ?? 0)));
    const maxA = Math.max(16, ...rows.map((r) => r.a ?? 0));
    const amps = (a: number) => `${a.toLocaleString(loc, { maximumFractionDigits: 1 })} A`;
    return html`<div class="sec">
      <div class="ph2">${icon("activity")}<span>${this.t("phases")}</span></div>
      ${rows.map((r) => {
        const volts = r.v != null ? `${Math.round(r.v)} V` : "";
        if (byPower) {
          const w = r.w ?? 0;
          return html`<div class="phr">
            <span class="phn">L${r.i + 1}</span>
            <div class="phb"><i style="width:${(Math.abs(w) / maxW) * 100}%;background:${w < 0 ? C.exp : C.grid}"></i></div>
            <span class="phw">${r.w == null ? "—" : `${w < 0 ? "↑ " : ""}${fmtW(Math.abs(w), loc)}`}</span>
            <span class="phm">${[r.a != null ? amps(r.a) : "", volts].filter(Boolean).join(" · ")}</span>
          </div>`;
        }
        const va = r.a != null && r.v != null ? `≈ ${fmtW(r.a * r.v, loc).replace("W", "VA")}` : "";
        return html`<div class="phr">
          <span class="phn">L${r.i + 1}</span>
          <div class="phb na"><i style="width:${((r.a ?? 0) / maxA) * 100}%"></i></div>
          <span class="phw">${r.a == null ? "—" : amps(r.a)}</span>
          <span class="phm">${[volts, va].filter(Boolean).join(" · ")}</span>
        </div>`;
      })}
    </div>`;
  }

  private _totals(loc: string) {
    const imp = this.n("energy_import"), exp = this.n("energy_export");
    if (imp == null && exp == null) return nothing;
    const kwh = (v: number | null) => (v == null ? "—" : v.toLocaleString(loc, { maximumFractionDigits: 0 }));
    return html`<div class="sec tot">
      <div class="pc"><span><i style="background:${C.grid}"></i>${this.t("total_in")}</span><b>${kwh(imp)}<small> kWh</small></b></div>
      <div class="pc"><span><i style="background:${C.exp}"></i>${this.t("total_out")}</span><b>${kwh(exp)}<small> kWh</small></b></div>
    </div>`;
  }

  private _footer() {
    void this._tick;
    if (!this._link || this._link.last == null) return nothing;
    const ago = this._ago(this._link.last);
    return this._link.ok
      ? (this._open ? html`<div class="foot">${this.t("updated", { t: ago })}</div>` : nothing)
      : html`<div class="foot err">${icon("wifi-off")} ${this.t("offline", { t: ago })}</div>`;
  }

  static styles = [unsafeCSS(ICON_CSS), unsafeCSS(FLOW_SCENE_CSS), unsafeCSS(FLOW_BAR_CSS), unsafeCSS(BAND_CSS), css`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 14px 16px 10px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 96px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${unsafeCSS(C.grid)}; }
    ha-card.exp { --glow: ${unsafeCSS(C.exp)}; }
    .title { font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: .95rem; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .dot.imp { background: ${unsafeCSS(C.grid)}; }
    .dot.exp { background: ${unsafeCSS(C.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.4rem; font-weight: 800; line-height: 1.1; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.05rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.5rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${unsafeCSS(C.grid)}; }
    ha-card.exp .arrow { color: ${unsafeCSS(C.exp)}; }
    .gauge { position: relative; height: 6px; margin: 10px 2px 0; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .gauge i { position: absolute; top: 0; bottom: 0; border-radius: 999px; transition: left .6s, width .6s; }
    .gauge b { position: absolute; left: 50%; top: -2px; bottom: -2px; width: 2px; margin-left: -1px; background: var(--primary-text-color); opacity: .35; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
    .tile { padding: 9px 10px; border-radius: 14px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.05); min-width: 0; }
    .tile.on { border-color: color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 9%, transparent); }
    .tile.on .tl .ico { color: var(--c); }
    .tl { display: flex; gap: 5px; align-items: center; font-size: .75rem; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; }
    .tl span { overflow: hidden; text-overflow: ellipsis; }
    .tv { font-size: 1.1rem; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .ts { font-size: .7rem; color: var(--c); font-weight: 600; }
    .soc { height: 4px; border-radius: 999px; background: rgba(128,128,128,.2); margin-top: 6px; overflow: hidden; }
    .soc i { display: block; height: 100%; background: var(--c); border-radius: 999px; }
    .per, .sec { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--divider-color); }
    .ph2 { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: .85rem; color: var(--secondary-text-color); }
    .ph2 .ico { color: var(--dab-accent); }
    .pcells { display: grid; gap: 8px; margin-top: 6px; }
    .pcells.c3 { grid-template-columns: 1fr 1fr 1fr; }
    .pcells.c2 { grid-template-columns: 1fr 1fr; }
    .pc { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .pc span { display: flex; align-items: center; gap: 5px; font-size: .74rem; color: var(--secondary-text-color); white-space: nowrap; }
    .pc span i { width: 7px; height: 7px; border-radius: 50%; flex: none; }
    .pc span .ico { width: 1em; height: 1em; }
    .pc b { font-size: 1.05rem; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pc b small { font-size: .72rem; color: var(--secondary-text-color); font-weight: 600; }
    .note { font-size: .68rem; color: var(--secondary-text-color); margin-top: 4px; }
    .prow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .prow > b { margin-left: auto; font-size: 1.05rem; font-variant-numeric: tabular-nums; }
    .prow > b small { font-size: .72rem; color: var(--secondary-text-color); font-weight: 600; }
    .tier { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
    .tier.low { background: rgba(16,185,129,.15); color: #10b981; }
    .tier.high { background: rgba(249,115,22,.15); color: ${unsafeCSS(C.over)}; }
    .phr { display: grid; grid-template-columns: 24px 1fr auto; grid-template-rows: auto auto; column-gap: 10px; align-items: center; margin-top: 8px; }
    .phn { font-weight: 700; font-size: .8rem; color: var(--secondary-text-color); grid-row: span 2; }
    .phb { height: 7px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .phb i { display: block; height: 100%; border-radius: 999px; transition: width .6s; }
    .phb.na i { background: var(--dab-accent); opacity: .7; }
    .phw { text-align: right; font-weight: 700; font-size: .88rem; font-variant-numeric: tabular-nums; white-space: nowrap; min-width: 56px; }
    .phm { grid-column: 2 / 4; font-size: .7rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .tot { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .more { display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; min-height: 44px; margin-top: 6px;
      border: 0; background: none; color: var(--secondary-text-color); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; touch-action: manipulation; }
    .more .chev { transform: rotate(90deg); transition: transform .2s; }
    .more .chev.up { transform: rotate(-90deg); }
    .more:focus-visible { outline: 2px solid var(--dab-accent); outline-offset: 2px; border-radius: 8px; }
    .fold > :first-child { margin-top: 0; }
    .flh { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .pband { margin-top: 8px; }
    .foot { margin-top: 8px; font-size: .72rem; color: var(--secondary-text-color); text-align: center; }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (max-width: 380px) { .hpow { font-size: 2.1rem; } .pc b { font-size: .98rem; } .tv { font-size: 1rem; } ha-card { padding: 12px 12px 8px; } }
    @media (prefers-reduced-motion: reduce) { .dot.exp { animation: none; } }
  `];
}

class DabstracterP1CardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  hass?: Hass;
  _config?: P1Config;

  setConfig(config: P1Config) { this._config = config; }

  private t(k: string) { const l = lang(this.hass); return I18N[l][k] ?? I18N.en[k] ?? k; }

  private get _schema() {
    const place = (name: Section) => ({ name, selector: { select: { mode: "dropdown", options: [
      { value: "show", label: this.t("show") }, { value: "details", label: this.t("fold") }, { value: "hide", label: this.t("hide") }] } } });
    return [
      { name: "device_id", selector: { device: { integration: "dabstracter" } } },
      { name: "title", selector: { text: {} } },
      ...SECTIONS.map(place),
      { name: "show_cost", selector: { boolean: {} } },
      { name: "show_car", selector: { boolean: {} } },
      { name: "flow_view", selector: { select: { mode: "dropdown", options: [
        { value: "diagram", label: this.t("diagram") }, { value: "bar", label: this.t("bar") }] } } },
    ];
  }

  private _label = (s: { name: string }) => this.t(s.name === "device_id" ? "device" : s.name);

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const data = { ...DEFAULTS, show_cost: true, show_car: true, flow_view: "diagram", ...this._config };
    return html`<ha-form .hass=${this.hass} .data=${data} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`;
  }

  private _changed(ev: CustomEvent) {
    const config = { ...ev.detail.value } as P1Config;
    if (!config.title) delete config.title;
    // keep the YAML short: drop values equal to the default
    for (const s of SECTIONS) if (config[s] === DEFAULTS[s]) delete config[s];
    if (config.show_cost !== false) delete config.show_cost;
    if (config.show_car !== false) delete config.show_car;
    if (config.flow_view !== "bar") delete config.flow_view;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("dabstracter-p1-card")) customElements.define("dabstracter-p1-card", DabstracterP1Card);
if (!customElements.get("dabstracter-p1-card-editor")) customElements.define("dabstracter-p1-card-editor", DabstracterP1CardEditor);

(window as any).customCards = (window as any).customCards || [];
if (!(window as any).customCards.some((c: any) => c.type === "dabstracter-p1-card")) {
  (window as any).customCards.push({
    type: "dabstracter-p1-card",
    name: "DABSTRACTER P1 meter",
    description: "Grid import / export now, energy flow, today and this month, cost, solar, battery and phases from the DABSTRACTER P1 meter",
    preview: true,
    documentationURL: "https://github.com/dabstracter/dabstracter-evse-ha",
  });
}
