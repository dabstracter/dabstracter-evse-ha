// The bar view of the energy flow and the Bar / Diagram switch of both cards, the same as on the portal
// (dabstracter-portal src/flow_bar.ts): what comes in above, what uses it below, on one common scale.
import { html, nothing } from "lit";
import { C } from "./colors";
import { icon, type IconName } from "./icons";
import type { FlowPower } from "./flow_scene";

export type FlowView = "bar" | "diagram";

const T: Record<string, Record<string, string>> = {
  en: { bar: "Bar", diagram: "Diagram", in: "In", out: "Out", pv: "Solar", dis: "Battery discharge", chg: "Battery charge", gin: "From grid",
    gout: "Export", house: "House", houseEv: "House (without car)", ev: "Car", sum: "total use {w}", bat: "Battery", cost: "{p} Ft/kWh · ~{c} Ft/h" },
  hu: { bar: "Sáv", diagram: "Diagram", in: "Be", out: "Ki", pv: "Napelem", dis: "Akku kisütés", chg: "Akku töltés", gin: "Hálózatból",
    gout: "Betáplálás", house: "Ház", houseEv: "Ház (autó nélkül)", ev: "Autó", sum: "össz. fogyasztás {w}", bat: "Akku", cost: "{p} Ft/kWh · ~{c} Ft/óra" },
};
const tr = (lang: string, k: string) => (T[lang] ?? T.en)[k];

export interface FlowPart { w: number; c: string; ic: IconName | null; label: string }

/** The non-zero sources and consumers, in the portal's order. */
export function flowParts(P: FlowPower, lang: string): { src: FlowPart[]; dst: FlowPart[] } {
  const pos = (v: number | null) => Math.max(0, v ?? 0), neg = (v: number | null) => Math.max(0, -(v ?? 0));
  const ev = pos(P.ev), house = P.house != null ? pos(P.house) : Math.max(0, (P.grid ?? 0) + pos(P.pv) + (P.bat ?? 0) - ev);
  const soc = P.soc != null ? ` (${Math.round(P.soc)} %)` : "";
  const part = (w: number, c: string, ic: IconName | null, k: string, x = ""): FlowPart => ({ w, c, ic, label: tr(lang, k) + x });
  const some = (a: FlowPart[]) => a.filter((x) => x.w >= 5);
  return {
    src: some([part(pos(P.pv), C.pv, "sun", "pv"), part(pos(P.bat), C.bat, "battery", "dis", soc), part(pos(P.grid), C.grid, "grid-power", "gin")]),
    dst: some([part(house, C.house, "home", P.ev != null ? "houseEv" : "house"), part(ev, C.ev, "car", "ev"),
      part(neg(P.bat), C.bat, "battery", "chg", soc), part(neg(P.grid), C.exp, null, "gout")]),
  };
}

export function flowSwitch(view: FlowView, lang: string, set: (v: FlowView) => void) {
  return html`<div class="flseg">${(["bar", "diagram"] as const).map((v) => html`<button class="${view === v ? "on" : ""}" aria-pressed=${view === v ? "true" : "false"}
    @click=${() => set(v)}>${tr(lang, v)}</button>`)}</div>`;
}

