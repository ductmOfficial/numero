import { en } from "./messages/en";
import { type Messages, vi } from "./messages/vi";

export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "vi";

export type { Messages };

const MESSAGES: Record<Locale, Messages> = { vi, en };

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** The strings for a locale; the default locale's for anything else. */
export const getMessages = (locale: string): Messages =>
  MESSAGES[isLocale(locale) ? locale : DEFAULT_LOCALE];

/** The locale to offer as the alternative to `locale`. */
export const otherLocale = (locale: Locale): Locale => (locale === "vi" ? "en" : "vi");

/** `pathname` with its first segment, the locale, replaced by `locale`: /vi/x → /en/x. */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const [, first = "", ...rest] = pathname.split("/");
  const tail = (isLocale(first) ? rest : [first, ...rest]).filter((s) => s.length > 0);
  return ["", locale, ...tail].join("/");
}
