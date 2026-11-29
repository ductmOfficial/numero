import type { ArrowKey, CoreValue } from "@numero/core";

/** One interpretation per number, shared by every indicator. */
export interface NumberMeaning {
  /** A short name for the number, 2–4 words: "Người tiên phong" / "The pioneer". */
  readonly title: string;
  /** Three single words or very short phrases. */
  readonly keywords: readonly [string, string, string];
  /** Two or three sentences shown on the report. */
  readonly summary: string;
  /** Two short paragraphs for the number's own page: how the trait shows in daily life. */
  readonly details: readonly [string, string];
  /** Three short sentences. */
  readonly strengths: readonly [string, string, string];
  /** Three short sentences: habits to keep an eye on, never a warning of misfortune. */
  readonly cautions: readonly [string, string, string];
}

/** A line of the birth chart. */
export interface ArrowMeaning {
  /** "Mũi tên Kế hoạch" / "Arrow of planning". */
  readonly name: string;
  /** One or two sentences when all three digits are present. */
  readonly full: string;
  /** One or two sentences when none of the three digits is present. */
  readonly empty: string;
}

export interface Content {
  readonly numbers: Readonly<Record<CoreValue, NumberMeaning>>;
  readonly arrows: Readonly<Record<ArrowKey, ArrowMeaning>>;
}
