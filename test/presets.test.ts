import { describe, expect, it } from "vitest";
import { PRESETS, fitScale, presetSize } from "../src/presets";

describe("presets", () => {
  it("swaps sides for orientation", () => {
    const ipad = PRESETS.find((p) => p.id === "ipad_11")!;
    expect(presetSize(ipad, "landscape")).toEqual({ width: 1180, height: 820 });
    expect(presetSize(ipad, "portrait")).toEqual({ width: 820, height: 1180 });
  });
  it("scales to the width, or to fit the screen", () => {
    expect(fitScale({ width: 1000, height: 500 }, 500, 2000)).toBe(0.5);
    expect(fitScale({ width: 1000, height: 500 }, 2000, 2000)).toBe(2);
    expect(fitScale({ width: 1000, height: 500 }, 1000, 250, "screen")).toBe(0.5);
    expect(fitScale({ width: 1000, height: 500 }, 1000, 250, "width")).toBe(1);
  });
});
