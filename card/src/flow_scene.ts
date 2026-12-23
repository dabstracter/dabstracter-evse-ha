// The shared DABSTRACTER energy flow scene, the same drawing as on the portal's device pages
// (dabstracter-portal src/flow_scene.ts + p1_flow.ts): sun, pylon, house, battery and (with a charger) the
// car; animated flows whose width follows the power; today's kWh at every node when known; "self-sufficiency
// now" below. Only the nodes the device has are drawn, and the scene is cropped to them.
import { html, svg, nothing } from "lit";

/** Live power, W. grid > 0 import; bat > 0 discharge; ev null = no charger; house without the car (null: computed). */
export interface FlowPower { grid: number | null; pv: number | null; bat: number | null; soc: number | null; ev: number | null; house?: number | null }
/** Today's energy, Wh (each optional). */
export interface FlowToday { pv?: number | null; gridIn?: number | null; gridOut?: number | null; house?: number | null; houseNoEv?: number | null; ev?: number | null; batIn?: number | null; batOut?: number | null }

const T: Record<string, Record<string, string>> = {
  en: { pv: "Solar", grid: "Grid", bat: "Battery", ev: "Car", house: "House", imp: "Importing", exp: "Exporting",
    chg: "charging", dis: "discharging", own: "{n} % own", today: "today", gday: "{a} in · {b} out", self: "Self-sufficiency now: {n}%" },
  hu: { pv: "Napelem", grid: "Hálózat", bat: "Akkumulátor", ev: "Autó", house: "Ház", imp: "Vételezés", exp: "Betáplálás",
    chg: "töltődik", dis: "merül", own: "{n} % saját", today: "ma", gday: "{a} be · {b} ki", self: "Önellátás most: {n}%" },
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

export function flowScene(P: FlowPower, D: FlowToday | null, lang: string, loc: string, stale = false) {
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
    const style = act ? `stroke-width:${(2 + 3.5 * Math.min(1, w / 5000)).toFixed(1)};--fsdur:${Math.max(0.35, 1.1 - w / 8000).toFixed(2)}s` : "";
    return svg`<path class="fl ${cls} ${act ? "on" : ""} ${rev ? "rev" : ""}" style=${style} d=${d}/>`;
  };
  const dk = (w: number | null) => (w == null ? "" : `${kwh(w)} ${t("today")}`);
  const gi = wh("gridIn"), go = wh("gridOut");
  const gridDay = gi == null ? "" : go != null && go >= 50 ? t("gday", { a: kwh(gi).replace(" kWh", ""), b: kwh(go) }) : dk(gi);
  const bi = wh("batIn"), bo = wh("batOut");
  const batDay = bi == null && bo == null ? "" : `↓${kwh(bi || 0).replace(" kWh", "")} ↑${kwh(bo || 0)}`;
  const evOwn = ev >= 50 ? Math.round((100 * (ev - Math.min(ev, Math.max(0, g || 0)))) / ev) : null;
  const gIn = Math.max(0, g || 0);
  const self = houseAll > 20 && g != null ? Math.max(0, Math.min(100, Math.round(100 * (1 - gIn / houseAll)))) : null;
  const soc = P.soc == null ? 0 : Math.max(0, Math.min(100, P.soc));
  const on = (c: boolean) => (c ? " on" : "");
  // crop: no empty sky without solar, no empty floor without battery or car
  const top = hasPv ? -24 : 56, bot = hasBat || hasEv ? 306 : 242;

  return html`<svg class="fssvg ${stale ? "fsstale" : ""}" viewBox="0 ${top} 320 ${bot - top}" role="img" aria-label=${self != null ? t("self", { n: self }) : t("grid")}>
      ${line("pv", "M186,72 Q232,78 247,102", x.pvHouse, hasPv)}
      ${line("pv", "M134,72 Q90,84 70,106", x.pvGrid, hasPv)}
      ${line("pv", "M160,98 L160,194", x.pvBat, hasPv && hasBat)}
      ${line("gr", "M72,146 L227,146", x.gridHouse, g != null)}
      ${line("bt", "M196,210 Q244,200 262,173", x.batHouse, hasBat)}
      ${x.batGrid > 20 ? line("bt", "M126,210 Q84,186 66,150", x.batGrid, hasBat) : line("gr", "M66,150 Q84,186 126,210", x.gridBat, hasBat)}
      ${line("ev", "M282,172 L282,212", ev, hasEv)}
      ${hasPv ? svg`<g class="fsnode pv${on((P.pv ?? 0) > 20)}">
        <text class="td" x="160" y="-10">${dk(wh("pv"))}</text><text class="lb" x="160" y="4">${t("pv")}</text>
        <path class="ray" d="M190,58 L197,58 M181.2,79.2 L186.2,84.2 M160,88 L160,95 M138.8,79.2 L133.8,84.2 M130,58 L123,58 M138.8,36.8 L133.8,31.8 M160,28 L160,21 M181.2,36.8 L186.2,31.8"/>
        <circle class="sh" cx="160" cy="58" r="26"/><text class="v" x="160" y="62">${kw(Math.max(0, P.pv ?? 0))}</text></g>` : nothing}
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
      ${hasEv ? svg`<g class="fsnode ev${on(ev > 20)}">
        <path class="sh" d="M248,236 v-10 q0,-4 4,-5 l8,-2 l8,-8 q2,-2 5,-2 h18 q3,0 5,2 l7,8 l6,2 q3,1 3,5 v10 z"/>
        <path class="win2" d="M265,219 l6,-6 h9 v6 z M284,219 v-6 h7 l5,6 z"/><circle class="whl" cx="261" cy="237" r="5"/><circle class="whl" cx="299" cy="237" r="5"/>
        <text class="v" x="280" y="260">${kw(ev)}</text><text class="lb" x="280" y="275">${t("ev")}</text>
        <text class="sb" x="280" y="289">${evOwn != null ? t("own", { n: evOwn }) : ""}</text><text class="td" x="280" y="303">${dk(wh("ev"))}</text></g>` : nothing}
    </svg>
    ${self != null && (hasPv || hasBat) ? html`<p class="fsself">${t("self", { n: self })}</p>` : nothing}`;
}

