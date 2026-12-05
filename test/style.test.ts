import { describe, expect, it } from "vitest";
import { computeLayer, layerStyle, resolveSettings } from "../src/style";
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
    const st = layerStyle({ background_image: { url: "/local/a.jpg", fit: "contain" }, background_gradient: { colors: ["red", "blue"] } }, true, 1);
    expect(st).toContain('--ha-card-background: url("/local/a.jpg") center / contain no-repeat, linear-gradient(180deg, red, blue)');
  });
});
