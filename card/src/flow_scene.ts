// The shared DABSTRACTER energy flow scene, the same drawing as on the portal's device pages
// (dabstracter-portal src/flow_scene.ts + p1_flow.ts): sun, pylon, house, battery and (with a charger) the
// car; light beads running along the flows (size and speed follow the power), a moon and stars after sunset;
// today's kWh at every node when known; "self-sufficiency now" below. Only the nodes the device has are drawn,
// and the scene is cropped to them.
import { html, svg, nothing } from "lit";
import type { Plug } from "./home_day";

/** Live power, W. grid > 0 import; bat > 0 discharge; ev null = no charger; house without the car (null: computed). */
export interface FlowPower { grid: number | null; pv: number | null; bat: number | null; soc: number | null; ev: number | null; house?: number | null; plug?: Plug | null }
/** Today's energy, Wh (each optional). */
export interface FlowToday { pv?: number | null; gridIn?: number | null; gridOut?: number | null; house?: number | null; houseNoEv?: number | null; ev?: number | null; batIn?: number | null; batOut?: number | null }

const T: Record<string, Record<string, string>> = {
  en: { pv: "Solar", grid: "Grid", bat: "Battery", ev: "Car", house: "House", imp: "Importing", exp: "Exporting",
    chg: "charging", dis: "discharging", own: "{n} % own", today: "today", pin: "plugged in", pout: "not plugged in", pinl: "last: plugged in", poutl: "last: unplugged", gday: "{a} in · {b} out", self: "Self-sufficiency now: {n}%" },
  hu: { pv: "Napelem", grid: "Hálózat", bat: "Akkumulátor", ev: "Autó", house: "Ház", imp: "Vételezés", exp: "Betáplálás",
    chg: "töltődik", dis: "merül", own: "{n} % saját", today: "ma", pin: "bedugva", pout: "nincs bedugva", pinl: "legutóbb bedugva", poutl: "legutóbb kihúzva", gday: "{a} be · {b} ki", self: "Önellátás most: {n}%" },
};

/** Solar to the house first, then the battery, rest to the grid; the battery covers what solar does not. */
function split(grid: number | null, pv: number | null, bat: number | null) {
  const g = Number(grid) || 0, s = Math.max(0, Number(pv) || 0), b = Number(bat) || 0;
  const chg = Math.max(0, -b), dis = Math.max(0, b);
  const house = Math.max(0, g + s + b);
  const pvHouse = Math.min(s, house);
  const pvBat = Math.min(s - pvHouse, chg);
  const pvGrid = Math.max(0, s - pvHouse - pvBat);
  const batHouse = Math.min(dis, house - pvHouse);
  const batGrid = Math.max(0, dis - batHouse);
  const gridHouse = Math.max(0, house - pvHouse - batHouse);
  const gridBat = Math.max(0, chg - pvBat);
  return { pvHouse, pvBat, pvGrid, batHouse, batGrid, gridHouse, gridBat };
}

// The car faces right, so its wheels turn clockwise. Own drawing (a fastback saloon), no maker's mark.
const CAR_BODY = "M4,25 Q1.5,18 5,13.5 L12,12.5 C24,5 36,2 48,2 C60,2 67,7 74,12 C84,13 93,15 96,19 Q98,23 96,26 L88,26 A9,9 0 0 0 70,26 L29,26 A9,9 0 0 0 11,26 L4,25 Z";
const wheel = (x: number) => svg`<circle class="ty" cx=${x} cy="26" r="7"/><g class="rim" style="transform-origin:${x}px 26px">${[0, 72, 144, 216, 288].map((a) => svg`<path d="M${x},26 q2.6,-1.6 1.6,-4.9" transform="rotate(${a} ${x} 26)"/>`)}</g>`;
const CAR = svg`<g transform="translate(244 217.5) scale(.74)"><path class="ghost" d=${CAR_BODY}/><g class="drv"><line class="road" x1="-4" y1="35.5" x2="104" y2="35.5"/><path class="body" d=${CAR_BODY}/><path class="wave" d=${CAR_BODY}/><path class="gls" d="M21,11.6 C29,7 38,5 47,5 C56,5 62,8.3 67,12 Z"/><path class="plr" d="M46,5 V12"/><path class="crs" d="M30,16.5 H70"/><path class="lmp" d="M90,17 L95,19.4"/>${wheel(20)}${wheel(79)}</g></g>`;
const STARS = svg`<g class="stars">${[[24, 20], [70, 44], [104, 10], [214, 14], [250, 40], [296, 18], [226, 58]].map((c, i) => svg`<circle style="animation-delay:${(i * 0.35).toFixed(2)}s" cx=${c[0]} cy=${c[1]} r="1.4"/>`)}</g>`;

