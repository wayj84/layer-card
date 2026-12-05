import { describe, expect, it } from "vitest";
import { angleFrom, convertUnit, fromPx, moveItem, snapRect, toPxValue, unitOf } from "../src/geometry";

describe("units", () => {
  it("detects units", () => {
    expect(unitOf(10)).toBe("%");
    expect(unitOf("10%")).toBe("%");
    expect(unitOf("10px")).toBe("px");
    expect(unitOf("auto")).toBe("auto");
    expect(unitOf(undefined, "auto")).toBe("auto");
  });
  it("keeps the original style when converting from px", () => {
    expect(fromPx(50, 200, 10)).toBe(25);
    expect(fromPx(50, 200, "10%")).toBe("25%");
    expect(fromPx(50.4, 200, "10px")).toBe("50px");
    expect(fromPx(33.333, 100, undefined)).toBe(33.3);
  });
  it("converts to px", () => {
    expect(toPxValue(25, 200)).toBe(50);
    expect(toPxValue("40px", 200)).toBe(40);
    expect(toPxValue("auto", 200, 77)).toBe(77);
  });
  it("switches units keeping the size", () => {
    expect(convertUnit(25, "px", 200, 50)).toBe("50px");
    expect(convertUnit("50px", "%", 200, 50)).toBe(25);
    expect(convertUnit("auto", "px", 200, 64)).toBe("64px");
  });
});

describe("snapRect", () => {
  it("snaps an edge within the threshold", () => {
    const s = snapRect({ left: 3, top: 50, width: 20, height: 20 }, [0, 100], [0, 100], 6);
    expect(s.left).toBe(0);
    expect(s.guidesX).toEqual([0]);
    expect(s.top).toBe(50);
  });
  it("snaps centres", () => {
    const s = snapRect({ left: 38, top: 0, width: 20, height: 10 }, [50], [], 6);
    expect(s.left).toBe(40);
  });
});

describe("angleFrom and moveItem", () => {
  it("measures clockwise from up", () => {
    expect(angleFrom(0, 0, 0, -10)).toBe(0);
    expect(angleFrom(0, 0, 10, 0)).toBe(90);
    expect(angleFrom(0, 0, -10, 0)).toBe(-90);
    expect(angleFrom(0, 0, 10, -9, 15)).toBe(45);
  });
  it("moves list items", () => {
    expect(moveItem(["a", "b", "c"], 0, 2)).toEqual(["b", "c", "a"]);
    expect(moveItem(["a", "b", "c"], 2, 0)).toEqual(["c", "a", "b"]);
  });
});
