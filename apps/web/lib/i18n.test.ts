import { describe, expect, it } from "vitest";
import { LOCALES, getMessages, isLocale, otherLocale, switchLocalePath } from "./i18n";

interface Tree {
  readonly [key: string]: string | readonly string[] | Tree;
}

/** Every key path of a nested message object, such as "header.themes.dark" or "x.body.1". */
const keys = (tree: Tree, prefix = ""): string[] =>
  Object.entries(tree).flatMap(([k, v]) =>
    typeof v === "string"
      ? [`${prefix}${k}`]
      : Array.isArray(v)
        ? v.map((_, i) => `${prefix}${k}.${String(i)}`)
        : keys(v as Tree, `${prefix}${k}.`),
  );

describe("messages", () => {
  it("has the same keys, all filled in, in every locale", () => {
    const expected = keys(getMessages("vi"));
    for (const l of LOCALES) expect(keys(getMessages(l))).toEqual(expected);
    for (const l of LOCALES)
      for (const value of JSON.stringify(getMessages(l)).match(/"[^"]*"/g) ?? [])
        expect(value).not.toBe('""');
  });

  it("falls back to Vietnamese for an unknown locale", () => {
    expect(getMessages("fr")).toBe(getMessages("vi"));
    expect(getMessages("en").home.title).toBe("Pythagorean numerology");
  });
});

describe("locales", () => {
  it("recognises the supported locales only", () => {
    expect(isLocale("vi")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("offers the other locale", () => {
    expect(otherLocale("vi")).toBe("en");
    expect(otherLocale("en")).toBe("vi");
  });

  it("swaps the locale segment of a path", () => {
    expect(switchLocalePath("/vi", "en")).toBe("/en");
    expect(switchLocalePath("/vi/numbers/7", "en")).toBe("/en/numbers/7");
    expect(switchLocalePath("/en/", "vi")).toBe("/vi");
    expect(switchLocalePath("/", "en")).toBe("/en");
    expect(switchLocalePath("/numbers/7", "vi")).toBe("/vi/numbers/7");
  });
});
