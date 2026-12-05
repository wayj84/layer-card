import { describe, expect, it } from "vitest";
import { backgroundOf, computeLayer, layerStyle, resolveSettings } from "../src/style";
import type { Hass, LayerConfig } from "../src/types";

const hass = (state: string): Hass => ({
  states: { "light.lounge": { entity_id: "light.lounge", state, attributes: {} } },
});

const layer: LayerConfig = {
  card: { type: "tile", entity: "light.lounge" },
  x: 62, y: "40%", width: "180px", height: "auto",
  opacity: 0.9,
  overrides: [
    { conditions: [{ condition: "state", entity: "light.lounge", state: "off" }], set: { opacity: 0.4, blur: 2 } },
    { conditions: [{ condition: "state", entity: "light.lounge", state_not: "on" }], set: { opacity: 0.1, rotation: 10 } },
  ],
};

describe("resolveSettings", () => {
  it("keeps base settings when no rule matches", () => {
    expect(resolveSettings(layer, hass("on")).opacity).toBe(0.9);
  });
  it("first matching rule wins per setting; later rules fill the rest", () => {
    const s = resolveSettings(layer, hass("off"));
    expect(s.opacity).toBe(0.4);
    expect(s.blur).toBe(2);
    expect(s.rotation).toBe(10);
  });
});

describe("layerStyle", () => {
  it("positions with mixed units", () => {
    const css = layerStyle({ x: 62, y: "40%", width: "180px" }, true, 2);
    expect(css).toContain("left: 62%");
    expect(css).toContain("top: 40%");
    expect(css).toContain("width: 180px");
    expect(css).toContain("height: auto");
    expect(css).toContain("z-index: 2");
  });
  it("builds effects", () => {
    const css = layerStyle({ rotation: 15, opacity: 2, blur: 3, shadow: { y: 4, blur: 10, color: "red" }, backdrop_blur: "6px" }, true, 1);
    expect(css).toContain("transform: rotate(15deg)");
    expect(css).toContain("opacity: 1");
    expect(css).toContain("filter: blur(3px) drop-shadow(0px 4px 10px red)");
    expect(css).toContain("backdrop-filter: blur(6px)");
  });
  it("makes the child card transparent", () => {
    const css = layerStyle({ background: "transparent" }, true, 1);
    expect(css).toContain("--ha-card-background: transparent");
    expect(css).toContain("--ha-card-box-shadow: none");
  });
  it("hides and disables taps", () => {
    expect(layerStyle({}, false, 1)).toContain("display: none");
    expect(layerStyle({ hidden: true }, true, 1)).toContain("display: none");
    expect(layerStyle({ interactive: false }, true, 1)).toContain("pointer-events: none");
  });
});

