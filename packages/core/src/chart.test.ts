import { describe, expect, it } from "vitest";
import { ARROWS, GRID, birthChart } from "./chart.js";

describe("birthChart", () => {
  it("counts digits, ignoring zeros, and finds full arrows", () => {
    const chart = birthChart({ year: 1985, month: 4, day: 29 });
    expect(chart.counts).toEqual({ 1: 1, 2: 1, 3: 0, 4: 1, 5: 1, 6: 0, 7: 0, 8: 1, 9: 2 });
    expect(chart.fullArrows).toEqual(["emotion", "determination"]);
    expect(chart.emptyArrows).toEqual([]);
    expect(chart.missing).toEqual([3, 6, 7]);
  });

  it("finds empty arrows", () => {
    const chart = birthChart({ year: 2000, month: 1, day: 1 });
    expect(chart.counts[1]).toBe(2);
    expect(chart.fullArrows).toEqual([]);
    expect(chart.emptyArrows).toEqual(["willpower", "activity", "intellect", "spirituality"]);
    expect(chart.missing).toEqual([3, 4, 5, 6, 7, 8, 9]);
  });
});

describe("GRID and ARROWS", () => {
  it("use every digit 1–9 once in the grid", () => {
    expect(GRID.flat().toSorted()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("are straight lines of the grid", () => {
    const position = (d: number) => {
      const row = GRID.findIndex((r) => (r as readonly number[]).includes(d));
      return [row, (GRID[row] as readonly number[]).indexOf(d)] as const;
    };
    for (const line of Object.values(ARROWS)) {
      const [a, b, c] = line.map(position) as [
        readonly [number, number],
        readonly [number, number],
        readonly [number, number],
      ];
      expect([b[0] - a[0], b[1] - a[1]]).toEqual([c[0] - b[0], c[1] - b[1]]);
    }
  });
});
