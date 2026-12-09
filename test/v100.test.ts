import { describe, expect, it } from "vitest";
import { inScene, routeScene } from "../src/layout";
import { resolveSettings, computeLayer } from "../src/style";
import { psdColor, psdFont } from "../src/importfile";

const hass = { states: {} } as never;

describe("Magic Move scenes", () => {
  it("routes scene settings into the scene and keeps the rest on the layer", () => {
    const l = { name: "A", x: 1, y: 2 };
    const p = routeScene(l, { x: 50, name: "B" }, "night");
    expect(p).toEqual({ name: "B", scenes: { night: { x: 50 } } });
    expect(routeScene(l, { x: 50 }, undefined)).toEqual({ x: 50 });
  });
  it("drops an empty scene entry", () => {
    const l = { x: 1, scenes: { night: { x: 5 } } };
    expect(routeScene(l, { x: undefined }, "night")).toEqual({ scenes: undefined });
  });
  it("applies the scene over the layer", () => {
    const l = { x: 1, y: 2, scenes: { night: { x: 9, hidden: true } } };
    expect(inScene(l, "night")).toMatchObject({ x: 9, y: 2, hidden: true });
    expect(resolveSettings(l, hass, undefined, undefined, "night")).toMatchObject({ x: 9, y: 2, hidden: true });
    expect(resolveSettings(l, hass)).toMatchObject({ x: 1 });
  });
  it("fades a layer the scene hides instead of cutting it", () => {
    const l = { x: 1, shape: { type: "rectangle" as const }, scenes: { night: { hidden: true } } };
    const hidden = computeLayer(l, 0, hass, undefined, "fx", { scene: "night" });
    expect(hidden.style).toContain("display: none");
    const fading = computeLayer(l, 0, hass, undefined, "fx", { scene: "night", fadeHidden: true });
    expect(fading.style).not.toContain("display: none");
    expect(fading.style).toContain("opacity: 0");
  });
});

describe("PSD import helpers", () => {
  it("reads colours", () => {
    expect(psdColor({ r: 255, g: 200, b: 0 })).toBe("#ffc800");
    expect(psdColor({ fr: 1, fg: 0, fb: 0.5 })).toBe("#ff0080");
    expect(psdColor(undefined)).toBeUndefined();
  });
  it("splits font names", () => {
    expect(psdFont("Roboto-Bold")).toEqual({ font: "Roboto", weight: 700 });
    expect(psdFont("OpenSans-SemiBold")).toEqual({ font: "Open Sans", weight: 600 });
    expect(psdFont("Inter")).toEqual({ font: "Inter", weight: undefined });
  });
});
