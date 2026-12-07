import { describe, expect, it } from "vitest";
import { dominantOf } from "../src/color";

const px = (r: number, g: number, b: number, n: number) => Array.from({ length: n }, () => [r, g, b, 255]).flat();

describe("dominantOf", () => {
  it("prefers a vivid colour over a bigger grey area", () => {
    expect(dominantOf([...px(128, 128, 128, 50), ...px(220, 30, 30, 30)])).toBe("#dc1e1e");
  });
  it("ignores near-black backgrounds", () => {
    expect(dominantOf([...px(5, 5, 5, 80), ...px(30, 90, 200, 20)])).toBe("#1e5ac8");
  });
  it("skips transparent pixels and returns null when nothing is left", () => {
    expect(dominantOf([0, 0, 0, 0])).toBeNull();
  });
});
