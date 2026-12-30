// Why the car gets the current it gets now: the box under the mode buttons while charging, as on the portal
// (dabstracter-portal src/why_current.ts). The integration works out the reason and the amperes from the charger's own
// answer (custom_components/dabstracter/why_current.py) and sends them in the "why" attribute of the current sensor.
import { html, nothing } from "lit";
import { C } from "./colors";
import { icon, type IconName } from "./icons";

export interface Why {
  reason: string; mode: string; set: number; cap: number; watts?: number;
  bar?: { fuse: number; house: number; house_net: boolean; car: number; reserve: number; free: number }
    | { cap: number; sun: number; battery: number; grid: number };
}

const T: Record<string, Record<string, string>> = {
  hu: {
    fuse: "Biztosíték korlátoz", full: "Teljes árammal tölt", sun: "A napelem segít", solar_full: "Bőven süt a nap",
    solar: "Napelem-többletből tölt", solar_min: "Kevés a napelem-többlet", ramp: "Emeli az áramot", car: "Az autó korlátoz",
    inverter: "Invertervédelem", on: "Tölt", room: "Már van szabad hely",
    s_room: "A biztosíték miatt csökkent az áram, és kézi módban nem emelkedik vissza magától.",
    s_ramp: "A töltő lépésekben emel, amíg van hely.",
    s_fast_w: "A ház most {kw} kW-ot használ. Ha kevesebbet fogyaszt, a töltő magától emeli az áramot.",
    s_fast: "A ház most sokat fogyaszt. Ha kevesebbet, a töltő magától emeli az áramot.",
    s_man_w: "A ház most {kw} kW-ot használ. Kézi módban az áram nem emelkedik vissza magától.",
    s_man: "A ház sokat fogyasztott. Kézi módban az áram nem emelkedik vissza magától.",
    s_sun: "A napelem most {kw} kW-ot ad, nélküle nem férne a biztosíték alá a teljes áram.",
    s_solar_full: "A napelem-többlet a felső korlátot is eléri.",
    s_solar: "Ha több lesz a többlet, a töltő magától emeli az áramot.",
    s_solar_min: "Ezért a legkisebb árammal tölt.",
    go_fast: "Váltás FAST módra",
    k_house: "Ház", k_house_net: "Ház (napelem levonva)", k_car: "Autó", k_reserve: "Tartalék", k_free: "Szabad",
    k_fuse: "Biztosíték", k_sun: "Nap", k_bat: "Akku", k_grid: "Hálózat", k_cap: "Korlát",
  },
  en: {
    fuse: "Limited by the fuse", full: "Charging at full current", sun: "Solar is helping", solar_full: "Plenty of sun",
    solar: "Charging from solar surplus", solar_min: "Little solar surplus", ramp: "Raising the current", car: "Limited by the car",
    inverter: "Inverter protection", on: "Charging", room: "There is room again",
    s_room: "The fuse lowered the current, and in manual mode it does not go back up by itself.",
    s_ramp: "The charger raises it step by step while there is room.",
    s_fast_w: "The house is using {kw} kW now. When it uses less, the charger raises the current by itself.",
    s_fast: "The house is using a lot now. When it uses less, the charger raises the current by itself.",
    s_man_w: "The house is using {kw} kW now. In manual mode the current does not go back up by itself.",
    s_man: "The house was using a lot. In manual mode the current does not go back up by itself.",
    s_sun: "Solar gives {kw} kW now; without it the full current would not fit under the fuse.",
    s_solar_full: "The solar surplus reaches the upper limit.",
    s_solar: "When there is more surplus, the charger raises the current by itself.",
    s_solar_min: "So it charges at the lowest current.",
    go_fast: "Switch to FAST",
    k_house: "House", k_house_net: "House (less solar)", k_car: "Car", k_reserve: "Reserve", k_free: "Free",
    k_fuse: "Fuse", k_sun: "Sun", k_bat: "Battery", k_grid: "Grid", k_cap: "Limit",
  },
};

// reason -> icon, tone (lim: muted orange, sun, ok: green, info)
const LOOK: Record<string, [IconName, string]> = {
  fuse: ["breaker", "lim"], full: ["bolt", "ok"], sun: ["sun", "sun"], solar_full: ["sun", "sun"], solar: ["sun", "sun"],
  solar_min: ["cloud", "info"], ramp: ["bolt", "ok"], car: ["car", "info"], inverter: ["shield", "info"], on: ["bolt", "ok"],
  room: ["bolt", "info"],
};
const RESERVE = "var(--why-reserve)", FREE = "var(--why-free)";

