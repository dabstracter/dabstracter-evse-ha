// DABSTRACTER P1 meter card for Home Assistant (Lit). Read only, in the style of the charger card:
// grid power hero (import / export), solar · house · battery tiles, the three phases with power,
// current and voltage, import / export totals and a "last update" footer. Entities are found by
// device + translation_key of the dabstracter integration.
import { LitElement, html, css, unsafeCSS, nothing, type PropertyValues, type TemplateResult } from "lit";

type HassEntity = { entity_id: string; state: string; attributes: Record<string, any> };
type EntReg = { entity_id: string; device_id?: string; platform?: string; translation_key?: string };
type Hass = {
  states: Record<string, HassEntity>;
  entities?: Record<string, EntReg>;
  locale?: { language: string };
  language?: string;
  connection?: { sendMessagePromise: (msg: Record<string, any>) => Promise<any> };
};

interface P1Config {
  type: string;
  device_id?: string;
  title?: string;
  show_phases?: boolean;
  show_totals?: boolean;
}

const C = { pv: "#facc15", grid: "#3b82f6", house: "#2dd4bf", bat: "#22c55e", exp: "#38bdf8" };

const I18N: Record<string, Record<string, string>> = {
  en: {
    import: "From grid", export: "To grid", idle: "Balanced", pv: "Solar", house: "House", battery: "Battery",
    chg: "charging", dis: "discharging", phases: "Phases", total_in: "Imported", total_out: "Exported",
    tariff: "Tariff {n}", ok: "Meter OK", stale: "No meter data", unavailable: "P1 meter unavailable",
    missing: "Pick the DABSTRACTER P1 meter in the card editor.", device: "P1 meter", title: "Title",
    show_phases: "Show phases", show_totals: "Show import / export totals",
    updated: "Updated {t} ago", offline: "No connection to the meter · last data {t} ago", now: "just now",
    s: "{n} s", m: "{n} min", h: "{h} h {m} min",
  },
  hu: {
    import: "Vételezés", export: "Betáplálás", idle: "Egyensúlyban", pv: "Napelem", house: "Ház", battery: "Akku",
    chg: "töltés", dis: "kisütés", phases: "Fázisok", total_in: "Vételezett", total_out: "Betáplált",
    tariff: "{n}. tarifa", ok: "Mérő rendben", stale: "Nincs mérő-adat", unavailable: "A P1 mérő nem elérhető",
    missing: "Válaszd ki a DABSTRACTER P1 mérőt a kártya-szerkesztőben.", device: "P1 mérő", title: "Cím",
    show_phases: "Fázisok mutatása", show_totals: "Vételezett / betáplált összesen mutatása",
    updated: "Frissítve {t}", offline: "Nincs kapcsolat a mérővel · utolsó adat {t}", now: "most",
    s: "{n} mp-e", m: "{n} perce", h: "{h} ó {m} perce",
  },
};

function lang(hass?: Hass): string {
  const l = hass?.locale?.language || hass?.language || "en";
  return l.startsWith("hu") ? "hu" : "en";
}

/** Entity of the device by translation_key (and unique id suffix for the phase sensors). */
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

type Ents = {
  grid?: string; pv?: string; house?: string; battery?: string; soc?: string; ok?: string; tariff?: string;
  imp?: string; exp?: string; ph: { p?: string; a?: string; v?: string }[];
};

