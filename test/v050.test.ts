import { describe, expect, it } from "vitest";
import { clampView, mapLimits, startView, zoomAt, type MapBox } from "../src/mapview";
import { applyChange, diffPaths } from "../src/edithelp";
import { designFor, pageWidth, pageHeight } from "../src/layout";
import { analysePerformance } from "../src/perf";
import type { LayerCardConfig, LayerConfig } from "../src/types";

const box: MapBox = { vw: 600, vh: 400, cw: 1200, ch: 800, pw: 600, ph: 400 };

describe("map style", () => {
  it("starts fitted and centred", () => {
    const v = startView(box, undefined);
    expect(v.s).toBeCloseTo(0.5);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
  });
  it("can start at one screen in the middle", () => {
    const v = startView(box, { start: "center" });
    expect(v.s).toBeCloseTo(1);
    expect(v.x).toBeCloseTo(-300);
    expect(v.y).toBeCloseTo(-200);
  });
  it("keeps the canvas covering the view", () => {
    const v = clampView({ s: 1, x: 100, y: -900 }, box, undefined);
    expect(v.x).toBe(0);
    expect(v.y).toBe(-400);
  });
  it("zooms around a point and respects the biggest zoom", () => {
    const v = zoomAt({ s: 1, x: 0, y: 0 }, 10, 0, 0, box, { max_zoom: 200 });
    expect(v.s).toBeCloseTo(mapLimits(box, { max_zoom: 200 }).max);
    expect(v.s).toBeCloseTo(2);
  });
});

describe("pages across", () => {
  it("the canvas is every screen; width and height stay one screen", () => {
    const c = { type: "x", layers: [], design: { width: 600, height: 400, pages: 2, pages_across: 3 } } as unknown as LayerCardConfig;
    const d = designFor(c, undefined)!;
    expect(d.width).toBe(1800);
    expect(d.height).toBe(800);
    expect(pageWidth(d)).toBe(600);
    expect(pageHeight(d)).toBe(400);
  });
});

describe("editing several layers", () => {
  it("copies only what changed and keeps each layer's own entity and place", () => {
    const before: LayerConfig = { name: "A", x: 1, control: { type: "slider", entity: "light.a", color: "#f00" } } as LayerConfig;
    const after: LayerConfig = { ...before, control: { ...before.control!, color: "#0f0", thickness: 20 } } as LayerConfig;
    const other: LayerConfig = { name: "B", x: 50, control: { type: "slider", entity: "light.b" } } as LayerConfig;
    const out = applyChange(other, before, after);
    expect(out.control?.entity).toBe("light.b");
    expect(out.control?.color).toBe("#0f0");
    expect((out.control as unknown as { thickness: number }).thickness).toBe(20);
    expect(out.x).toBe(50);
    expect(out.name).toBe("B");
  });
  it("skips settings for another kind of layer", () => {
    const before = { name: "A", text: { content: "a", size: 10 } } as LayerConfig;
    const after = { name: "A", text: { content: "a", size: 20 }, opacity: 0.5 } as LayerConfig;
    const out = applyChange({ name: "S", shape: { type: "rectangle" } } as LayerConfig, before, after);
    expect(out.text).toBeUndefined();
    expect(out.opacity).toBe(0.5);
  });
  it("lists changed leaves", () => {
    expect(diffPaths({ a: { b: 1, c: 2 } }, { a: { b: 1, c: 3 } })).toEqual([{ path: ["a", "c"], value: 3 }]);
  });
});

describe("performance", () => {
  it("names a background blur as the heaviest layer", () => {
    const c = { type: "x", layers: [{ name: "plain" }, { name: "glass", effects: [{ type: "backdrop_blur", amount: 10 }] }] } as unknown as LayerCardConfig;
    const p = analysePerformance(c);
    expect(p.items[0].name).toBe("glass");
    expect(p.level).toBe("light");
  });
});
