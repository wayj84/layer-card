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
    expect(checkCondition({ condition: "time" } as never, hass)).toBe(false);
  });
  it("collects nested media queries", () => {
    const q = collectMediaQueries([
      { condition: "or", conditions: [{ condition: "screen", media_query: "(a)" }] },
      { condition: "screen", media_query: "(b)" },
    ]);
    expect([...q].sort()).toEqual(["(a)", "(b)"]);
  });
});
