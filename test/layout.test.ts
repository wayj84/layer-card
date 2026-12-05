import { describe, expect, it } from "vitest";
import { descendants, layerTree, routeLayout, warpMatrix } from "../src/layout";
import type { LayerConfig } from "../src/types";

describe("layer tree", () => {
  const ls: LayerConfig[] = [
    { name: "a", parent: "f1", card: { type: "x" } },
    { name: "f", id: "f1", folder: {} },
    { name: "b", card: { type: "x" } },
    { name: "s", id: "s1", share: {}, parent: "f1" },
    { name: "c", parent: "s1", card: { type: "x" } },
    { name: "orphan", parent: "nope", card: { type: "x" } },
  ];
  it("builds children", () => {
    const t = layerTree(ls);
    expect(t.top).toEqual([1, 2, 5]);
    expect(t.kids.get(1)).toEqual([0, 3]);
    expect(t.kids.get(3)).toEqual([4]);
    expect(descendants(ls, 1).sort()).toEqual([0, 3, 4]);
  });
  it("survives a loop", () => {
    const loop: LayerConfig[] = [{ id: "a", folder: {}, parent: "b" }, { id: "b", folder: {}, parent: "a" }];
    const t = layerTree(loop);
    expect(t.top.length).toBeGreaterThan(0);
  });
});

describe("layouts and warp", () => {
  it("routes geometry into the layout", () => {
    const l: LayerConfig = { card: { type: "x" }, x: 1, layouts: { phone: { y: 2 } } };
    expect(routeLayout(l, { x: 5, opacity: 0.5 }, "phone")).toEqual({ opacity: 0.5, layouts: { phone: { y: 2, x: 5 } } });
    expect(routeLayout(l, { x: 5 }, undefined)).toEqual({ x: 5 });
  });
  it("is the identity without corner moves and maps corners", () => {
    expect(warpMatrix(100, 50, [0, 0, 0, 0, 0, 0, 0, 0])).toBeUndefined();
    const m = warpMatrix(100, 100, [10, 0, 0, 0, 0, 0, 0, 0])!;
    const n = m.slice(9, -1).split(",").map(Number);
    // Column-major 4x4: apply to the top-left (0,0) and bottom-right (100,100) corners.
    const ap = (x: number, y: number) => {
      const X = n[0] * x + n[4] * y + n[12];
      const Y = n[1] * x + n[5] * y + n[13];
      const W = n[3] * x + n[7] * y + n[15];
      return [X / W, Y / W].map((v) => Math.round(v * 1000) / 1000);
    };
    expect(ap(0, 0)).toEqual([10, 0]);
    expect(ap(100, 100)).toEqual([100, 100]);
    expect(ap(100, 0)).toEqual([100, 0]);
    expect(ap(0, 100)).toEqual([0, 100]);
  });
});
