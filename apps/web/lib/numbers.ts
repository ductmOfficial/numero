import { CORE_VALUES, type CoreValue, MASTER_NUMBERS } from "@numero/core";

export type Indicator =
  | "lifePath"
  | "expression"
  | "soulUrge"
  | "personality"
  | "birthday"
  | "personalYear"
  | "personalMonth";

export const INDICATORS: readonly Indicator[] = [
  "lifePath",
  "expression",
  "soulUrge",
  "personality",
  "birthday",
  "personalYear",
  "personalMonth",
];

/** A route segment as a core value: "11" → 11; undefined for anything else. */
export function parseCoreValue(segment: string): CoreValue | undefined {
  return CORE_VALUES.find((value) => String(value) === segment);
}

export const isMaster = (n: CoreValue): boolean =>
  (MASTER_NUMBERS as readonly number[]).includes(n);

/**
 * The indicators that can take the value `n`. A birthday is a day of the month, 1–31, so it
 * reduces to 1–9, 11 or 22 and never to 33; every other indicator can take any value.
 */
export const indicatorsFor = (n: CoreValue): readonly Indicator[] =>
  n === 33 ? INDICATORS.filter((i) => i !== "birthday") : INDICATORS;

/** The numbers before and after `n` in 1–9, 11, 22, 33, wrapping round. */
export function neighbours(n: CoreValue): { previous: CoreValue; next: CoreValue } {
  const i = CORE_VALUES.indexOf(n);
  // at(-1) is the last value, so 1 follows 33.
  return {
    previous: CORE_VALUES.at(i - 1) ?? n,
    next: CORE_VALUES.at((i + 1) % CORE_VALUES.length) ?? n,
  };
}
