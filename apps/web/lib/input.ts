import type { CalendarDate, PersonInput } from "@numero/core";

/** Where the last input is kept. `sessionStorage` empties when the tab closes. */
export const INPUT_KEY = "numero.input.v1";

const isPersonInput = (value: unknown): value is PersonInput =>
  typeof value === "object" &&
  value !== null &&
  "fullName" in value &&
  "birthDate" in value &&
  typeof value.fullName === "string" &&
  typeof value.birthDate === "string";

/** Reads a stored input; undefined when nothing usable is stored. */
export function parseStoredInput(raw: string | null): PersonInput | undefined {
  if (raw === null) return undefined;
  try {
    const value: unknown = JSON.parse(raw);
    return isPersonInput(value)
      ? { fullName: value.fullName, birthDate: value.birthDate }
      : undefined;
  } catch {
    return undefined;
  }
}

// A copy in memory keeps the input across client-side navigation when storage is blocked.
let memory: string | null = null;

/** The raw stored input, or null when nothing is stored. */
export function readStoredInput(): string | null {
  try {
    return window.sessionStorage.getItem(INPUT_KEY) ?? memory;
  } catch {
    return memory;
  }
}

/** Keeps `input` for this tab. */
export function saveInput(input: PersonInput): void {
  memory = JSON.stringify(input);
  try {
    window.sessionStorage.setItem(INPUT_KEY, memory);
  } catch {
    // Storage is blocked (private mode, site data off): the copy in memory is enough.
  }
}

/** Forgets the input. */
export function clearInput(): void {
  memory = null;
  try {
    window.sessionStorage.removeItem(INPUT_KEY);
  } catch {
    // Nothing stored.
  }
}

/** Today's date on this device. */
export function localToday(now: Date = new Date()): CalendarDate {
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}