class DabstracterP1Card extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true }, _link: { state: true }, _tick: { state: true } };

  hass?: Hass;
  _config?: P1Config;
  _link: { ok: boolean; last: number | null } | null = null;
  _tick = 0;
  private _ents: Ents = { ph: [] };
  private _deviceId?: string;
  private _linkAt = 0;
  private _clock = 0;

  static getConfigElement() { return document.createElement("dabstracter-p1-card-editor"); }
  static getStubConfig(hass: Hass): Partial<P1Config> { return { device_id: firstP1(hass) }; }

  setConfig(config: P1Config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { show_phases: true, show_totals: true, ...config };
  }

  getCardSize() { return 5; }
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
      if (!dev) { this._ents = { ph: [] }; return; }
      const f = (domain: string, key: string, suffix?: string) => findEntity(this.hass!, dev, domain, key, suffix);
      this._ents = {
        grid: f("sensor", "grid_power"), pv: f("sensor", "pv_power"), house: f("sensor", "house_power"),
        battery: f("sensor", "battery_power"), soc: f("sensor", "battery_soc"), ok: f("binary_sensor", "meter_ok"),
        tariff: f("sensor", "tariff"), imp: f("sensor", "energy_import"), exp: f("sensor", "energy_export"),
        ph: [1, 2, 3].map((n) => ({
          p: f("sensor", "power_phase", `_l${n}`), a: f("sensor", "current_phase", `_l${n}`), v: f("sensor", "voltage_phase", `_l${n}`),
        })),
      };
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
  private n(id?: string): number | null { return num(this.st(id)); }

  private _ago(ms: number): string {
    const sec = Math.max(0, Math.round((Date.now() - ms) / 1000));
    if (sec < 3) return this.t("now");
    if (sec < 60) return this.t("s", { n: sec });
    if (sec < 3600) return this.t("m", { n: Math.floor(sec / 60) });
    return this.t("h", { h: Math.floor(sec / 3600), m: Math.floor((sec % 3600) / 60) });
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const gridSt = this.st(this._ents.grid);
    if (!gridSt) return html`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;
    const loc = this.hass.locale?.language || "en";
    const unavailable = gridSt.state === "unavailable";
    const okSt = this.st(this._ents.ok);
    const fresh = okSt ? okSt.state === "on" : !unavailable;
    const grid = this.n(this._ents.grid);
    const dir = grid == null ? "" : grid > 20 ? "imp" : grid < -20 ? "exp" : "idle";
    const [val, unit] = grid == null ? ["—", ""] : fmtW(Math.abs(grid), loc).split(" ");
    const stText = unavailable ? this.t("unavailable") : !fresh ? this.t("stale")
      : dir === "imp" ? this.t("import") : dir === "exp" ? this.t("export") : this.t("idle");
    const tariff = this.n(this._ents.tariff);
    const offline = this._link && !this._link.ok;
    return html`<ha-card class="${dir}">
      ${this._config.title ? html`<div class="title">${this._config.title}</div>` : nothing}
      <div class="hero">
        <div class="hst"><span class="dot ${unavailable || !fresh ? "flt" : dir}"></span><span>${stText}</span>
          ${tariff != null ? html`<span class="chip">${this.t("tariff", { n: tariff })}</span>` : nothing}</div>
        <div class="hpow"><span class="arrow">${dir === "imp" ? "↓" : dir === "exp" ? "↑" : ""}</span>${val}<small>${unit}</small></div>
        ${this._gauge(grid)}
      </div>
      ${this._tiles(loc)}
      ${this._config.show_phases !== false ? this._phases(loc) : nothing}
      ${this._config.show_totals !== false ? this._totals(loc) : nothing}
      ${this._footer(!!offline)}
    </ha-card>`;
  }

  /** Centre-zero bar: import fills to the left in blue, export to the right in light blue. */
  private _gauge(grid: number | null) {
    if (grid == null) return nothing;
    const phases = this._ents.ph.filter((p) => p.p).length || 1;
    const full = phases * 230 * 25;  // a typical 25 A connection per phase as full scale
    const f = Math.min(1, Math.abs(grid) / full) * 50;
    const left = grid > 0 ? 50 - f : 50;
    return html`<div class="gauge" aria-hidden="true">
      <i style="left:${left}%;width:${f}%;background:${grid > 0 ? C.grid : C.exp}"></i><b></b></div>
      <div class="glbl"><span>${this.t("import")}</span><span>${this.t("export")}</span></div>`;
  }

  private _tiles(loc: string) {
    const pv = this.n(this._ents.pv), house = this.n(this._ents.house), bat = this.n(this._ents.battery), soc = this.n(this._ents.soc);
    const tiles: TemplateResult[] = [];
    if (this._ents.pv) tiles.push(this._tile("☀️", this.t("pv"), pv == null ? "—" : fmtW(pv, loc), C.pv, (pv ?? 0) > 10));
    if (this._ents.house) tiles.push(this._tile("🏠", this.t("house"), house == null ? "—" : fmtW(house, loc), C.house, (house ?? 0) > 10));
    if (this._ents.battery || this._ents.soc) {
      const sub = bat == null || Math.abs(bat) < 10 ? "" : bat < 0 ? this.t("chg") : this.t("dis");
      const v = bat == null ? "—" : fmtW(Math.abs(bat), loc);
      tiles.push(this._tile("🔋", `${this.t("battery")}${soc != null ? ` ${Math.round(soc)} %` : ""}`, v, C.bat, Math.abs(bat ?? 0) > 10, sub, soc));
    }
    if (!tiles.length) return nothing;
    return html`<div class="tiles">${tiles}</div>`;
  }

  private _tile(icon: string, label: string, value: string, color: string, on: boolean, sub = "", soc: number | null = null) {
    return html`<div class="tile ${on ? "on" : ""}" style="--c:${color}">
      <div class="tl"><span>${icon}</span>${label}</div>
      <div class="tv">${value}</div>
      ${sub ? html`<div class="ts">${sub}</div>` : nothing}
      ${soc != null ? html`<div class="soc"><i style="width:${Math.max(0, Math.min(100, soc))}%"></i></div>` : nothing}
    </div>`;
  }

  private _phases(loc: string) {
    const rows = this._ents.ph.map((p, i) => ({ i, w: this.n(p.p), a: this.n(p.a), v: this.n(p.v), has: !!(p.p || p.a || p.v) }))
      .filter((r) => r.has);
    if (!rows.length) return nothing;
    const max = Math.max(230 * 16, ...rows.map((r) => Math.abs(r.w ?? 0)));
    return html`<div class="sec">
      <div class="h2">${this.t("phases")}</div>
      ${rows.map((r) => {
        const w = r.w ?? 0, f = (Math.abs(w) / max) * 100;
        const meta = [r.a != null ? `${r.a.toLocaleString(loc, { maximumFractionDigits: 1 })} A` : "", r.v != null ? `${Math.round(r.v)} V` : ""].filter(Boolean).join(" · ");
        return html`<div class="ph">
          <span class="phn">L${r.i + 1}</span>
          <div class="phb"><i style="width:${f}%;background:${w < 0 ? C.exp : C.grid}"></i></div>
          <span class="phw">${r.w == null ? "—" : `${w < 0 ? "↑ " : ""}${fmtW(Math.abs(w), loc)}`}</span>
          <span class="phm">${meta}</span>
        </div>`;
      })}
    </div>`;
  }

  private _totals(loc: string) {
    const imp = this.n(this._ents.imp), exp = this.n(this._ents.exp);
    if (imp == null && exp == null) return nothing;
    const kwh = (v: number | null) => (v == null ? "—" : v.toLocaleString(loc, { maximumFractionDigits: 0 }));
    return html`<div class="sec stats">
      <div class="stt"><span><i style="background:${C.grid}"></i>${this.t("total_in")}</span><b>${kwh(imp)}<small> kWh</small></b></div>
      <div class="stt"><span><i style="background:${C.exp}"></i>${this.t("total_out")}</span><b>${kwh(exp)}<small> kWh</small></b></div>
    </div>`;
  }

  private _footer(offline: boolean) {
    void this._tick;
    if (!this._link || this._link.last == null) return nothing;
    const ago = this._ago(this._link.last);
    return offline
      ? html`<div class="foot err">${this.t("offline", { t: ago })}</div>`
      : html`<div class="foot">${this.t("updated", { t: ago })}</div>`;
  }

  static styles = css`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 16px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 110px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${unsafeCSS(C.grid)}; }
    ha-card.exp { --glow: ${unsafeCSS(C.exp)}; }
    .title { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); }
    .dot.imp { background: ${unsafeCSS(C.grid)}; }
    .dot.exp { background: ${unsafeCSS(C.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.6rem; font-weight: 800; line-height: 1.1; margin-top: 4px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.1rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.6rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${unsafeCSS(C.grid)}; }
    ha-card.exp .arrow { color: ${unsafeCSS(C.exp)}; }
    .gauge { position: relative; height: 8px; margin: 12px 4px 0; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .gauge i { position: absolute; top: 0; bottom: 0; border-radius: 999px; transition: left .6s, width .6s; }
    .gauge b { position: absolute; left: 50%; top: -2px; bottom: -2px; width: 2px; margin-left: -1px; background: var(--primary-text-color); opacity: .35; }
    .glbl { display: flex; justify-content: space-between; margin: 3px 4px 0; font-size: .7rem; color: var(--secondary-text-color); }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
    .tile { padding: 10px; border-radius: 14px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.05); min-width: 0; }
    .tile.on { border-color: color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 9%, transparent); }
    .tl { display: flex; gap: 5px; align-items: center; font-size: .75rem; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tv { font-size: 1.15rem; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .ts { font-size: .7rem; color: var(--c); font-weight: 600; }
    .soc { height: 4px; border-radius: 999px; background: rgba(128,128,128,.2); margin-top: 6px; overflow: hidden; }
    .soc i { display: block; height: 100%; background: var(--c); border-radius: 999px; }
    .sec { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    .h2 { font-weight: 700; margin-bottom: 8px; }
    .ph { display: grid; grid-template-columns: 24px 1fr 66px; grid-template-rows: auto auto; column-gap: 10px; align-items: center; margin-bottom: 8px; }
    .phn { font-weight: 700; font-size: .85rem; color: var(--secondary-text-color); grid-row: span 2; }
    .phb { height: 8px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .phb i { display: block; height: 100%; border-radius: 999px; transition: width .6s; }
    .phw { text-align: right; font-weight: 700; font-size: .9rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .phm { grid-column: 2 / 4; font-size: .72rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .stt { display: flex; flex-direction: column; gap: 2px; }
    .stt span { display: flex; align-items: center; gap: 6px; font-size: .78rem; color: var(--secondary-text-color); }
    .stt span i { width: 7px; height: 7px; border-radius: 50%; }
    .stt b { font-size: 1.1rem; font-variant-numeric: tabular-nums; }
    .stt b small { font-size: .75rem; color: var(--secondary-text-color); font-weight: 600; }
    .foot { margin-top: 12px; font-size: .75rem; color: var(--secondary-text-color); text-align: center; }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (prefers-reduced-motion: reduce) { .dot.exp { animation: none; } }
  `;
}

class DabstracterP1CardEditor extends LitElement {
  static properties = { hass: { attribute: false }, _config: { state: true } };
  hass?: Hass;
  _config?: P1Config;

  setConfig(config: P1Config) { this._config = config; }

  private t(k: string) { const l = lang(this.hass); return I18N[l][k] ?? I18N.en[k] ?? k; }

  private _schema = [
    { name: "device_id", selector: { device: { integration: "dabstracter", entity: { domain: "binary_sensor", device_class: "connectivity" } } } },
    { name: "title", selector: { text: {} } },
    { type: "grid", name: "", schema: [
      { name: "show_phases", selector: { boolean: {} } },
      { name: "show_totals", selector: { boolean: {} } },
    ] },
  ];

  private _label = (s: { name: string }) => this.t(s.name === "device_id" ? "device" : s.name);

  protected render() {
    if (!this.hass || !this._config) return nothing;
    const data = { show_phases: true, show_totals: true, ...this._config };
    return html`<ha-form .hass=${this.hass} .data=${data} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`;
  }

  private _changed(ev: CustomEvent) {
    const config = { ...ev.detail.value } as P1Config;
    if (!config.title) delete config.title;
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
    description: "Grid import / export, phases, solar, house and battery from the DABSTRACTER P1 meter",
    preview: true,
    documentationURL: "https://github.com/dabstracter/dabstracter-evse-ha",
  });
}
