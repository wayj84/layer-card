import { describe, expect, it } from "vitest";
import { checkCondition, checkConditions, collectMediaQueries } from "../src/conditions";
import type { Hass } from "../src/types";

const hass: Hass = {
  states: {
    "light.lounge": { entity_id: "light.lounge", state: "on", attributes: { brightness: 200 } },
    "sensor.temp": { entity_id: "sensor.temp", state: "21.5", attributes: {} },
    "input_number.limit": { entity_id: "input_number.limit", state: "20", attributes: {} },
    "sensor.bad": { entity_id: "sensor.bad", state: "unavailable", attributes: {} },
  },
  user: { id: "u1" },
};
const media = (q: string) => q === "(min-width: 1024px)";

describe("state", () => {
  it("matches a single state or a list", () => {
    expect(checkCondition({ condition: "state", entity: "light.lounge", state: "on" }, hass)).toBe(true);
    expect(checkCondition({ condition: "state", entity: "light.lounge", state: ["off", "on"] }, hass)).toBe(true);
    expect(checkCondition({ condition: "state", entity: "light.lounge", state: "off" }, hass)).toBe(false);
  });
  it("supports state_not and missing entities", () => {
    expect(checkCondition({ condition: "state", entity: "light.lounge", state_not: "off" }, hass)).toBe(true);
    expect(checkCondition({ condition: "state", entity: "light.missing", state: "on" }, hass)).toBe(false);
  });
  it("reads attributes", () => {
    expect(checkCondition({ condition: "state", entity: "light.lounge", attribute: "brightness", state: 200 }, hass)).toBe(true);
  });
  it("treats a legacy condition without a type as state", () => {
    expect(checkCondition({ entity: "light.lounge", state: "on" }, hass)).toBe(true);
  });
});

describe("numeric_state", () => {
  it("compares above and below", () => {
    expect(checkCondition({ condition: "numeric_state", entity: "sensor.temp", above: 20, below: 22 }, hass)).toBe(true);
    expect(checkCondition({ condition: "numeric_state", entity: "sensor.temp", above: 22 }, hass)).toBe(false);
  });
  it("accepts an entity id as threshold", () => {
    expect(checkCondition({ condition: "numeric_state", entity: "sensor.temp", above: "input_number.limit" }, hass)).toBe(true);
  });
  it("fails on non-numeric states", () => {
    expect(checkCondition({ condition: "numeric_state", entity: "sensor.bad", above: 0 }, hass)).toBe(false);
  });
});

describe("screen, user and logic", () => {
  it("uses the media matcher", () => {
    expect(checkCondition({ condition: "screen", media_query: "(min-width: 1024px)" }, hass, media)).toBe(true);
    expect(checkCondition({ condition: "screen", media_query: "(max-width: 600px)" }, hass, media)).toBe(false);
  });
  it("checks the user", () => {
    expect(checkCondition({ condition: "user", users: ["u1", "u2"] }, hass)).toBe(true);
    expect(checkCondition({ condition: "user", users: ["u2"] }, hass)).toBe(false);
  });
  it("combines with and, or, not", () => {
    const on = { condition: "state" as const, entity: "light.lounge", state: "on" };
    const off = { condition: "state" as const, entity: "light.lounge", state: "off" };
    expect(checkCondition({ condition: "and", conditions: [on, off] }, hass)).toBe(false);
    expect(checkCondition({ condition: "or", conditions: [on, off] }, hass)).toBe(true);
    expect(checkCondition({ condition: "not", conditions: [off] }, hass)).toBe(true);
  });
  it("passes an empty list and fails unknown types", () => {
    expect(checkConditions([], hass)).toBe(true);
    expect(checkConditions(undefined, hass)).toBe(true);
    expect(checkCondition({ condition: "view_columns" } as never, hass)).toBe(false);
  });
  it("checks time windows and weekdays", () => {
    const at = (iso: string) => () => new Date(iso);
    // 2026-12-05 is a Saturday
    expect(checkCondition({ condition: "time", after: "08:00", before: "17:00" }, hass, media, at("2026-12-05T12:00:00"))).toBe(true);
    expect(checkCondition({ condition: "time", after: "08:00", before: "17:00" }, hass, media, at("2026-12-05T18:00:00"))).toBe(false);
    expect(checkCondition({ condition: "time", after: "22:00", before: "06:00" }, hass, media, at("2026-12-05T23:30:00"))).toBe(true);
    expect(checkCondition({ condition: "time", weekdays: ["mon", "tue"] }, hass, media, at("2026-12-05T12:00:00"))).toBe(false);
    expect(checkCondition({ condition: "time", weekdays: ["sat"] }, hass, media, at("2026-12-05T12:00:00"))).toBe(true);
  });
  it("checks the user's location", () => {
    const h: Hass = { ...hass, states: { ...hass.states, "person.w": { entity_id: "person.w", state: "home", attributes: { user_id: "u1" } } } };
    expect(checkCondition({ condition: "location", locations: ["home"] }, h)).toBe(true);
    expect(checkCondition({ condition: "location", locations: ["work"] }, h)).toBe(false);
  });
  it("accepts entity_id and entity-valued states", () => {
    expect(checkCondition({ condition: "state", entity_id: "light.lounge", state: "on" }, hass)).toBe(true);
  });
  it("collects nested media queries", () => {
    const q = collectMediaQueries([
      { condition: "or", conditions: [{ condition: "screen", media_query: "(a)" }] },
      { condition: "screen", media_query: "(b)" },
    ]);
    expect([...q].sort()).toEqual(["(a)", "(b)"]);
  });
});

