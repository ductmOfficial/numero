import { type CalendarDate, dateDigits } from "./date.js";

/** The 3×3 grid as drawn, top row first: 3 6 9 / 2 5 8 / 1 4 7. */
export const GRID = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
] as const;

/** The eight lines ("mũi tên") of the grid. */
export const ARROWS = {
  planning: [1, 2, 3],
  willpower: [4, 5, 6],
  activity: [7, 8, 9],
  intellect: [3, 6, 9],
  emotion: [2, 5, 8],
  practicality: [1, 4, 7],
  determination: [1, 5, 9],
  spirituality: [3, 5, 7],
} as const satisfies Record<string, readonly [number, number, number]>;

export type ArrowKey = keyof typeof ARROWS;

const ARROW_KEYS = Object.keys(ARROWS) as ArrowKey[];
const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export interface BirthChart {
  /** How many times each digit 1–9 appears in the birth date; zeros do not count. */
  readonly counts: Readonly<Record<number, number>>;
  /** Lines whose three digits all appear. */
  readonly fullArrows: readonly ArrowKey[];
  /** Lines with none of their three digits. */
  readonly emptyArrows: readonly ArrowKey[];
  /** Digits 1–9 that do not appear. */
  readonly missing: readonly number[];
}

/** The Pythagorean birth chart of a date. */
export function birthChart(date: CalendarDate): BirthChart {
  const digits = dateDigits(date);
  const has = (d: number) => digits.includes(d);
  const counts = Object.fromEntries(DIGITS.map((d) => [d, digits.filter((x) => x === d).length]));
  return {
    counts,
    fullArrows: ARROW_KEYS.filter((k) => ARROWS[k].every(has)),
    emptyArrows: ARROW_KEYS.filter((k) => ARROWS[k].every((d) => !has(d))),
    missing: DIGITS.filter((d) => !has(d)),
  };
}
