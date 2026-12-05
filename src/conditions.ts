import type { Condition, Hass } from "./types";

export type MediaMatcher = (query: string) => boolean;

const defaultMatcher: MediaMatcher = (q) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(q).matches
    : false;

function asList(v: unknown): string[] {
  if (v === undefined || v === null) return [];
  return (Array.isArray(v) ? v : [v]).map((x) => String(x));
}

function readValue(hass: Hass, entity: string | undefined, attribute?: string): string | undefined {
  if (!entity) return undefined;
  const st = hass.states[entity];
  if (!st) return undefined;
  if (attribute) {
    const a = st.attributes?.[attribute];
    return a === undefined || a === null ? undefined : String(a);
  }
  return st.state;
}

/** A threshold may be a number or another entity's id (as in Home Assistant). */
function threshold(hass: Hass, v: number | string | undefined): number | undefined {
  if (v === undefined || v === null || v === "") return undefined;
  if (typeof v === "number") return v;
  const n = Number(v);
  if (!Number.isNaN(n)) return n;
  const s = hass.states[v]?.state;
  const sn = Number(s);
  return s === undefined || Number.isNaN(sn) ? undefined : sn;
}

/** Evaluates one condition. Unknown condition types fail closed (false). */
export function checkCondition(c: Condition, hass: Hass, matchMedia: MediaMatcher = defaultMatcher): boolean {
  const type = c.condition ?? (c.entity ? "state" : undefined);
  switch (type) {
    case "state": {
      const value = readValue(hass, c.entity, c.attribute);
      if (c.state !== undefined) return value !== undefined && asList(c.state).includes(value);
      if (c.state_not !== undefined) return !asList(c.state_not).includes(value ?? "");
      return false;
    }
    case "numeric_state": {
      const raw = readValue(hass, c.entity, c.attribute);
      const n = Number(raw);
      if (raw === undefined || raw === "" || Number.isNaN(n)) return false;
      const above = threshold(hass, c.above);
      const below = threshold(hass, c.below);
      if (c.above !== undefined && (above === undefined || !(n > above))) return false;
      if (c.below !== undefined && (below === undefined || !(n < below))) return false;
      return true;
    }
    case "screen":
      return c.media_query ? matchMedia(c.media_query) : true;
    case "user":
      return !!hass.user && asList(c.users).includes(hass.user.id);
    case "and":
      return checkConditions(c.conditions ?? [], hass, matchMedia);
    case "or":
      return (c.conditions ?? []).some((x) => checkCondition(x, hass, matchMedia));
    case "not":
      return !checkConditions(c.conditions ?? [], hass, matchMedia);
    default:
      return false;
  }
}

/** All conditions must pass. An empty list passes. */
export function checkConditions(list: Condition[] | undefined, hass: Hass, matchMedia: MediaMatcher = defaultMatcher): boolean {
  return (list ?? []).every((c) => checkCondition(c, hass, matchMedia));
}

/** Collects every media query used anywhere in a condition tree, so the card can listen for changes. */
export function collectMediaQueries(list: Condition[] | undefined, out: Set<string> = new Set()): Set<string> {
  for (const c of list ?? []) {
    if (c.condition === "screen" && c.media_query) out.add(c.media_query);
    if (c.conditions) collectMediaQueries(c.conditions, out);
  }
  return out;
}
