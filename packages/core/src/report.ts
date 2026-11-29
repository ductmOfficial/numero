import { type BirthChart, birthChart } from "./chart.js";
import { type CalendarDate, compareDates, parseDate } from "./date.js";
import { plainLetters } from "./letters.js";
import {
  type CalcOptions,
  DEFAULT_OPTIONS,
  birthday,
  expression,
  lifePath,
  personalMonth,
  personalYear,
  personality,
  soulUrge,
} from "./numbers.js";
import type { NumberReading } from "./reduce.js";

export interface PersonInput {
  readonly fullName: string;
  /** `YYYY-MM-DD`. */
  readonly birthDate: string;
}

export const EARLIEST_BIRTH_DATE: CalendarDate = { year: 1900, month: 1, day: 1 };

export type InputError =
  | { readonly field: "fullName"; readonly code: "no-letters" }
  | { readonly field: "birthDate"; readonly code: "invalid" | "too-early" | "in-future" };

/** What is wrong with an input, given today's date; empty when it can be read. */
export function validateInput(input: PersonInput, today: CalendarDate): InputError[] {
  const errors: InputError[] = [];
  if (plainLetters(input.fullName).length === 0)
    errors.push({ field: "fullName", code: "no-letters" });
  const date = parseDate(input.birthDate);
  if (!date) errors.push({ field: "birthDate", code: "invalid" });
  else if (compareDates(date, EARLIEST_BIRTH_DATE) < 0)
    errors.push({ field: "birthDate", code: "too-early" });
  else if (compareDates(date, today) > 0) errors.push({ field: "birthDate", code: "in-future" });
  return errors;
}

export interface Report {
  readonly lifePath: NumberReading;
  readonly expression: NumberReading | undefined;
  readonly soulUrge: NumberReading | undefined;
  readonly personality: NumberReading | undefined;
  readonly birthday: NumberReading;
  readonly personalYear: NumberReading;
  readonly personalMonth: NumberReading;
  readonly chart: BirthChart;
}

export class InvalidInputError extends Error {
  constructor(readonly errors: readonly InputError[]) {
    super(`Invalid input: ${errors.map((e) => `${e.field} ${e.code}`).join(", ")}`);
    this.name = "InvalidInputError";
  }
}

/**
 * Every number for a person. `today` sets the personal year and month; pass it in so the
 * result does not depend on the clock. Throws `InvalidInputError` when `validateInput` would
 * report anything.
 */
export function createReport(
  input: PersonInput,
  today: CalendarDate,
  options: CalcOptions = DEFAULT_OPTIONS,
): Report {
  const errors = validateInput(input, today);
  const date = parseDate(input.birthDate);
  if (errors.length > 0 || !date) throw new InvalidInputError(errors);
  const year = personalYear(date, today.year, options.method);
  return {
    lifePath: lifePath(date, options.method),
    expression: expression(input.fullName, options),
    soulUrge: soulUrge(input.fullName, options),
    personality: personality(input.fullName, options),
    birthday: birthday(date),
    personalYear: year,
    personalMonth: personalMonth(year.value, today.month),
    chart: birthChart(date),
  };
}
