// One meaning = one colour, the same table as the portal's docs/COLORS.md.
export const C = {
  pv: "#facc15", grid: "#3b82f6", exp: "#38bdf8", house: "#2dd4bf", bat: "#a78bfa", ev: "#10b981",
  ok: "#10b981", warn1: "#eab308", warn2: "#f97316", over: "#fb923c",
};

/** Discounted band: green, yellow from 75 %, orange from 90 %, muted orange above the limit. */
export function bandColor(pct: number): string {
  return pct > 100 ? C.over : pct >= 90 ? C.warn2 : pct >= 75 ? C.warn1 : C.ok;
}
