import { describe, expect, it } from "vitest";
import {
  type CalcOptions,
  birthday,
  expression,
  lifePath,
  personalMonth,
  personalYear,
  personality,
  soulUrge,
} from "./numbers.js";

// Every expected value below is worked out by hand in docs/adr/0001-calculation-method.md.

const date = (year: number, month: number, day: number) => ({ year, month, day });
const totalY: CalcOptions = { method: "total", yRule: "vowel" };
const totalYConsonant: CalcOptions = { method: "total", yRule: "consonant" };
const partsY: CalcOptions = { method: "reduce-parts", yRule: "vowel" };

describe("lifePath", () => {
  it("adds every digit of the date with the total method", () => {
    expect(lifePath(date(1985, 4, 29), "total")).toEqual({
      value: 11,
      working: "1+9+8+5+0+4+2+9 = 38 → 3+8 = 11",
    });
    expect(lifePath(date(1960, 12, 3), "total")).toEqual({
      value: 22,
      working: "1+9+6+0+1+2+0+3 = 22",
    });
  });

  it("reduces day, month and year first with the reduce-parts method", () => {
    expect(lifePath(date(1985, 4, 29), "reduce-parts")).toEqual({
      value: 2,
      working: "(29 → 2+9 = 11) + (4) + (1985 → 1+9+8+5 = 23 → 2+3 = 5) → 11+4+5 = 20 → 2+0 = 2",
    });
    expect(lifePath(date(1960, 12, 3), "reduce-parts").value).toBe(4);
  });

  it("agrees between methods when no part carries", () => {
    expect(lifePath(date(2000, 1, 1), "total").value).toBe(4);
    expect(lifePath(date(2000, 1, 1), "reduce-parts").value).toBe(4);
  });
});

describe("birthday", () => {
  it("reduces the day and keeps master days", () => {
    expect(birthday(date(1985, 4, 7))).toEqual({ value: 7, working: "7" });
    expect(birthday(date(1985, 4, 13))).toEqual({ value: 4, working: "13 → 1+3 = 4" });
    expect(birthday(date(1985, 4, 29))).toEqual({ value: 11, working: "29 → 2+9 = 11" });
    expect(birthday(date(1985, 4, 11)).value).toBe(11);
    expect(birthday(date(1985, 4, 22)).value).toBe(22);
  });
});

describe("personalYear and personalMonth", () => {
  it("adds the birth day and month to the calendar year", () => {
    expect(personalYear(date(1985, 4, 29), 2026, "total")).toEqual({
      value: 7,
      working: "2+9+4+2+0+2+6 = 25 → 2+5 = 7",
    });
    expect(personalYear(date(1985, 4, 29), 2026, "reduce-parts")).toEqual({
      value: 7,
      working: "(29 → 2+9 = 11) + (4) + (2026 → 2+0+2+6 = 10 → 1+0 = 1) → 11+4+1 = 16 → 1+6 = 7",
    });
  });

  it("adds the calendar month to the personal year", () => {
    expect(personalMonth(7, 11)).toEqual({ value: 9, working: "7+11 = 18 → 1+8 = 9" });
    expect(personalMonth(11, 11).value).toBe(22);
  });
});

describe("name numbers for Lê Thu Mây (L3 E5 T2 H8 U3 M4 A1 Y7)", () => {
  const name = "Lê Thu Mây";

  it("expression adds every letter", () => {
    expect(expression(name, totalY)).toEqual({ value: 33, working: "3+5+2+8+3+4+1+7 = 33" });
    expect(expression(name, partsY)).toEqual({
      value: 6,
      working: "(3+5 = 8) + (2+8+3 = 13 → 1+3 = 4) + (4+1+7 = 12 → 1+2 = 3) → 8+4+3 = 15 → 1+5 = 6",
    });
  });

  it("soul urge adds the vowels, Y included by default", () => {
    expect(soulUrge(name, totalY)).toEqual({ value: 7, working: "5+3+1+7 = 16 → 1+6 = 7" });
    expect(soulUrge(name, totalYConsonant)).toEqual({ value: 9, working: "5+3+1 = 9" });
    expect(soulUrge(name, partsY)?.working).toBe("(5) + (3) + (1+7 = 8) → 5+3+8 = 16 → 1+6 = 7");
  });

  it("personality adds the consonants, Y included only as a consonant", () => {
    expect(personality(name, totalY)).toEqual({ value: 8, working: "3+2+8+4 = 17 → 1+7 = 8" });
    expect(personality(name, totalYConsonant)?.value).toBe(6);
    expect(personality(name, partsY)?.working).toBe("(3) + (2+8 = 10 → 1+0 = 1) + (4) → 3+1+4 = 8");
  });
});

describe("name numbers in edge cases", () => {
  it("reads Vietnamese marks and đ", () => {
    expect(expression("Đặng Thị Thủy", totalY)).toEqual({
      value: 11,
      working: "4+1+5+7+2+8+9+2+8+3+7 = 56 → 5+6 = 11",
    });
  });

  it("returns undefined when a name has no letters of the kind", () => {
    expect(expression("123", totalY)).toBeUndefined();
    expect(soulUrge("Mỹ", totalYConsonant)).toBeUndefined();
    expect(soulUrge("Mỹ", totalY)?.value).toBe(7);
    expect(personality("Ai", totalY)).toBeUndefined();
  });
});
