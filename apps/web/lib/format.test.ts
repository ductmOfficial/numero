import { describe, expect, it } from "vitest";
import { formatDate, formatMonth } from "./format";

const DATE = { year: 1985, month: 4, day: 29 };

describe("formatDate and formatMonth", () => {
  it("write dates the way each language does", () => {
    expect(formatDate(DATE, "vi")).toBe("29 tháng 4, 1985");
    expect(formatDate(DATE, "en")).toBe("29 April 1985");
    expect(formatMonth(DATE, "vi")).toBe("tháng 4 năm 1985");
    expect(formatMonth(DATE, "en")).toBe("April 1985");
  });
});
