import { describe, expect, it } from "vitest";
import type { CalendarDate } from "./date.js";
import { birthday, lifePath, personalMonth, personalYear } from "./numbers.js";
import { CORE_VALUES } from "./reduce.js";

const allowed = new Set<number>(CORE_VALUES);

function* everyDate(fromYear: number, toYear: number): Generator<CalendarDate> {
  for (let t = Date.UTC(fromYear, 0, 1); t <= Date.UTC(toYear, 11, 31); t += 86_400_000) {
    const d = new Date(t);
    yield { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
  }
}

describe("every date from 1900 to 2100", () => {
  // About 73,000 dates × 2 methods: a second locally, several on a CI runner with coverage.
  it("gives a core value for each date number with both methods", { timeout: 30_000 }, () => {
    let checked = 0;
    for (const date of everyDate(1900, 2100)) {
      for (const method of ["total", "reduce-parts"] as const) {
        const values = [lifePath(date, method).value, personalYear(date, 2026, method).value];
        for (const v of values)
          if (!allowed.has(v)) expect.fail(`${JSON.stringify(date)} ${method} → ${String(v)}`);
      }
      if (!allowed.has(birthday(date).value)) expect.fail(`birthday ${JSON.stringify(date)}`);
      checked++;
    }
    expect(checked).toBe(73_414);
  });

  it("gives a core value for every personal month", () => {
    for (const year of CORE_VALUES)
      for (let month = 1; month <= 12; month++)
        expect(allowed).toContain(personalMonth(year, month).value);
  });
});