export function flowBars(P: FlowPower, lang: string, loc: string, price: number | null, stale = false) {
  const kw = (w: number) => (w >= 1000 ? `${(w / 1000).toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kW` : `${Math.round(w)} W`);
  const { src, dst } = flowParts(P, lang);
  const sum = (a: FlowPart[]) => a.reduce((s, x) => s + x.w, 0);
  const scale = Math.max(sum(src), sum(dst), 1);
  const brk = (parts: FlowPart[], top: boolean) => html`<div class="flbr ${top ? "top" : "bot"}">${parts.map((x) => {
    const f = x.w / scale, line = html`<i></i>`;
    const lab = html`<span>${f > 0.055 ? (x.ic ? icon(x.ic) : "↗") : nothing}${f > 0.22 ? ` ${kw(x.w)}` : ""}</span>`;
    return html`<div class="bk" title="${x.label}: ${kw(x.w)}" style="width:${(100 * f).toFixed(2)}%;color:${x.c}">${top ? html`${lab}${line}` : html`${line}${lab}`}</div>`;
  })}</div>`;
  const gin = Math.max(0, P.grid ?? 0);
  const foot = [tr(lang, "sum").replace("{w}", kw(sum(dst)))];
  if (P.soc != null) foot.push(`${tr(lang, "bat")} ${Math.round(P.soc)} %`);
  if (price != null && gin >= 10) foot.push(tr(lang, "cost").replace("{p}", price.toLocaleString(loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }))
    .replace("{c}", Math.round((price * gin) / 1000).toLocaleString(loc)));
  return html`<div class=${stale ? "flstale" : ""}>
    <div class="flrow"><span class="fk">${tr(lang, "in")}</span>${brk(src, true)}</div>
    <div class="flrow"><span></span><div class="flbar">${src.map((x) => html`<i title="${x.label}: ${kw(x.w)}"
      style="width:${((100 * x.w) / scale).toFixed(2)}%;background:${x.c}"><span>${x.w / scale > 0.2 ? kw(x.w) : ""}</span></i>`)}</div></div>
    <div class="flrow"><span class="fk">${tr(lang, "out")}</span>${brk(dst, false)}</div>
    <p class="flsum">${foot.join(" · ")}</p></div>`;
}

export const FLOW_BAR_CSS = `
  .flseg { display: inline-flex; gap: 3px; padding: 3px; border-radius: 10px; border: 1px solid var(--divider-color); }
  .flseg button { border: 0; background: none; color: var(--primary-text-color); font: inherit; font-size: .8rem; font-weight: 700; padding: 5px 12px; border-radius: 7px; cursor: pointer; min-height: 32px; touch-action: manipulation; }
  .flseg button.on { background: var(--dab-accent); color: var(--text-primary-color, #05131f); }
  .flrow { display: grid; grid-template-columns: 26px 1fr; align-items: center; gap: 6px; }
  .flrow .fk { font-size: .72rem; font-weight: 800; color: var(--secondary-text-color); letter-spacing: .04em; text-transform: uppercase; }
  .flbar { display: flex; height: 40px; border-radius: 12px; overflow: hidden; background: rgba(128,128,128,.12); }
  .flbar i { position: relative; display: flex; align-items: center; justify-content: center; font-style: normal; font-size: .85rem; font-weight: 800; color: #05131f; white-space: nowrap; overflow: hidden; transition: width .5s; min-width: 0; }
  .flbar i::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(115deg, rgba(255,255,255,0) 0 14px, rgba(255,255,255,.22) 14px 22px); background-size: 200% 100%; animation: flstripe 2.2s linear infinite; }
  .flbar i span { position: relative; z-index: 1; font-variant-numeric: tabular-nums; }
  @keyframes flstripe { from { background-position: 0 0; } to { background-position: -48px 0; } }
  .flbr { display: flex; min-height: 34px; min-width: 0; }
  .flbr .bk { display: flex; flex-direction: column; min-width: 0; padding: 0 2px; box-sizing: border-box; transition: width .5s; }
  .flbr.top .bk { justify-content: flex-end; }
  .flbr .bk i { display: block; height: 8px; border: 2px solid; border-radius: 6px 6px 0 0; border-bottom: 0; }
  .flbr.bot .bk i { border-radius: 0 0 6px 6px; border-bottom: 2px solid; border-top: 0; }
  .flbr .bk span { font-size: .8rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-align: center; padding: 2px 0; font-variant-numeric: tabular-nums; }
  .flsum { text-align: center; font-size: .8rem; color: var(--secondary-text-color); margin: 6px 0 0; }
  .flstale { opacity: .45; filter: grayscale(.7); }
  .flstale .flbar i::after { animation: none; }
  @media (prefers-reduced-motion: reduce) { .flbar i::after { animation: none; } }
`;
