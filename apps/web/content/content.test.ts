import { ARROWS, type ArrowKey, CORE_VALUES } from "@numero/core";
import { describe, expect, it } from "vitest";
import { LOCALES } from "../lib/i18n";
import { getContent } from "./index";

const ARROW_KEYS = Object.keys(ARROWS) as ArrowKey[];

/** Every string inside a value, however deeply nested. */
const strings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : typeof value === "object" && value !== null
      ? Object.values(value).flatMap(strings)
      : [];

describe.each(LOCALES)("content (%s)", (locale) => {
  const content = getContent(locale);

  it("has a meaning for every number and nothing else", () => {
    expect(
      Object.keys(content.numbers)
        .map(Number)
        .sort((a, b) => a - b),
    ).toEqual([...CORE_VALUES]);
  });

  it("has a text for every arrow and nothing else", () => {
    expect(Object.keys(content.arrows).sort()).toEqual([...ARROW_KEYS].sort());
  });

  it("names each arrow's digits in its texts", () => {
    for (const key of ARROW_KEYS) {
      for (const text of [content.arrows[key].full, content.arrows[key].empty]) {
        for (const digit of ARROWS[key]) expect(text).toContain(String(digit));
      }
    }
  });

  it("keeps to the tone rules in docs/CONTENT.md", () => {
    for (const text of strings(content)) {
      expect(text.trim()).toBe(text);
      expect(text.length).toBeGreaterThan(0);
      expect(text).not.toMatch(/[!*_#`]/);
    }
  });
});
