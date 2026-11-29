import { describe, expect, it } from "vitest";
import { compareDates, dateDigits, parseDate } from "./date.js";

describe("parseDate", () => {
  it("reads a real date", () => {
    expect(parseDate("1985-04-29")).toEqual({ year: 1985, month: 4, day: 29 });
    expect(parseDate("2024-02-29")).toEqual({ year: 2024, month: 2, day: 29 });
  });

  it("rejects impossible dates and other formats", () => {
    for (const text of [
      "2023-02-29",
      "2026-13-01",
      "2026-11-31",
      "2026-00-10",
      "26-1-1",
      "",
      "1985/04/29",
    ])
      expect(parseDate(text)).toBeUndefined();
  });
});

describe("compareDates", () => {
  it("orders by year, then month, then day", () => {
    const d = (year: number, month: number, day: number) => ({ year, month, day });
    expect(compareDates(d(2000, 1, 1), d(2000, 1, 1))).toBe(0);
    expect(compareDates(d(1999, 12, 31), d(2000, 1, 1))).toBeLessThan(0);
    expect(compareDates(d(2000, 2, 1), d(2000, 1, 31))).toBeGreaterThan(0);
    expect(compareDates(d(2000, 1, 2), d(2000, 1, 1))).toBeGreaterThan(0);
  });
});

describe("dateDigits", () => {
  it("lists the digits as written, zeros included", () => {
    expect(dateDigits({ year: 1985, month: 4, day: 29 })).toEqual([1, 9, 8, 5, 0, 4, 2, 9]);
  });
});
