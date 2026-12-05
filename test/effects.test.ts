import { describe, expect, it } from "vitest";
import { EFFECTS, effectFilter, effectSvg, layerEffects, newEffect, type EffectType } from "../src/effects";
import { layerStyle } from "../src/style";

describe("effects stack", () => {
  it("applies effects in list order and skips hidden ones", () => {
    const css = layerStyle(
      {
        effects: [
          { type: "blur", amount: 2 },
          { type: "drop_shadow", x: 0, y: 4, blur: 8, color: "black", enabled: false },
          { type: "stroke", size: 2, color: "white" },
          { type: "grayscale", amount: 50 },
        ],
      },
      true,
      1,
      "lc-fx-3",
    );
    expect(css).toContain("filter: blur(2px) url(#lc-fx-3-2) grayscale(50%)");
    expect(css).not.toContain("drop-shadow");
  });
  it("sends backdrop blur to backdrop-filter", () => {
    const css = layerStyle({ effects: [{ type: "backdrop_blur", amount: 6 }] }, true, 1, "p");
    expect(css).toContain("backdrop-filter: blur(6px)");
    expect(css).not.toMatch(/(^|; )filter:/);
  });
  it("turns older settings into effects when there is no list", () => {
    expect(layerEffects({ tint: "red", blur: 3, shadow: { y: 2 }, backdrop_blur: 4 }).map((e) => e.type)).toEqual([
      "color_overlay",
      "blur",
      "drop_shadow",
      "backdrop_blur",
    ]);
    expect(layerEffects({ effects: [], blur: 3 })).toEqual([]);
  });
  it("has defaults and a renderer for every effect", () => {
    for (const t of Object.keys(EFFECTS) as EffectType[]) {
      const e = newEffect(t);
      const f = effectFilter(e, "id");
      const sv = effectSvg(e, "id");
      if (t === "backdrop_blur") expect(f).toBeUndefined();
      else expect(f || sv).toBeTruthy();
      if (f?.startsWith("url(")) expect(sv).toBeTruthy();
    }
  });
});