/** The car drives in or away only when its state really changed on this card, not when the card is first drawn. */
export class CarMotion {
  private _was: boolean | null = null;
  private _at = 0;
  step(here: boolean | null): string {
    if (here != null) {
      if (this._was != null && here !== this._was) this._at = Date.now();
      this._was = here;
    }
    return here != null && Date.now() - this._at < 1600 ? (here ? " arr" : " dep") : "";
  }
}

/** Height of the sun in degrees, within about a degree (dabstracter-portal src/flow_scene.ts fsSunAlt). */
export function sunAlt(ms: number, lat: number, lng: number): number {
  const R = Math.PI / 180, d = ms / 86400000 - 10957.5, g = (357.529 + 0.98560028 * d) * R, q = 280.459 + 0.98564736 * d;
  const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, e = 23.439 * R;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
  const h = (280.46062 + 360.98564737 * d + lng) * R - ra, f = lat * R;
  return Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(h)) / R;
}

/** Is the sun down: Home Assistant's sun.sun, without it computed for the home's place (or the middle of Hungary). */
export function isDark(hass?: { states: Record<string, { state: string }>; config?: { latitude?: number; longitude?: number } }): boolean {
  const s = hass?.states["sun.sun"]?.state;
  if (s === "above_horizon" || s === "below_horizon") return s === "below_horizon";
  return sunAlt(Date.now(), hass?.config?.latitude ?? 47.2, hass?.config?.longitude ?? 19) < -0.8;
}

export interface SceneOpts { stale?: boolean; dark?: boolean; motion?: CarMotion }

