// The discounted-band bar of both cards, the same as on the portal (dabstracter-portal src/band_bar.ts): used / limit,
// what is left or over, a track whose striped orange part is the energy above the limit with a mark at the limit,
// and a footer with the current price and when a monthly band starts again.
import { html, nothing } from "lit";
import { C, bandColor } from "./colors";

const T: Record<string, Record<string, string>> = {
  en: { m: "Monthly discounted band", y: "Yearly discounted band", b: "Discounted band", partial: "(since enabled)",
    left: "{n} kWh discounted left", over: "{n} kWh above the band", lo: "now {p} Ft/kWh · discounted price",
    hi: "now {p} Ft/kWh · above-band price", r1: "starts again tomorrow", rd: "starts again in {n} days" },
  hu: { m: "Havi kedvezményes keret", y: "Éves kedvezményes keret", b: "Kedvezményes keret", partial: "(a bekapcsolástól)",
    left: "még {n} kWh kedvezményes", over: "{n} kWh-val a keret felett", lo: "most {p} Ft/kWh · kedvezményes ár",
    hi: "most {p} Ft/kWh · sáv feletti ár", r1: "holnap újraindul", rd: "{n} nap múlva újraindul" },
};

export interface Band { usedKwh: number; limitKwh: number; monthly?: boolean | null; partial?: boolean | null; price?: number | null; tier?: string | null }

export function bandBar(b: Band, lang: string, loc: string) {
  const t = (k: string, p: Record<string, string> = {}) =>
    Object.entries(p).reduce((s, [a, v]) => s.replace(`{${a}}`, v), (T[lang] ?? T.en)[k]);
  const n0 = (v: number) => Math.round(v).toLocaleString(loc);
  const u = Math.max(0, b.usedKwh), l = b.limitKwh, over = u > l, high = b.tier ? b.tier === "high" : over;
  const pct = (100 * u) / l, tot = Math.max(u, l);
  const fill = (100 * Math.min(u, l)) / tot, overP = over ? (100 * (u - l)) / tot : 0;
  const now = new Date();
  const days = b.monthly && !b.partial
    ? Math.round((new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000)
    : null;
  return html`<div class="bb">
    <div class="bbh"><span>${t(b.monthly == null ? "b" : b.monthly ? "m" : "y")}${b.partial ? ` ${t("partial")}` : ""}: <b>${n0(u)} / ${n0(l)} kWh</b></span>
      <span class="bbs" style="color:${over || high ? C.over : bandColor(pct)}">${over ? t("over", { n: n0(u - l) }) : t("left", { n: n0(l - u) })}</span></div>
    <div class="bbt" role="img" aria-label="${n0(u)} / ${n0(l)} kWh">
      <i class="f" style="width:${fill.toFixed(1)}%;background:${over || high ? C.ok : bandColor(pct)}"></i>
      ${over ? html`<i class="o" style="width:${overP.toFixed(1)}%"></i><i class="m" style="left:${((100 * l) / tot).toFixed(1)}%"></i>` : nothing}</div>
    <div class="bbf">
      ${b.price != null ? html`<span>${t(high ? "hi" : "lo", { p: b.price.toLocaleString(loc, { maximumFractionDigits: 2 }) })}</span>` : nothing}
      ${days != null ? html`<span>${days <= 1 ? t("r1") : t("rd", { n: String(days) })}</span>` : nothing}</div>
  </div>`;
}

export const BAND_CSS = `
  .bb { font-size: .82rem; color: var(--secondary-text-color); }
  .bb .bbh, .bb .bbf { display: flex; justify-content: space-between; align-items: baseline; gap: 2px 12px; flex-wrap: wrap; }
  .bb .bbh b { color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
  .bb .bbs { font-weight: 700; }
  .bb .bbt { position: relative; height: 12px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; margin-top: 7px; }
  .bb .bbt i { position: absolute; top: 0; bottom: 0; }
  .bb .bbt .f { left: 0; border-radius: 999px; transition: width .9s cubic-bezier(.2,.8,.2,1), background .4s; }
  .bb .bbt .o { right: 0; border-radius: 0 999px 999px 0; background: repeating-linear-gradient(45deg, rgba(249,115,22,.55) 0 6px, rgba(249,115,22,.18) 6px 12px); background-size: 17px 17px; animation: bbst 1.2s linear infinite; }
  .bb .bbt .m { width: 2px; margin-left: -1px; background: var(--primary-text-color); }
  .bb .bbf { margin-top: 5px; }
  @keyframes bbst { to { background-position: 17px 0; } }
  @media (prefers-reduced-motion: reduce) { .bb .bbt .o { animation: none; } .bb .bbt .f { transition: none; } }
`;
