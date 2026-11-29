import { type CalendarDate, dateDigits } from "./date.js";
import { type YRule, isVowel, letterValue, nameWords } from "./letters.js";
import { type NumberReading, digitsOf, reduceParts, reduceTerms } from "./reduce.js";

/**
 * How numbers are added up:
 * - `total`: every digit of the date (or every letter value of the name) is added, then the
 *   total is reduced.
 * - `reduce-parts`: day, month and year (or each word of the name) are reduced on their own
 *   first, then added and reduced again.
 * Both keep the master numbers 11, 22 and 33. See docs/adr/0001-calculation-method.md.
 */
export type Method = "total" | "reduce-parts";

export interface CalcOptions {
  readonly method: Method;
  readonly yRule: YRule;
}

export const DEFAULT_OPTIONS: CalcOptions = { method: "total", yRule: "vowel" };

/** Day, month and year as whole numbers for `reduce-parts`, or as digits for `total`. */
function fromDateParts(parts: readonly number[], method: Method): NumberReading {
  return method === "total"
    ? reduceTerms(parts.flatMap(digitsOf))
    : reduceParts(parts.map((part) => [part]));
}

/** Life path ("đường đời"): the whole birth date. */
export function lifePath(date: CalendarDate, method: Method): NumberReading {
  return method === "total"
    ? reduceTerms(dateDigits(date))
    : fromDateParts([date.day, date.month, date.year], method);
}

/** Birthday ("ngày sinh"): the day of the month, reduced; 11, 22 and 29 (→ 11) stay master. */
export const birthday = (date: CalendarDate): NumberReading => reduceTerms([date.day]);

/** Personal year ("năm cá nhân"): day and month of birth with the calendar `year`. */
export function personalYear(date: CalendarDate, year: number, method: Method): NumberReading {
  return fromDateParts([date.day, date.month, year], method);
}

/** Personal month ("tháng cá nhân"): the personal year value plus the calendar `month`. */
export function personalMonth(personalYearValue: number, month: number): NumberReading {
  return reduceTerms([personalYearValue, month]);
}

type LetterFilter = (letter: string) => boolean;

/** Letter values of each word, keeping only letters that pass `keep`; empty words dropped. */
const wordValues = (name: string, keep: LetterFilter): number[][] =>
  nameWords(name)
    .map((word) => Array.from(word).filter(keep).map(letterValue))
    .filter((values) => values.length > 0);

function fromLetters(name: string, keep: LetterFilter, method: Method): NumberReading | undefined {
  const parts = wordValues(name, keep);
  if (parts.length === 0) return undefined;
  return method === "total" ? reduceTerms(parts.flat()) : reduceParts(parts);
}

/** Expression ("sứ mệnh"): every letter of the full name; undefined without letters. */
export const expression = (name: string, options: CalcOptions): NumberReading | undefined =>
  fromLetters(name, () => true, options.method);

/** Soul urge ("linh hồn"): the vowels of the full name; undefined without vowels. */
export const soulUrge = (name: string, options: CalcOptions): NumberReading | undefined =>
  fromLetters(name, (c) => isVowel(c, options.yRule), options.method);

/** Personality ("nhân cách"): the consonants of the full name; undefined without consonants. */
export const personality = (name: string, options: CalcOptions): NumberReading | undefined =>
  fromLetters(name, (c) => !isVowel(c, options.yRule), options.method);