/** goFast: switches to FAST; undefined while that is not possible. */
export function whyBox(w: Why | undefined, l: string, loc: string, goFast?: () => void) {
  if (!w || !LOOK[w.reason]) return nothing;
  const t = (k: string) => T[l]?.[k] ?? T.en[k] ?? "";
  const [ico, tone] = LOOK[w.reason];
  const kw = w.watts == null ? null : (w.watts / 1000).toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const key = w.reason === "fuse" ? `s_${w.mode === "man" ? "man" : "fast"}${kw == null ? "" : "_w"}` : `s_${w.reason}`;
  const text = t(key).replace("{kw}", kw ?? "");
  const b = w.bar;
  // always three segments, so only their widths change and the bar moves instead of being drawn again
  const seg: [string, number, string][] = !b ? [] : "fuse" in b
    ? [[t(b.house_net ? "k_house_net" : "k_house"), b.house, C.house], [t("k_car"), b.car, C.ev], [t("k_reserve"), b.reserve, RESERVE]]
    : [[t("k_sun"), b.sun, C.pv], [t("k_bat"), b.battery, C.bat], [t("k_grid"), b.grid, C.grid]];
  const total = !b ? 0 : "fuse" in b ? b.fuse : b.cap;
  const sum = Math.max(total, seg.reduce((s, x) => s + x[1], 0), 1);
  const keys = seg.filter((x) => x[1] > 0);
  if (b && "fuse" in b) keys.push([t("k_free"), b.free, FREE]);
  const end = b ? `${t("fuse" in b ? "k_fuse" : "k_cap")} ${total} A` : "";
  return html`<div class="whyb ${tone}">
    <div class="wh"><span class="wi">${icon(ico, ico === "car" ? "lg" : "")}</span><span>${t(w.reason)}</span><b>${w.set} / ${w.cap} A</b></div>
    ${b ? html`<div class="wb" role="img" aria-label=${[...keys.map((x) => `${x[0]} ${x[1]} A`), end].join(", ")}>
        ${seg.map((x) => html`<i style="width:${(x[1] / sum) * 100}%;background:${x[2]}"></i>`)}</div>
      <div class="wk">${keys.map((x) => html`<span><i style="background:${x[2]}"></i>${x[0]} ${x[1]} A</span>`)}<span>${end}</span></div>` : nothing}
    ${text ? html`<p>${text}</p>` : nothing}
    ${goFast && w.mode === "man" && (w.reason === "fuse" || w.reason === "room")
      ? html`<button class="btn wide" @click=${goFast}>${icon("bolt")} ${t("go_fast")}</button>` : nothing}
  </div>`;
}

export const WHY_CSS = `
  .whyb { --why-free: rgba(128,128,128,.28); --why-reserve: rgba(128,128,128,.7); margin-top: 12px; padding: 11px 13px; border: 1px solid var(--divider-color); border-radius: 12px; background: rgba(128,128,128,.06); font-size: .85rem; }
  .whyb.lim { border-color: rgba(251,146,60,.45); background: rgba(251,146,60,.07); }
  .whyb .wh { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: .95rem; }
  .whyb .wh b { margin-left: auto; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .whyb .wi { display: inline-flex; color: var(--secondary-text-color); }
  .whyb.lim .wi { color: #fb923c; } .whyb.sun .wi { color: #facc15; } .whyb.ok .wi { color: #10b981; }
  .whyb .wb { display: flex; height: 12px; margin-top: 10px; border-radius: 999px; overflow: hidden; background: var(--why-free); }
  .whyb .wb i { display: block; flex: none; height: 100%; box-shadow: inset -2px 0 0 var(--ha-card-background, var(--card-background-color, transparent)); transition: width .9s cubic-bezier(.2,.8,.2,1); }
  .whyb .wk { display: flex; flex-wrap: wrap; gap: 2px 12px; margin-top: 7px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
  .whyb .wk span { white-space: nowrap; } .whyb .wk span:last-child { margin-left: auto; }
  .whyb .wk i { display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; }
  .whyb p { margin: 8px 0 0; color: var(--secondary-text-color); }
  .whyb .btn { margin-top: 11px; }
  @media (prefers-reduced-motion: reduce) { .whyb .wb i { transition: none; } }
`;
