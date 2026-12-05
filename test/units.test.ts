import { describe, expect, it } from "vitest";
import { toAspectRatio, toCssLength, toPx } from "../src/units";

describe("toCssLength", () => {
  it("treats bare numbers as percent", () => {
    expect(toCssLength(25)).toBe("25%");
    expect(toCssLength("12.5")).toBe("12.5%");
  });
  it("passes px, % and auto through", () => {
    expect(toCssLength("120px")).toBe("120px");
    expect(toCssLength("-10%")).toBe("-10%");
    expect(toCssLength("auto")).toBe("auto");
  });
  it("uses the fallback when empty", () => {
    expect(toCssLength(undefined, "0%")).toBe("0%");
  });
  it("rejects anything else", () => {
    expect(() => toCssLength("10em")).toThrow(/Invalid length/);
    expect(() => toCssLength("calc(1px)")).toThrow();
  });
});

describe("toPx", () => {
  it("treats bare numbers as px", () => {
    expect(toPx(4)).toBe("4px");
    expect(toPx("6px")).toBe("6px");
  });
  it("rejects percent", () => {
    expect(() => toPx("5%")).toThrow();
  });
});

describe("toAspectRatio", () => {
  it("parses ratios", () => {
    expect(toAspectRatio("16:9")).toBe("16 / 9");
    expect(toAspectRatio("4/3")).toBe("4 / 3");
    expect(toAspectRatio(1.5)).toBe("1.5");
    expect(toAspectRatio(undefined)).toBeUndefined();
  });
  it("rejects nonsense", () => {
    expect(() => toAspectRatio("wide")).toThrow();
  });
});
