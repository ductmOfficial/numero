import { describe, expect, it } from "vitest";
import { digitsOf, reduceParts, reduceTerms } from "./reduce.js";

describe("reduceTerms", () => {
  it("keeps a single digit as it is", () => {
    expect(reduceTerms([7])).toEqual({ value: 7, working: "7" });
  });

  it("adds terms and reduces the total to one digit", () => {
    expect(reduceTerms([1, 9, 9, 0, 1, 1, 2, 9])).toEqual({
      value: 5,
      working: "1+9+9+0+1+1+2+9 = 32 → 3+2 = 5",
    });
  });

  it("stops at the master numbers 11, 22 and 33", () => {
    expect(reduceTerms([2, 9]).value).toBe(11);
    expect(reduceTerms([22]).value).toBe(22);
    expect(reduceTerms([3, 5, 2, 8, 3, 4, 1, 7]).value).toBe(33);
  });

  it("reduces through several steps", () => {
    expect(reduceTerms([99, 99])).toEqual({
      value: 9,
      working: "99+99 = 198 → 1+9+8 = 18 → 1+8 = 9",
    });
  });

  it("reduces a single large term from its digits", () => {
    expect(reduceTerms([1985])).toEqual({ value: 5, working: "1985 → 1+9+8+5 = 23 → 2+3 = 5" });
  });
});

describe("reduceParts", () => {
  it("reduces each part first and shows it in brackets", () => {
    expect(reduceParts([[29], [4], [1985]])).toEqual({
      value: 2,
      working: "(29 → 2+9 = 11) + (4) + (1985 → 1+9+8+5 = 23 → 2+3 = 5) → 11+4+5 = 20 → 2+0 = 2",
    });
  });

  it("is the plain reduction when there is one part", () => {
    expect(reduceParts([[4, 1, 7]])).toEqual(reduceTerms([4, 1, 7]));
  });
});

describe("digitsOf", () => {
  it("splits a number into digits", () => {
    expect(digitsOf(2026)).toEqual([2, 0, 2, 6]);
  });
});
