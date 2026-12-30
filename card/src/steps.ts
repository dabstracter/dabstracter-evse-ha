// The three steps of a charge in the compact charger card: power -> car -> charging. A lit step is done,
// so it shows at a glance where the charge stands and whether the charge controller still has power.
import { html, nothing } from "lit";
import { icon, type IconName } from "./icons";

export type Tone = "on" | "live" | "bad" | "";
export interface Step { ico: IconName; label: string; value: string; tone: Tone }

export function stepsRow(steps: Step[]) {
  return html`<div class="stps" role="list">${steps.map((x, i) => html`
    ${i ? html`<i class="stl ${x.tone === "on" || x.tone === "live" ? "on" : ""}"></i>` : nothing}
    <div class="dstep ${x.ico} ${x.tone}" role="listitem"><span class="sti">${icon(x.ico)}</span><b>${x.label}</b><span class="stv">${x.value}</span></div>`)}</div>`;
}

export const STEPS_CSS = `
  .stps { display: flex; align-items: flex-start; margin: 14px 0 0; }
  .dstep { width: 76px; flex: none; text-align: center; line-height: 1.25; }
  .sti { display: grid; place-items: center; width: 42px; height: 42px; margin: 0 auto 5px; border-radius: 50%; font-size: 18px; background: rgba(128,128,128,.16); color: var(--secondary-text-color); transition: background .3s, color .3s; }
  .dstep.car .sti { font-size: 28px; }
  .dstep.on .sti, .dstep.live .sti { background: var(--dab-green); color: #04150f; }
  .dstep.live .sti { animation: hpulse 1.6s infinite; }
  .dstep.bad .sti { background: var(--error-color, #ef4444); color: #fff; }
  .dstep b { display: block; font-size: .85rem; }
  .stv { display: block; font-size: .8rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
  .stl { flex: 1; min-width: 4px; height: 3px; margin-top: 20px; border-radius: 2px; background: rgba(128,128,128,.25); transition: background .3s; }
  .stl.on { background: var(--dab-green); }
  @media (prefers-reduced-motion: reduce) { .dstep.live .sti { animation: none; } .sti, .stl { transition: none; } }
`;