export function flowScene(P: FlowPower, D: FlowToday | null, lang: string, loc: string, { stale = false, dark = false, motion }: SceneOpts = {}) {
  const t = (k: string, p: Record<string, string | number> = {}) => {
    let s = (T[lang] ?? T.en)[k] ?? k;
    for (const [a, b] of Object.entries(p)) s = s.replace(`{${a}}`, String(b));
    return s;
  };
  const kw = (v: number | null) => {
    if (v == null) return "–";
    return Math.abs(v) >= 1000
      ? `${(v / 1000).toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kW` : `${Math.round(v)} W`;
  };
  const kwh = (wh: number) => {
    const d = wh >= 10000 ? 1 : 2;
    return `${(wh / 1000).toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d })} kWh`;
  };
  const wh = (k: keyof FlowToday) => (D && typeof D[k] === "number" ? (D[k] as number) : null);

  const hasPv = P.pv != null, hasBat = P.bat != null || P.soc != null, hasEv = P.ev != null;
  const g = P.grid, b = P.bat;
  const ev = Math.max(0, P.ev || 0);
  const houseNoEv = P.house != null ? Math.max(0, P.house) : Math.max(0, (g || 0) + Math.max(0, P.pv || 0) + (b || 0) - ev);
  const houseAll = houseNoEv + ev;
  const x = split(g, P.pv, b);

  const line = (cls: string, d: string, w: number, ok: boolean, rev = false) => {
    if (!ok) return nothing;
    const act = w > 20;
    // a faint line and the light beads on it (halo + core; no filter, so the animation stays cheap on a phone)
    const style = act ? `--fsw:${(4 + 3 * Math.min(1, w / 5000)).toFixed(1)}px;--fsdur:${Math.max(0.5, 1.6 - w / 5500).toFixed(2)}s` : "";
    return svg`<g class="fl ${cls} ${act ? "on" : ""} ${rev ? "rev" : ""}" style=${style}><path class="ln" d=${d}/><path class="hl" d=${d}/><path class="bd" d=${d}/></g>`;
  };
  const dk = (w: number | null) => (w == null ? "" : `${kwh(w)} ${t("today")}`);
  const gi = wh("gridIn"), go = wh("gridOut");
  const gridDay = gi == null ? "" : go != null && go >= 50 ? t("gday", { a: kwh(gi).replace(" kWh", ""), b: kwh(go) }) : dk(gi);
  const bi = wh("batIn"), bo = wh("batOut");
  const batDay = bi == null && bo == null ? "" : `↓${kwh(bi || 0).replace(" kWh", "")} ↑${kwh(bo || 0)}`;
  const evOwn = ev >= 50 ? Math.round((100 * (ev - Math.min(ev, Math.max(0, g || 0)))) / ev) : null;
  // The car itself: here or not. While the controller has no power the last known state stands.
  const here = ev > 20 ? true : P.plug ? P.plug.in : null;
  const move = hasEv ? motion?.step(here) ?? "" : "";
  const plugTxt = !P.plug || ev > 20 ? "" : t((here ? "pin" : "pout") + (P.plug.live ? "" : "l"));
  // Ray length and glow follow the power (full at 5 kW).
  const sun = Math.sqrt(Math.min(1, Math.max(0, P.pv || 0) / 5000));
  const rays = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
    const c = Math.cos((i * Math.PI) / 4), n = Math.sin((i * Math.PI) / 4), at = (r: number) => `${(160 + r * c).toFixed(1)},${(58 + r * n).toFixed(1)}`;
    return `M${at(31)} L${at(33.5 + 8.5 * sun)}`;
  }).join(" ");
  const night = hasPv && !((P.pv ?? 0) > 20) && dark;
  const gIn = Math.max(0, g || 0);
  const self = houseAll > 20 && g != null ? Math.max(0, Math.min(100, Math.round(100 * (1 - gIn / houseAll)))) : null;
  const soc = P.soc == null ? 0 : Math.max(0, Math.min(100, P.soc));
  const on = (c: boolean) => (c ? " on" : "");
  // crop: no empty sky without solar, no empty floor without battery or car
  const top = hasPv ? -24 : 56, bot = hasBat || hasEv ? 306 : 242;

  return html`<svg class="fssvg ${stale ? "fsstale" : ""} ${night ? "fsnight" : ""} ${dark ? "fsdark" : ""}" viewBox="0 ${top} 320 ${bot - top}" role="img" aria-label=${self != null ? t("self", { n: self }) : t("grid")}>
      ${hasPv ? STARS : nothing}
      ${line("pv", "M186,72 Q232,78 247,102", x.pvHouse, hasPv)}
      ${line("pv", "M134,72 Q90,84 70,106", x.pvGrid, hasPv)}
      ${line("pv", "M160,98 L160,194", x.pvBat, hasPv && hasBat)}
      ${line("gr", "M72,146 L227,146", x.gridHouse, g != null)}
      ${line("bt", "M196,210 Q244,200 262,173", x.batHouse, hasBat)}
      ${x.batGrid > 20 ? line("bt", "M126,210 Q84,186 66,150", x.batGrid, hasBat) : line("gr", "M66,150 Q84,186 126,210", x.gridBat, hasBat)}
      ${line(here ? "ev in" : "ev", "M282,172 L282,214", ev, hasEv)}
      ${hasPv ? svg`<g class="fsnode pv${on((P.pv ?? 0) > 20)}" style="--sun:${sun.toFixed(2)}">
        <text class="td" x="160" y="-10">${dk(wh("pv"))}</text><text class="lb" x="160" y="4">${t("pv")}</text>
        <path class="ray" d=${rays}/>
        <circle class="sh" cx="160" cy="58" r="26"/><path class="moon" d="M168,35 a24,24 0 0 1 0,46 a30,30 0 0 0 0,-46z"/>
        <g class="face"><circle cx="151" cy="53" r="2.6"/><circle class="wk" cx="169" cy="53" r="2.6"/><path d="M148.5,62.5 Q160,75.5 171.5,62.5"/></g><text class="v vpv" x="160" y="62">${kw(Math.max(0, P.pv ?? 0))}</text></g>` : nothing}
      <g class="fsnode gd${on(g != null && Math.abs(g) > 20)}">
        <path class="pyl" d="M30,172 L42,98 L50,98 L62,172 M42,98 L46,90 L50,98 M22,108 H70 M26,124 H66 M39,124 L55,148 M53,124 L37,148 M37,148 L59,172 M55,148 L33,172 M22,108 v7 M70,108 v7 M26,124 v7 M66,124 v7"/>
        <text class="v" x="46" y="190">${g == null ? "–" : kw(Math.abs(g))}</text><text class="lb" x="46" y="205">${t("grid")}</text>
        <text class="sb" x="46" y="219">${g == null ? "" : g > 20 ? t("imp") : g < -20 ? t("exp") : ""}</text><text class="td" x="46" y="234">${gridDay}</text></g>
      <g class="fsnode hs${on(houseAll > 20)}">
        <line class="gnd" x1="222" y1="170" x2="318" y2="170"/><rect class="sh" x="230" y="122" width="66" height="48" rx="3"/>
        <rect class="sh" x="252" y="96" width="60" height="28" rx="3"/><line class="sh rf" x1="247" y1="92" x2="316" y2="92"/>
        <rect class="win" x="258" y="102" width="48" height="14" rx="1.5"/><path class="mul" d="M274,102 v14 M290,102 v14"/>
        <rect class="sh" x="300" y="144" width="12" height="26" rx="1.5"/>
        <text class="v" x="263" y="151">${kw(hasEv ? houseNoEv : houseAll)}</text><text class="lb" x="270" y="84">${t("house")}</text>
        <text class="td" x="270" y="70">${dk(hasEv ? wh("houseNoEv") ?? wh("house") : wh("house"))}</text></g>
      ${hasBat ? svg`<g class="fsnode bt${b != null && b < -20 ? " chg on" : b != null && b > 20 ? " on" : ""}">
        <rect class="sh" x="194" y="208" width="6" height="16" rx="2"/><rect class="sh" x="126" y="196" width="68" height="40" rx="7"/>
        <rect class="bfill" x="130" y="200" width=${(60 * soc / 100).toFixed(1)} height="32" rx="4"/>
        <text class="v" x="160" y="221">${P.soc != null ? `${Math.round(P.soc)} %` : kw(b)}</text>
        <text class="v" x="160" y="254">${P.soc != null && b != null ? kw(Math.abs(b)) : ""}</text><text class="lb" x="160" y="269">${t("bat")}</text>
        <text class="sb" x="160" y="283">${b == null || Math.abs(b) <= 20 ? "" : t(b < 0 ? "chg" : "dis")}</text><text class="td" x="160" y="298">${batDay}</text></g>` : nothing}
      ${hasEv ? svg`<g class="fsnode ev${on(ev > 20)}${here === false ? " away" : ""}${move}">${CAR}
        <text class="v" x="280" y="260">${kw(ev)}</text><text class="lb" x="280" y="275">${t("ev")}</text>
        <text class="sb" x="280" y="289">${evOwn != null ? t("own", { n: evOwn }) : plugTxt}</text><text class="td" x="280" y="303">${dk(wh("ev"))}</text></g>` : nothing}
    </svg>
    ${self != null && (hasPv || hasBat) ? html`<p class="fsself">${t("self", { n: self })}</p>` : nothing}`;
}

