import { describe, expect, it } from "vitest";
import { fill } from "./fill";

describe("fill", () => {
  it("replaces known placeholders and leaves the rest", () => {
    expect(fill("Số {digit}: {count} lần {other}", { digit: 1, count: "2" })).toBe(
      "Số 1: 2 lần {other}",
    );
  });
});