describe("colour and tint", () => {
  it("sets text and icon colour variables", () => {
    const css = layerStyle({ color: "#ffd600" }, true, 1);
    expect(css).toContain("--primary-text-color: #ffd600");
    expect(css).toContain("--state-icon-color: #ffd600");
  });
  it("puts the tint filter before blur and shadow", () => {
    const css = layerStyle({ tint: "yellow", blur: 2, shadow: { y: 2 } }, true, 1, "lc-fx-0");
    expect(css).toMatch(/filter: url\(#lc-fx-0-0\) blur\(2px\) drop-shadow/);
  });
  it("lets overrides change the tint", () => {
    const s = resolveSettings({ card: { type: "x" }, tint: "red", overrides: [{ conditions: [], set: { tint: "blue" } }] }, hass("on"));
    expect(s.tint).toBe("blue");
  });
});

describe("computeLayer", () => {
  it("applies visibility conditions", () => {
    const l: LayerConfig = { card: { type: "x" }, visibility: [{ condition: "state", entity: "light.lounge", state: "on" }] };
    expect(computeLayer(l, 0, hass("on")).visible).toBe(true);
    expect(computeLayer(l, 0, hass("off")).visible).toBe(false);
  });
});

import { maskCss } from "../src/style";
describe("shape and blending", () => {
  it("adds radius, blend mode and masks", () => {
    const st = layerStyle({ radius: 12, blend_mode: "multiply", mask: { type: "linear", angle: 90, start: 40, end: 90 } }, true, 1);
    expect(st).toContain("border-radius: 12px");
    expect(st).toContain("--ha-card-border-radius: 12px");
    expect(st).toContain("mix-blend-mode: multiply");
    expect(st).toContain("mask-image: linear-gradient(90deg, #000 40%, transparent 90%)");
  });
  it("inverts and cuts shapes", () => {
    expect(maskCss({ type: "radial", invert: true })[0][1]).toBe("radial-gradient(closest-side, transparent 50%, #000 100%)");
    expect(maskCss({ type: "circle" })).toEqual([["clip-path", "circle(50% at 50% 50%)"]]);
    expect(maskCss({ type: "image" })).toEqual([]);
  });
});

import { gradientCss, shapePoints } from "../src/shape";
describe("shapes", () => {
  it("builds gradients", () => {
    expect(gradientCss({ type: "linear", angle: 90, colors: ["red", "blue"] })).toBe("linear-gradient(90deg, red, blue)");
    expect(gradientCss({ type: "radial", colors: ["red", "blue", "green"] })).toBe("radial-gradient(circle, red, blue, green)");
    expect(gradientCss({ colors: ["red"] })).toBe("red");
  });
  it("makes star points", () => {
    expect(shapePoints({ type: "star", sides: 5 }).split(" ")).toHaveLength(10);
    expect(shapePoints({ type: "triangle" })).toBe("50,0 100,100 0,100");
  });
});

describe("background gradient and picture", () => {
  it("uses a gradient", () => {
    const st = layerStyle({ background_gradient: { type: "linear", angle: 90, colors: ["red", "blue"] } }, true, 1);
    expect(st).toContain("--ha-card-background: linear-gradient(90deg, red, blue)");
    expect(st).not.toContain("--card-background-color");
  });
  it("puts a picture over a gradient", () => {
    const s = { background_image: { url: "/local/a.jpg", fit: "contain" as const }, background_gradient: { colors: ["red", "blue"] } };
    expect(layerStyle(s, true, 1)).toContain("--ha-card-background: transparent");
    const b = backgroundOf(s)!;
    expect(b.url).toBe("/local/a.jpg");
    expect(b.fit).toBe("contain no-repeat");
    expect(b.under).toBe("linear-gradient(180deg, red, blue)");
  });
  it("adds a refresh stamp", () => {
    const b = backgroundOf({ background_image: { url: "https://x/?a=1", refresh: 5 } }, 10 * 60000)!;
    expect(b.url).toBe("https://x/?a=1&_lc=2");
  });
  it("fades only the background", () => {
    const st = layerStyle({ background: "#ff0000", background_opacity: 0.5 }, true, 1);
    expect(st).toContain("--ha-card-background: color-mix(in srgb, #ff0000 50%, transparent)");
    expect(st).not.toMatch(/(^|; )opacity:/);
    const g = layerStyle({ background_gradient: { colors: ["red", "blue"], stops: [10, 90] }, background_opacity: 0.25 }, true, 1);
    expect(g).toContain("color-mix(in srgb, red 25%, transparent) 10%");
  });
});

describe("transform, crop and adjustments", () => {
  it("slants and crops", () => {
    const st = layerStyle({ rotation: 10, skew_x: 20, crop: { top: 10, left: 5 } }, true, 1);
    expect(st).toContain("transform: rotate(10deg) skew(20deg, 0deg)");
    expect(st).toContain("clip-path: inset(10% 0% 0% 5%)");
  });
  it("puts crop and mask inside the effects for card layers, on the layer itself for folders", () => {
    const l = { card: { type: "tile" }, crop: { top: 10 }, mask: { type: "linear" as const }, effects: [{ type: "drop_shadow" as const }] };
    const v = computeLayer(l as any, 0, hass("on"));
    expect(v.style).not.toContain("clip-path");
    expect(v.style).not.toContain("mask-image");
    expect(v.style).toContain("filter:");
    expect(v.clip).toContain("clip-path: inset(10% 0% 0% 0%)");
    expect(v.clip).toContain("mask-image");
    const f = computeLayer({ id: "f", folder: {}, crop: { top: 10 } } as any, 0, hass("on"));
    expect(f.style).toContain("clip-path: inset(10%");
    expect(f.clip).toBe("");
  });
  it("makes adjustment layers", () => {
    const v = computeLayer({ adjust: { type: "hue", amount: 45 } }, 0, hass("on"));
    expect(v.style).toContain("backdrop-filter: hue-rotate(45deg)");
    expect(v.style).toContain("pointer-events: none");
    const c = computeLayer({ adjust: { type: "colorize", color: "#f00" } }, 0, hass("on"));
    expect(c.style).toContain("mix-blend-mode: color");
  });
  it("uses a device layout's position", () => {
    const l: LayerConfig = { card: { type: "x" }, x: 10, layouts: { phone: { x: 50, hidden: true } } };
    expect(resolveSettings(l, hass("on"), undefined, "phone")).toMatchObject({ x: 50, hidden: true });
    expect(resolveSettings(l, hass("on"))).toMatchObject({ x: 10 });
  });
  it("fills text templates", () => {
    const h: Hass = { states: { "sensor.t": { entity_id: "sensor.t", state: "21.46", attributes: { unit_of_measurement: "°C", x: 3 } } } };
    const v = computeLayer({ text: { content: "Lounge {{ sensor.t | round(1) | unit }} / {{ sensor.t.x }} {{ sensor.none | default('-') }}" } }, 0, h);
    expect(v.text).toBe("Lounge 21.5°C / 3 -");
  });
});
