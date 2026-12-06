import type { Hass } from "./types";

const RE = /\{\{\s*(.+?)\s*\}\}/g;

/** Splits "{{ sensor.x.attr | round(1) | unit }}" style expressions into parts, for the editor's value blocks. */
export function parseExpr(expr: string): { entity: string; attribute?: string; filters: string[] } | undefined {
  const [e, ...filters] = expr.split("|").map((s) => s.trim());
  const m = ENTITY.exec(e);
  if (!m) return undefined;
  return { entity: m[1] ?? m[2], attribute: m[3], filters };
}
const ENTITY = /^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/;

/** Entity ids a text template reads. */
export function templateEntities(t: string | undefined, out: Set<string>): void {
  if (!t) return;
  for (const m of t.matchAll(RE)) {
    const [expr] = m[1].split("|");
    const e = ENTITY.exec(expr.trim());
    if (e) out.add(e[1] ?? e[2]);
  }
}

/**
 * Fills {{ sensor.x }} (state), {{ sensor.x.attribute }} and {{ states('sensor.x') }} with live values.
 * Filters: | round(n), | unit (adds the unit), | upper, | lower, | title, | default('text').
 */
export function renderTemplate(t: string, hass: Hass | undefined, escape = false): string {
  const out = (v: unknown) => {
    const s = v === undefined || v === null ? "" : String(v);
    return escape ? s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : s;
  };
  return t.replace(RE, (_all, body: string) => {
    const [expr, ...filters] = body.split("|").map((s) => s.trim());
    const e = ENTITY.exec(expr);
    if (!e) return "";
    const id = e[1] ?? e[2];
    const st = hass?.states?.[id];
    let v: unknown = st ? (e[3] ? st.attributes?.[e[3]] : st.state) : undefined;
    for (const f of filters) {
      const m = /^(\w+)(?:\((.*)\))?$/.exec(f);
      if (!m) continue;
      const arg = (m[2] ?? "").trim().replace(/^['"]|['"]$/g, "");
      if (m[1] === "round") {
        const n = parseFloat(String(v));
        if (isFinite(n)) v = n.toFixed(Math.max(0, Number(arg) || 0));
      } else if (m[1] === "unit") {
        const u = st?.attributes?.unit_of_measurement;
        if (v !== undefined && u) v = `${v}${u === "%" || String(u).startsWith("°") ? "" : " "}${u}`;
      } else if (m[1] === "upper") v = String(v ?? "").toUpperCase();
      else if (m[1] === "lower") v = String(v ?? "").toLowerCase();
      else if (m[1] === "title") v = String(v ?? "").replace(/\b\w/g, (c) => c.toUpperCase());
      else if (m[1] === "default" && (v === undefined || v === "unavailable" || v === "unknown")) v = arg;
    }
    return out(v);
  });
}
