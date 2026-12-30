// Line icons of the DABSTRACTER portal and dabstracter.com (dabstracter-portal src/icons.ts): 24×24,
// 1.5 px round strokes, no fill, colour from currentColor. Only the symbols the cards use are copied.
import { html, svg } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";

const ICONS = {
  "sun": `<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>`,
  "home": `<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500M10 20v-6h4v6"/>`,
  "battery": `<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3"/>`,
  "grid-power": `<path d="M8 21l4-18 4 18M6.5 8h11M5.5 13h13M9 21h6"/>`,
  "bolt": `<path d="M13 2.5L5.5 13H11l-1 8.5L17.500 11H12l1-8.500z"/>`,
  "chevron": `<path d="M9 5.5l6.5 6.5L9 18.5"/>`,
  "calendar": `<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>`,
  "receipt": `<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>`,
  "clock": `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  "tag": `<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5z"/><circle cx="8" cy="8.5" r="1.2"/>`,
  "activity": `<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>`,
  "gauge": `<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13.5" r="1"/>`,
  "alert": `<path d="M12 4l9 15.5H3L12 4z"/><path d="M12 10v4"/><path d="M12 17v.01" stroke-width="2.5"/>`,
  "wifi-off": `<path d="M3.5 9.5a12 12 0 0 1 4.5-2.8M13 6.2a12 12 0 0 1 7.5 3.3M6.5 12.5a7.5 7.5 0 0 1 3-1.8M9.5 15.5a3 3 0 0 1 5 0M4 4l16 16"/>`,
  "breaker": `<rect x="7" y="3" width="10" height="18" rx="1.5"/><path d="M12 8v5M10 16.5h4"/>`,
  "cloud": `<path d="M7 18a4.500 4.500 0 0 1 .6-9A5.500 5.500 0 0 1 18 10.500 3.800 3.800 0 0 1 17.500 18H7z"/>`,
  "shield": `<path d="M12 3l7 3v5.2c0 4.3-2.9 7.9-7 9.8-4.1-1.9-7-5.5-7-9.8V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.4"/>`,
  // not from the portal's set: the car of the energy flow drawing (flow_scene.ts), as a small silhouette
  "car": `<g transform="translate(.4 7.900) scale(.232)" style="fill:currentColor;stroke:none"><path fill-rule="evenodd" d="M4,25 Q1.5,18 5,13.5 L12,12.5 C24,5 36,2 48,2 C60,2 67,7 74,12 C84,13 93,15 96,19 Q98,23 96,26 L88,26 A9,9 0 0 0 70,26 L29,26 A9,9 0 0 0 11,26 L4,25 Z M23,12.500 C30,8 37,6 44,6 V12.500 Z M49,6 C56,6.200 61,8.800 65,12.500 H49 Z"/><circle cx="20" cy="26" r="5" style="fill:none;stroke:currentColor;stroke-width:4"/><circle cx="79" cy="26" r="5" style="fill:none;stroke:currentColor;stroke-width:4"/></g>`,
  "charger": `<rect x="5" y="3" width="9" height="18" rx="2"/><path d="M8 7.5h3M9.5 11l-1.5 3h3l-1.5 3"/><path d="M14 9h2.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-2-2.5"/>`,
  "plug": `<path d="M9 2.5v4.5M15 2.5v4.5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v4.5"/>`,
  "power": `<path d="M12 3.500v8"/><path d="M7 6.300a8 8 0 1 0 10 0"/>`,
  "play": `<path d="M8 5.5v13l10-6.5-10-6.5z"/>`,
  "stop": `<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>`,
  "flow": `<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M8 12h4l4-5M12 12l4 5"/>`,
  "chart": `<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-7"/>`,
} as const;

export type IconName = keyof typeof ICONS;

/** Decorative inline icon (class "ico"; size and colour from the surrounding text). */
export function icon(name: IconName, cls = "") {
  return html`<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${unsafeSVG(ICONS[name])}</svg>`;
}

/** The same icon inside an SVG drawing (x, y = top left corner, size in user units). */
export function svgIcon(name: IconName, x: number, y: number, size = 14) {
  return svg`<svg class="ico" x=${x} y=${y} width=${size} height=${size} viewBox="0 0 24 24" aria-hidden="true">${unsafeSVG(ICONS[name])}</svg>`;
}

/** CSS for icon(): add to the card's static styles. */
export const ICON_CSS = `
  .ico { width: 1.2em; height: 1.2em; vertical-align: -0.22em; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: 0 0 auto; }
  .ico.lg { width: 1.6em; height: 1.6em; }
`;
