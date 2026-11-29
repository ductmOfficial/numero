import type { CalendarDate } from "@numero/core";
import type { Locale } from "./i18n";

const utc = ({ year, month, day }: CalendarDate) => Date.UTC(year, month - 1, day);

/** "29 tháng 4, 1985" / "29 April 1985". */
export const formatDate = (date: CalendarDate, locale: Locale): string =>
  new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(utc(date));

/** "tháng 11 năm 2026" / "November 2026". */
export const formatMonth = (date: CalendarDate, locale: Locale): string =>
  new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(utc(date));
