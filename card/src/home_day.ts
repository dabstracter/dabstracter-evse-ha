// The other DABSTRACTER device of the same home, when Home Assistant has exactly one: the charger's card takes today's
// grid and house energy from the P1 meter, the meter's card shows the car (as the portal does within a home).
type Hass = { states: Record<string, { state: string; attributes: Record<string, any> }>; entities?: Record<string, { entity_id: string; device_id?: string; platform?: string; translation_key?: string }> };

/** The only device that has an entity with this translation key; undefined when there is none or more than one. */
function onlyDevice(hass: Hass, key: string): string | undefined {
  const ids = new Set(Object.values(hass.entities ?? {}).filter((e) => e.platform === "dabstracter" && e.translation_key === key && e.device_id).map((e) => e.device_id!));
  return ids.size === 1 ? [...ids][0] : undefined;
}

function reader(hass: Hass, device: string) {
  return (key: string) => {
    const id = Object.values(hass.entities ?? {}).find((e) => e.device_id === device && e.platform === "dabstracter" && e.translation_key === key && e.entity_id.startsWith("sensor."))?.entity_id;
    const st = id ? hass.states[id] : undefined;
    const v = st && st.state !== "" ? Number(st.state) : NaN;
    return { v: Number.isFinite(v) ? v : null, attrs: st?.attributes ?? {} };
  };
}

export interface MeterDay { gridIn: number | null; gridOut: number | null; house: number | null }

/** Today's Wh of a P1 meter; house = import + own use (integration 0.4.8+), the car included. */
export function meterDay(hass: Hass, device: string): MeterDay {
  const r = reader(hass, device), imp = r("import_today"), exp = r("export_today");
  const own = typeof imp.attrs.own_use === "number" ? imp.attrs.own_use : null;
  return { gridIn: imp.v != null ? imp.v * 1000 : null, gridOut: exp.v != null ? exp.v * 1000 : null,
    house: imp.v != null && own != null ? (imp.v + own) * 1000 : null };
}

export function homeMeterDay(hass: Hass): MeterDay | null {
  const d = onlyDevice(hass, "meter_ok");
  return d ? meterDay(hass, d) : null;
}

/** The home's charger: power (W, null when it does not answer) and today's Wh. */
export function homeCar(hass: Hass): { w: number; day: number | null } | null {
  const d = onlyDevice(hass, "charging_power");
  if (!d) return null;
  const r = reader(hass, d), w = r("charging_power").v, day = r("today_energy").v;
  return w == null ? null : { w: Math.max(0, w), day: day != null ? day * 1000 : null };
}
