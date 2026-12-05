import { describe, expect, it } from "vitest";
import { bindingValue, resolveBindings } from "../src/bind";
import { computeLayer } from "../src/style";

const hass = {
  states: {
    "sensor.wind": { entity_id: "sensor.wind", state: "50", attributes: { bearing: 270 } },
    "light.lounge": { entity_id: "light.lounge", state: "on", attributes: {} },
    "sensor.dead": { entity_id: "sensor.dead", state: "unavailable", attributes: {} },
  },
};

describe("bindings", () => {
  it("maps a range and clamps", () => {
    expect(bindingValue({ entity: "sensor.wind", min: 0, max: 100, from: 0, to: 360 }, "rotation", hass)).toBe(180);
    expect(bindingValue({ entity: "sensor.wind", min: 0, max: 20, from: 0, to: 1 }, "opacity", hass)).toBe(1);
  });
  it("adds px to lengths when asked", () => {
    expect(bindingValue({ entity: "sensor.wind", min: 0, max: 100, from: 0, to: 200, unit: "px" }, "x", hass)).toBe("100px");
    expect(bindingValue({ entity: "sensor.wind" }, "width", hass)).toBe(50);
  });
  it("reads attributes", () => {
    expect(bindingValue({ entity: "sensor.wind", attribute: "bearing" }, "rotation", hass)).toBe(270);
  });
  it("matches states", () => {
    expect(bindingValue({ entity: "light.lounge", map: { on: "#ff0", off: "#333" } }, "color", hass)).toBe("#ff0");
    expect(bindingValue({ entity: "light.lounge", map: { off: "#333", default: "#999" } }, "color", hass)).toBe("#999");
  });
  it("falls back when not a number", () => {
    expect(bindingValue({ entity: "sensor.dead", min: 0, max: 1, default: 0.5 }, "opacity", hass)).toBe(0.5);
    expect(bindingValue({ entity: "sensor.missing", min: 0, max: 1 }, "opacity", hass)).toBeUndefined();
  });
  it("feeds the layer style", () => {
    const v = computeLayer(
      { card: { type: "x" }, rotation: { entity: "sensor.wind", attribute: "bearing" }, opacity: { entity: "sensor.missing", min: 0, max: 1 } },
      0,
      hass,
    );
    expect(v.style).toContain("rotate(270deg)");
    expect(v.style).not.toContain("opacity");
    expect(resolveBindings({ x: 5 }, hass)).toEqual({ x: 5 });
  });
});