import { collectEntities } from "../src/conditions";
describe("collectEntities", () => {
  it("finds entities in nested conditions and entity-valued states", () => {
    const out = new Set<string>();
    expect(collectEntities([{ condition: "or", conditions: [{ condition: "state", entity: "light.a", state: "input_select.mode" }, { condition: "numeric_state", entity: "sensor.t", above: "input_number.min" }] }], out)).toBe(true);
    expect([...out].sort()).toEqual(["input_number.min", "input_select.mode", "light.a", "sensor.t"]);
  });
  it("gives up on location", () => {
    expect(collectEntities([{ condition: "location", locations: ["home"] }], new Set())).toBe(false);
  });
});

describe("device conditions", () => {
  const hass = {
    states: {
      "media_player.spotifyplus_w": { entity_id: "media_player.spotifyplus_w", state: "playing", attributes: {} },
      "binary_sensor.hall": { entity_id: "binary_sensor.hall", state: "off", attributes: {} },
      "cover.blind": { entity_id: "cover.blind", state: "open", attributes: { current_position: 60 } },
    },
    entities: {
      "media_player.spotifyplus_w": { entity_id: "media_player.spotifyplus_w", device_id: "dev1" },
      "binary_sensor.hall": { entity_id: "binary_sensor.hall", id: "reg2", device_id: "dev2" },
      "cover.blind": { entity_id: "cover.blind", device_id: "dev3" },
    },
  } as never;
  const dev = (x: Record<string, unknown>) => ({ condition: "device", ...x }) as never;
  it("finds the entity by device and domain and checks its state", () => {
    expect(checkCondition(dev({ device_id: "dev1", domain: "media_player", entity_id: "abc", type: "is_playing" }), hass)).toBe(true);
    expect(checkCondition(dev({ device_id: "dev1", domain: "media_player", entity_id: "abc", type: "is_paused" }), hass)).toBe(false);
    expect(checkCondition(dev({ device_id: "dev1", domain: "media_player", entity_id: "abc", type: "is_not_playing" }), hass)).toBe(false);
  });
  it("binary sensors, registry ids and positions", () => {
    expect(checkCondition(dev({ device_id: "dev2", domain: "binary_sensor", entity_id: "reg2", type: "is_no_motion" }), hass)).toBe(true);
    expect(checkCondition(dev({ device_id: "dev2", domain: "binary_sensor", entity_id: "reg2", type: "is_motion" }), hass)).toBe(false);
    expect(checkCondition(dev({ device_id: "dev3", domain: "cover", entity_id: "x", type: "is_position", above: 50 }), hass)).toBe(true);
    expect(checkCondition(dev({ device_id: "dev3", domain: "cover", entity_id: "x", type: "is_open" }), hass)).toBe(true);
  });
});

describe("sun, zone, location target and template conditions", () => {
  const now = new Date(2026, 11, 6, 20, 0); // 8 pm local
  const at = (h: number, m = 0, dayOffset = 0) => new Date(2026, 11, 6 + dayOffset, h, m).toISOString();
  const hass = {
    user: { id: "u1" },
    states: {
      "sun.sun": { entity_id: "sun.sun", state: "below_horizon", attributes: { next_rising: at(5, 50, 1), next_setting: at(20, 15, 1) } },
      "person.wayne": { entity_id: "person.wayne", state: "Work", attributes: { user_id: "u1", latitude: -34.9, longitude: 138.6 } },
      "zone.work": { entity_id: "zone.work", state: "1", attributes: { friendly_name: "Work", latitude: -34.9001, longitude: 138.6001, radius: 100 } },
      "zone.home": { entity_id: "zone.home", state: "0", attributes: { friendly_name: "Home", latitude: -35, longitude: 138, radius: 100 } },
    },
    entities: { "zone.work": { entity_id: "zone.work", area_id: "city" }, "zone.home": { entity_id: "zone.home", area_id: "house" } },
    areas: { city: { floor_id: "f1" }, house: {} },
  } as never;
  const clock = () => now;
  const ok = (c: Record<string, unknown>) => checkCondition(c as never, hass, undefined, clock);
  it("sun: after sunset and before sunrise with offsets", () => {
    // Sunset today was ~20:15 (next one tomorrow), so at 20:00 it hasn't set yet.
    expect(ok({ condition: "sun", after: "sunset" })).toBe(false);
    expect(ok({ condition: "sun", after: "sunset", after_offset: "-00:30:00" })).toBe(true);
    expect(ok({ condition: "sun", after: "sunrise" })).toBe(true);
    expect(ok({ condition: "sun", before: "sunset" })).toBe(true);
  });
  it("zone: by reported zone or position", () => {
    expect(ok({ condition: "zone", entity_id: "person.wayne", zone: "zone.work" })).toBe(true);
    expect(ok({ condition: "zone", entity_id: "person.wayne", zone: ["zone.home"] })).toBe(false);
  });
  it("location with a target of zones, areas or floors", () => {
    expect(ok({ condition: "location", target: { entity_id: "zone.work" } })).toBe(true);
    expect(ok({ condition: "location", target: { floor_id: "f1" }, match_mode: "active_zone" })).toBe(true);
    expect(ok({ condition: "location", target: { area_id: "house" } })).toBe(false);
  });
  it("template conditions wait for Home Assistant's answer", () => {
    let cb: ((m: { result: unknown }) => void) | undefined;
    const h = { states: {}, connection: { subscribeMessage: (f: typeof cb) => ((cb = f), Promise.resolve()) } } as never;
    const c = { condition: "template", value_template: "{{ is_state('x', 'on') }}" } as never;
    expect(checkCondition(c, h)).toBe(false);
    cb!({ result: true });
    expect(checkCondition(c, h)).toBe(true);
  });
});
