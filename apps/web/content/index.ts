import type { Locale } from "../lib/i18n";
import { en } from "./en";
import type { Content } from "./types";
import { vi } from "./vi";

export type { ArrowMeaning, Content, NumberMeaning } from "./types";

const CONTENT: Record<Locale, Content> = { vi, en };

/** The interpretation text for a locale. */
export const getContent = (locale: Locale): Content => CONTENT[locale];
