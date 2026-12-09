import type { Hass } from "./types";

const RE = /\{\{\s*(.+?)\s*\}\}/g;

/** Splits "{{ sensor.x.attr | round(1) | unit }}" style expressions into parts, for the editor's value blocks. */
export function parseExpr(expr: string): { entity: string; attribute?: string; filters: string[] } | undefined {
  const [e, ...filters] = splitFilters(expr);
  const m = ENTITY.exec(e);
  if (!m) return undefined;
  return { entity: m[1] ?? m[2], attribute: m[3], filters };
}
const ENTITY = /^(?:states\(\s*['"]([a-z_]+\.[\w]+)['"]\s*\)|([a-z_]+\.[\w]+)(?:\.([\w]+))?)$/;
const FILTER = /^(\w+)(?:\((.*)\))?$/;
const FILTERS = new Set([
  "round", "unit", "upper", "lower", "title", "default", "ago", "time", "date", "datetime", "number",
  "multiply", "divide", "add", "subtract", "abs", "map", "replace",
]);

/** Splits on | outside quotes and brackets. */
function splitFilters(expr: string): string[] {
  const out: string[] = [];
  let cur = "";
  let q = "";
  let depth = 0;
  for (const ch of expr) {
    if (q) {
      if (ch === q) q = "";
    } else if (ch === "'" || ch === '"') q = ch;
    else if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === "|" && depth === 0) {
      out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  out.push(cur.trim());
  return out;
}

/** True when the card can work out the expression itself; otherwise Home Assistant does. */
function ownExpr(body: string): boolean {
  const [e, ...filters] = splitFilters(body);
  if (e !== "now" && !ENTITY.test(e)) return false;
  return filters.every((f) => {
    const m = FILTER.exec(f);
    return !!m && FILTERS.has(m[1]);
  });
}

/** Entity ids a text template reads. */
export function templateEntities(t: string | undefined, out: Set<string>): void {
  if (!t) return;
  for (const m of t.matchAll(RE)) {
    const [expr] = splitFilters(m[1]);
    const e = ENTITY.exec(expr.trim());
    if (e) out.add(e[1] ?? e[2]);
  }
}

/** True when the text shows the time or how long ago something happened, so it needs redrawing as time passes. */
export function templateTimed(t: string | undefined): boolean {
  if (!t) return false;
  for (const m of t.matchAll(RE)) {
    const [e, ...f] = splitFilters(m[1]);
    if (e === "now" || f.some((x) => /^ago\b/.test(x))) return true;
  }
  return false;
}

// ---------- Home Assistant templates ----------

/** Templates the card can't work out itself (full Jinja) are rendered by Home Assistant and kept up to date. */
const remote = new Map<string, string | undefined>();
export const REMOTE_TEMPLATE_EVENT = "layer-card-template";

function viaHa(tpl: string, hass: Hass | undefined): string {
  if (!remote.has(tpl)) {
    remote.set(tpl, undefined);
    const conn = (hass as { connection?: { subscribeMessage?: (cb: (m: { result?: unknown }) => void, msg: unknown) => Promise<unknown> } } | undefined)
      ?.connection;
    const p = conn?.subscribeMessage?.(
      (m) => {
        if (!m || !("result" in m)) return;
        const v = m.result === null || m.result === undefined ? "" : String(m.result);
        if (remote.get(tpl) !== v) {
          remote.set(tpl, v);
          if (typeof window !== "undefined") window.dispatchEvent(new Event(REMOTE_TEMPLATE_EVENT));
        }
      },
      { type: "render_template", template: tpl },
    );
    if (p) p.catch(() => remote.delete(tpl));
    else remote.delete(tpl);
  }
  return remote.get(tpl) ?? "";
}

// ---------- formatting ----------

function lang(hass: Hass | undefined): string | undefined {
  const l = (hass?.locale as { language?: string } | undefined)?.language ?? (hass?.language as string | undefined);
  return l || undefined;
}

function toDate(v: unknown): Date | undefined {
  if (v instanceof Date) return v;
  if (typeof v === "number") return new Date(v > 1e12 ? v : v * 1000);
  const s = String(v ?? "").trim();
  if (!s) return undefined;
  if (/^\d+(\.\d+)?$/.test(s)) return toDate(Number(s));
  const d = new Date(s);
  return isNaN(d.getTime()) ? undefined : d;
}

function ago(d: Date, l: string | undefined): string {
  const secs = (d.getTime() - Date.now()) / 1000;
  const abs = Math.abs(secs);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [["second", 1], ["minute", 60], ["hour", 3600], ["day", 86400], ["week", 604800], ["month", 2629800], ["year", 31557600]];
  let unit = units[0];
  for (const u of units) if (abs >= u[1]) unit = u;
  if (abs < 45) return new Intl.RelativeTimeFormat(l, { numeric: "auto" }).format(0, "second");
  return new Intl.RelativeTimeFormat(l, { numeric: "auto" }).format(Math.round(secs / unit[1]), unit[0]);
}

function args(arg: string): string[] {
  return arg ? splitArgs(arg).map((a) => a.trim().replace(/^['"]|['"]$/g, "")) : [];
}

function splitArgs(s: string): string[] {
  const out: string[] = [];
  let cur = "";
  let q = "";
  for (const ch of s) {
    if (q) {
      if (ch === q) q = "";
    } else if (ch === "'" || ch === '"') q = ch;
    else if (ch === ",") {
      out.push(cur);
      cur = "";
      continue;
    }
    cur += ch;
  }
  out.push(cur);
  return out;
}

/**
 * Fills {{ sensor.x }} (state), {{ sensor.x.attribute }}, {{ sensor.x.last_changed }} and {{ states('sensor.x') }}
 * with live values, and {{ now }} with the time. Filters:
 * - | round(n), | number (local digits) or number(n), | unit, | upper, | lower, | title, | default('text')
 * - | ago ("5 minutes ago"), | time, | date, | datetime (each with 'short', 'medium' or 'long')
 * - | multiply(n), | divide(n), | add(n), | subtract(n), | abs
 * - | map('on', 'Open', 'off', 'Closed') swaps values, | replace('a', 'b')
 * Anything else, and text with {% %} blocks, is Home Assistant's own template language and is worked out by Home
 * Assistant, so any template that works there works here.
 */
export function renderTemplate(t: string, hass: Hass | undefined, escape = false): string {
  const out = (v: unknown) => {
    const s = v === undefined || v === null ? "" : String(v);
    return escape ? s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : s;
  };
  if (t.includes("{%") || t.includes("{#")) return viaHa(t, hass);
  const l = lang(hass);
  return t.replace(RE, (_all, body: string) => {
    if (!ownExpr(body)) return out(viaHa(`{{ ${body} }}`, hass));
    const [expr, ...filters] = splitFilters(body);
    let st: { state: string; attributes?: Record<string, unknown>; last_changed?: string; last_updated?: string } | undefined;
    let v: unknown;
    if (expr === "now") v = new Date();
    else {
      const e = ENTITY.exec(expr)!;
      const id = e[1] ?? e[2];
      st = hass?.states?.[id] as typeof st;
      const a = e[3];
      v = !st ? undefined : !a || a === "state" ? st.state : a === "last_changed" || a === "last_updated" ? st[a] : st.attributes?.[a];
    }
    for (const f of filters) {
      const m = FILTER.exec(f);
      if (!m) continue;
      const arg = (m[2] ?? "").trim();
      const [a0, a1] = args(arg);
      const n = parseFloat(String(v));
      switch (m[1]) {
        case "round":
          if (isFinite(n)) v = n.toFixed(Math.max(0, Number(a0) || 0));
          break;
        case "number":
          if (isFinite(n)) {
            const d = a0 === undefined || a0 === "" ? undefined : Math.max(0, Number(a0) || 0);
            v = new Intl.NumberFormat(l, d === undefined ? {} : { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
          }
          break;
        case "unit": {
          const u = st?.attributes?.unit_of_measurement;
          if (v !== undefined && u) v = `${v}${u === "%" || String(u).startsWith("°") ? "" : " "}${u}`;
          break;
        }
        case "upper":
          v = String(v ?? "").toUpperCase();
          break;
        case "lower":
          v = String(v ?? "").toLowerCase();
          break;
        case "title":
          v = String(v ?? "").replace(/\b\w/g, (c) => c.toUpperCase());
          break;
        case "default":
          if (v === undefined || v === null || v === "" || v === "unavailable" || v === "unknown") v = a0 ?? "";
          break;
        case "ago": {
          const d = toDate(v);
          if (d) v = ago(d, l);
          break;
        }
        case "time":
        case "date":
        case "datetime": {
          const d = toDate(v);
          if (!d) break;
          const style = (["short", "medium", "long", "full"].includes(a0 ?? "") ? a0 : m[1] === "time" ? "short" : "medium") as "short";
          v = new Intl.DateTimeFormat(l, m[1] === "time" ? { timeStyle: style } : m[1] === "date" ? { dateStyle: style } : { dateStyle: style, timeStyle: "short" }).format(d);
          break;
        }
        case "multiply":
          if (isFinite(n)) v = n * Number(a0);
          break;
        case "divide":
          if (isFinite(n) && Number(a0)) v = n / Number(a0);
          break;
        case "add":
          if (isFinite(n)) v = n + Number(a0);
          break;
        case "subtract":
          if (isFinite(n)) v = n - Number(a0);
          break;
        case "abs":
          if (isFinite(n)) v = Math.abs(n);
          break;
        case "map": {
          const list = args(arg);
          const s = String(v ?? "");
          let hit: string | undefined;
          for (let k = 0; k + 1 < list.length; k += 2) if (list[k] === s) hit = list[k + 1];
          if (hit === undefined && list.length % 2 === 1) hit = list[list.length - 1];
          if (hit !== undefined) v = hit;
          break;
        }
        case "replace":
          if (a0 !== undefined) v = String(v ?? "").split(a0).join(a1 ?? "");
          break;
      }
    }
    return out(v);
  });
}
