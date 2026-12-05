import type { Condition, Hass } from "./types";

export type MediaMatcher = (query: string) => boolean;
export type Clock = () => Date;

const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

function minutesOf(t: string): number | undefined {
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(t.trim());
  if (!m) return undefined;
  return Number(m[1]) * 60 + Number(m[2]) + (m[3] ? Number(m[3]) / 60 : 0);
}

/** Time window in the browser's local time. after > before means the window crosses midnight. */
function checkTime(c: Condition, now: Date): boolean {
  if (c.weekdays?.length && !c.weekdays.includes(WEEKDAYS[now.getDay()])) return false;
  const cur = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const a = c.after ? minutesOf(c.after) : undefined;
  const b = c.before ? minutesOf(c.before) : undefined;
  if (a !== undefined && b !== undefined && a > b) return cur >= a || cur < b;
  if (a !== undefined && cur < a) return false;
  if (b !== undefined && cur >= b) return false;
  return true;
}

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
export function checkCondition(
  c: Condition,
  hass: Hass,
  matchMedia: MediaMatcher = defaultMatcher,
  clock: Clock = () => new Date(),
): boolean {
  const entity = c.entity_id || c.entity;
  switch (c.condition) {
    case "numeric_state": {
      const raw = readValue(hass, entity, c.attribute);
      const n = Number(raw);
      if (raw === undefined || raw === "" || Number.isNaN(n)) return false;
      const above = threshold(hass, c.above);
      const below = threshold(hass, c.below);
      if (c.above !== undefined && (above === undefined || !(n > above))) return false;
      if (c.below !== undefined && (below === undefined || !(n < below))) return false;
      return true;
    }
    case "screen":
      return c.media_query ? matchMedia(c.media_query) : false;
    case "user":
      return !!hass.user && asList(c.users).includes(hass.user.id);
    case "time":
      return checkTime(c, clock());
    case "location": {
      const uid = hass.user?.id;
      const person = uid
        ? Object.values(hass.states).find((s) => s.entity_id.startsWith("person.") && s.attributes?.user_id === uid)
        : undefined;
      if (!person) return false;
      if (asList(c.locations).includes(person.state)) return true;
      return c.away === true && person.state === "not_home";
    }
    case "and":
      return c.conditions ? checkConditions(c.conditions, hass, matchMedia, clock) : true;
    case "or":
      return c.conditions ? c.conditions.some((x) => checkCondition(x, hass, matchMedia, clock)) : true;
    case "not":
      return c.conditions ? !checkConditions(c.conditions, hass, matchMedia, clock) : true;
    default: {
      // "state", legacy conditions without a type, and anything else, as Home Assistant does.
      const st = entity ? hass.states[entity] : undefined;
      let value = "unknown";
      if (st) {
        if (c.attribute) {
          const a = st.attributes?.[c.attribute];
          value = a === undefined || a === null ? "unknown" : String(a);
        } else value = st.state;
      }
      const target = c.state ?? c.state_not;
      if (target === undefined) return false;
      const list = asList(target);
      // A listed value may be another entity's id; its state counts too.
      for (const v of [...list]) if (hass.states[v]) list.push(hass.states[v].state);
      return c.state !== undefined && c.state !== null ? list.includes(value) : !list.includes(value);
    }
  }
}

/** All conditions must pass. An empty list passes. */
export function checkConditions(
  list: Condition[] | undefined,
  hass: Hass,
  matchMedia: MediaMatcher = defaultMatcher,
  clock: Clock = () => new Date(),
): boolean {
  return (list ?? []).every((c) => checkCondition(c, hass, matchMedia, clock));
}

/** Collects every media query used anywhere in a condition tree, so the card can listen for changes. */
export function collectMediaQueries(list: Condition[] | undefined, out: Set<string> = new Set()): Set<string> {
  for (const c of list ?? []) {
    if (c.condition === "screen" && c.media_query) out.add(c.media_query);
    if (c.conditions) collectMediaQueries(c.conditions, out);
  }
  return out;
}

/** True if any condition in the tree depends on the time of day. */
export function hasTimeCondition(list: Condition[] | undefined): boolean {
  return (list ?? []).some((c) => c.condition === "time" || hasTimeCondition(c.conditions));
}

/**
 * Every entity the conditions read, so the card can skip work when an unrelated entity changes.
 * Returns false when a condition needs the whole state list (location looks through every person).
 */
export function collectEntities(list: Condition[] | undefined, out: Set<string>): boolean {
  for (const c of list ?? []) {
    if (!c) continue;
    if (c.condition === "location") return false;
    for (const e of [c.entity, c.entity_id]) if (typeof e === "string" && e) out.add(e);
    for (const v of [...asList(c.state), ...asList(c.state_not), c.above, c.below])
      if (typeof v === "string" && v.includes(".")) out.add(v);
    if (c.conditions && !collectEntities(c.conditions, out)) return false;
  }
  return true;
}
