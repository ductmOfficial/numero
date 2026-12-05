import { CORE_VALUES, birthday } from "@numero/core";
import { describe, expect, it } from "vitest";
import { INDICATORS, indicatorsFor, isMaster, neighbours, parseCoreValue } from "./numbers";

describe("parseCoreValue", () => {
  it("reads the twelve values and nothing else", () => {
    expect(CORE_VALUES.map((n) => parseCoreValue(String(n)))).toEqual([...CORE_VALUES]);
    for (const segment of ["0", "10", "12", "44", "01", "1.0", "one"]) {
      expect(parseCoreValue(segment)).toBeUndefined();
    }
  });
});

describe("indicatorsFor", () => {
  it("matches the values a birthday can really take", () => {
    const birthdays = new Set(
      Array.from({ length: 31 }, (_, i) => birthday({ year: 2000, month: 1, day: i + 1 }).value),
    );
    for (const n of CORE_VALUES) {
      expect(indicatorsFor(n).includes("birthday")).toBe(birthdays.has(n));
    }
  });

  it("allows every other indicator for every value", () => {
    expect(indicatorsFor(7)).toEqual(INDICATORS);
    expect(indicatorsFor(33)).toHaveLength(INDICATORS.length - 1);
  });
});

describe("isMaster and neighbours", () => {
  it("know the order of the twelve values", () => {
    expect(CORE_VALUES.filter(isMaster)).toEqual([11, 22, 33]);
    expect(neighbours(1)).toEqual({ previous: 33, next: 2 });
    expect(neighbours(9)).toEqual({ previous: 8, next: 11 });
    expect(neighbours(33)).toEqual({ previous: 22, next: 1 });
  });
});
