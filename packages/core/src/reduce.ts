/** Numbers kept whole instead of being reduced to one digit. */
export const MASTER_NUMBERS = [11, 22, 33] as const;

/** Every value a core number can take. */
export const CORE_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33] as const;

export type CoreValue = (typeof CORE_VALUES)[number];

export interface NumberReading {
  readonly value: CoreValue;
  /**
   * How the value was reached, without words so every locale can show it:
   * "2+9+0+4+1+9+8+5 = 38 → 3+8 = 11".
   */
  readonly working: string;
}

const isMaster = (n: number) => (MASTER_NUMBERS as readonly number[]).includes(n);

/** The decimal digits of a whole number, most significant first. */
export const digitsOf = (n: number): number[] => Array.from(String(n), Number);

const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);

/**
 * Adds `terms`, then keeps adding the digits of the total until one digit or a master number
 * remains. A single term below 10 is returned as it is.
 */
export function reduceTerms(terms: readonly number[]): NumberReading {
  let total = sum(terms);
  const steps = [terms.length === 1 ? String(total) : `${terms.join("+")} = ${String(total)}`];
  while (total > 9 && !isMaster(total)) {
    const digits = digitsOf(total);
    total = sum(digits);
    steps.push(`${digits.join("+")} = ${String(total)}`);
  }
  return { value: total as CoreValue, working: steps.join(" → ") };
}

/**
 * Reduces each part on its own (keeping master numbers), then adds the results and reduces
 * again. Parts are shown in brackets: "(2+9 = 11) + (4) + (1+9+8+5 = 23 → 2+3 = 5) → 11+4+5 = …".
 */
export function reduceParts(parts: readonly (readonly number[])[]): NumberReading {
  if (parts.length === 1) return reduceTerms(parts.flat());
  const reduced = parts.map((terms) => reduceTerms(terms));
  const total = reduceTerms(reduced.map((r) => r.value));
  return {
    value: total.value,
    working: `${reduced.map((r) => `(${r.working})`).join(" + ")} → ${total.working}`,
  };
}