export const FLOW_SCENE_CSS = `
  .fssvg { display: block; width: 100%; max-width: 400px; margin: 0 auto; overflow: visible;
    --fs-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
  .fssvg .fl { fill: none; stroke: rgba(128,128,128,.18); stroke-width: 2; stroke-linecap: round; }
  .fssvg .fl.on { stroke-dasharray: 5 7; animation: fsdash var(--fsdur, 0.9s) linear infinite; }
  .fssvg .fl.on.rev { animation-direction: reverse; }
  .fssvg .fl.on.pv { stroke: #facc15; } .fssvg .fl.on.gr { stroke: #3b82f6; } .fssvg .fl.on.bt { stroke: #a78bfa; } .fssvg .fl.on.ev { stroke: #10b981; }
  @keyframes fsdash { to { stroke-dashoffset: -12; } }
  .fsnode { --nc: rgba(128,128,128,.5); }
  .fsnode.pv { --nc: #facc15; } .fsnode.bt { --nc: #a78bfa; } .fsnode.gd { --nc: #3b82f6; } .fsnode.hs { --nc: #2dd4bf; } .fsnode.ev { --nc: #10b981; }
  .fsnode .sh { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.5; stroke-linejoin: round; transition: stroke .4s, filter .4s; }
  .fsnode .ray, .fsnode .pyl { fill: none; stroke: var(--nc); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .fsnode .pyl { stroke-width: 2; }
  .fsnode:not(.on) .sh, .fsnode:not(.on) .pyl, .fsnode:not(.on) .ray { stroke: color-mix(in srgb, var(--nc) 55%, transparent); }
  .fsnode.on .sh, .fsnode.on .pyl { filter: drop-shadow(0 0 5px var(--nc)); }
  .fsnode .ray { transform-box: view-box; transform-origin: 160px 58px; opacity: 0.45; }
  .fsnode.pv.on .ray { opacity: 1; animation: fsspin 18s linear infinite; }
  @keyframes fsspin { to { transform: rotate(360deg); } }
  .fsnode .rf { stroke-width: 3.5; stroke-linecap: round; }
  .fsnode .gnd { stroke: rgba(128,128,128,.35); stroke-width: 2; stroke-linecap: round; }
  .fsnode .win { fill: #fbbf24; opacity: 0.18; transition: opacity .6s; }
  .fsnode.on .win { opacity: 0.8; }
  .fsnode .mul { stroke: var(--fs-bg); stroke-width: 2; }
  .fsnode .win2 { fill: color-mix(in srgb, var(--nc) 35%, transparent); }
  .fsnode .whl { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.5; }
  .fsnode.ev.on .whl { stroke-dasharray: 4 3; animation: fsspin 1.4s linear infinite; transform-box: fill-box; transform-origin: center; }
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
  .fssvg.fsstale .fl.on, .fssvg.fsstale .ray, .fssvg.fsstale .whl, .fssvg.fsstale .bfill { animation: none; }
  @media (prefers-reduced-motion: reduce) { .fssvg .fl.on, .fsnode.pv.on .ray, .fsnode.chg .bfill, .fsnode.ev.on .whl { animation: none; } .fssvg .fl.on { stroke-dasharray: none; } }
`;