export const FLOW_SCENE_CSS = `
  .fssvg { display: block; width: 100%; max-width: 400px; margin: 0 auto; overflow: visible;
    --fs-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
  .fssvg .fl { --fc: #facc15; fill: none; stroke-linecap: round; } .fssvg .fl.gr { --fc: #3b82f6; } .fssvg .fl.bt { --fc: #a78bfa; } .fssvg .fl.ev { --fc: #10b981; }
  .fl .ln { stroke: rgba(128,128,128,.18); stroke-width: 2; } .fl.on .ln { stroke: var(--fc); opacity: 0.35; }
  .fl .bd, .fl .hl { display: none; stroke: var(--fc); stroke-width: var(--fsw, 5px); stroke-dasharray: 0.1 17.9; } .fl .hl { stroke-width: calc(var(--fsw, 5px) + 5px); opacity: 0.22; }
  .fl.on .bd, .fl.on .hl { display: inline; animation: fsdash var(--fsdur, 1.3s) linear infinite; }
  .fl.on.rev .bd, .fl.on.rev .hl { animation-direction: reverse; }
  @keyframes fsdash { to { stroke-dashoffset: -18; } }
  .stars, .fsnode .moon { display: none; fill: var(--secondary-text-color); } .fsnight .stars { display: inline; } .fsnight .stars circle { animation: fstwk 2.6s ease-in-out infinite; }
  @keyframes fstwk { 50% { opacity: 0.25; } }
  .fsnight .fsnode .moon { display: inline; opacity: 0.45; } .fsnight .fsnode .ray { display: none; }
  .fsnode { --nc: rgba(128,128,128,.5); }
  .fsnode.pv { --nc: #facc15; } .fsnode.bt { --nc: #a78bfa; } .fsnode.gd { --nc: #3b82f6; } .fsnode.hs { --nc: #2dd4bf; } .fsnode.ev { --nc: #10b981; }
  .fsnight .fsnode.pv { --nc: var(--secondary-text-color); }
  .fsnode .sh { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.5; stroke-linejoin: round; transition: stroke .4s, filter .4s; }
  .fsnode .ray, .fsnode .pyl { fill: none; stroke: var(--nc); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .fsnode .pyl { stroke-width: 2; }
  .fsnode:not(.on) .sh, .fsnode:not(.on) .pyl, .fsnode:not(.on) .ray { stroke: color-mix(in srgb, var(--nc) 55%, transparent); }
  .fsnode.on .sh, .fsnode.on .pyl { filter: drop-shadow(0 0 5px var(--nc)); }
  .fsnode .ray { transform-box: view-box; transform-origin: 160px 58px; opacity: 0.45; }
  .fsnode.pv.on .ray { opacity: 1; animation: fsspin 18s linear infinite; }
  @keyframes fsspin { to { transform: rotate(360deg); } }
  /* now and then the sun / the moon smiles and winks in place of its value (3.6 s in every 24 s) */
  .fsnode .face { opacity: 0; fill: var(--nc); animation: fsface 24s linear infinite; } .fsnode .face path { fill: none; stroke: var(--nc); stroke-width: 2.6; stroke-linecap: round; }
  .fsnight .fsnode .face { transform: translateX(-3px); }
  .fsnode .face .wk { transform-box: view-box; transform-origin: 169px 53px; animation: fswink 24s linear infinite; } .fsnode .vpv { animation: fsfaceoff 24s linear infinite; }
  @keyframes fsface { 0%, 25% { opacity: 0; } 27%, 38% { opacity: 1; } 40%, 100% { opacity: 0; } } @keyframes fsfaceoff { 0%, 24% { opacity: 1; } 26%, 39% { opacity: 0; } 41%, 100% { opacity: 1; } }
  @keyframes fswink { 0%, 31% { transform: none; } 32%, 34.5% { transform: scale(1.35, 0.16); } 35.5%, 100% { transform: none; } }
  .fsnode.pv.on .sh { filter: drop-shadow(0 0 calc(2px + 8px * var(--sun, 0.5)) var(--nc)); }
  .fsnode .rf { stroke-width: 3.5; stroke-linecap: round; }
  .fsnode .gnd { stroke: rgba(128,128,128,.35); stroke-width: 2; stroke-linecap: round; }
  .fsnode .win { fill: #fbbf24; opacity: 0.18; transition: opacity .6s; }
  .fsdark .fsnode.on .win { opacity: 0.8; }
  .fsnode .mul { stroke: var(--fs-bg); stroke-width: 2; }
  .fsnode .body, .fsnode .ty { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.6; stroke-linejoin: round; stroke-opacity: 0.6; transition: stroke-opacity .4s; }
  .fsnode .rim path, .fsnode .crs { fill: none; stroke: var(--nc); stroke-width: 1.7; stroke-linecap: round; stroke-opacity: 0.6; } .fsnode .crs { stroke-width: 1.3; }
  .fsnode .gls { fill: var(--nc); fill-opacity: 0.32; } .fsnode .plr { stroke: var(--fs-bg); stroke-width: 2; }
  .fsnode .lmp { stroke: color-mix(in srgb, var(--nc) 25%, var(--primary-text-color)); stroke-width: 2.6; stroke-linecap: round; opacity: 0.35; }
  .fsnode .road, .fsnode .wave, .fsnode .ghost { display: none; }
  /* car on the cable: "in" = parked and joined to the house, "away" = only an outline; arr / dep = it just came or left */
  .fl.ev.in:not(.on) .ln { stroke: var(--fc); opacity: 0.45; }
  .fsnode.away .ghost { display: inline; fill: none; stroke: var(--secondary-text-color); stroke-width: 1.6; stroke-dasharray: 4 4; opacity: 0.45; } .fsnode.away .drv { opacity: 0; }
  .fsnode.arr .drv { animation: fsarr 1.6s cubic-bezier(.15,.7,.3,1) both; } .fsnode.dep .drv { animation: fsdep 1.5s cubic-bezier(.6,0,.9,.5) both; }
  .fsnode.arr .rim, .fsnode.dep .rim { transform-box: view-box; animation: fsspin .8s linear 2; }
  @keyframes fsarr { from { transform: translateX(-70px); opacity: 0; } 40% { opacity: 1; } } @keyframes fsdep { from { opacity: 1; } 60% { opacity: 1; } to { transform: translateX(40px); opacity: 0; } }
  .fsnode.ev.on .body, .fsnode.ev.on .ty, .fsnode.ev.on .rim path { stroke-opacity: 1; } .fsnode.ev.on .lmp { opacity: 1; } .fsnode.ev.on .body { filter: drop-shadow(0 0 5px var(--nc)); }
  .fsnode.ev.on .rim { transform-box: view-box; animation: fsspin 1.1s linear infinite; }
  .fsnode.ev.on .wave { display: inline; fill: var(--nc); animation: fswave 1.8s ease-in-out infinite; } @keyframes fswave { 0%, 100% { fill-opacity: 0.08; } 50% { fill-opacity: 0.38; } }
  .fsnode.ev.on .road { display: inline; stroke: var(--secondary-text-color); stroke-opacity: 0.6; stroke-width: 2; stroke-dasharray: 8 8; animation: fsroad .5s linear infinite; } @keyframes fsroad { to { stroke-dashoffset: 16; } }
  .fsnode .bfill { fill: #a78bfa; opacity: 0.3; transition: width .8s cubic-bezier(.2,.8,.2,1); }
  .fsnode.chg .bfill { animation: fspulse 1.6s ease-in-out infinite; }
  @keyframes fspulse { 50% { opacity: 0.55; } }
  .fsnode text { text-anchor: middle; fill: var(--primary-text-color); font-family: inherit; }
  .fsnode .v { font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .fsnode .lb { font-size: 11px; fill: var(--secondary-text-color); text-transform: uppercase; letter-spacing: 0.05em; }
  .fsnode .sb { font-size: 10.5px; fill: var(--secondary-text-color); }
  .fsnode .td { font-size: 10.5px; font-weight: 700; fill: var(--nc); font-variant-numeric: tabular-nums; }
  .fsself { text-align: center; font-weight: 700; margin: 6px 0 0; color: #10b981; }
  .fssvg.fsstale { opacity: 0.45; filter: grayscale(0.7); }
  .fssvg.fsstale * { animation: none !important; }
  @media (prefers-reduced-motion: reduce) { .fssvg * { animation: none !important; } }
`;
