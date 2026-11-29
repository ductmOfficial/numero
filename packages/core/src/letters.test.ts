import { describe, expect, it } from "vitest";
import { isVowel, letterValue, nameWords, plainLetters } from "./letters.js";

describe("nameWords and plainLetters", () => {
  it("drops Vietnamese marks and turns đ into D", () => {
    expect(nameWords("Đặng Thị Thủy")).toEqual(["DANG", "THI", "THUY"]);
    expect(plainLetters("Lê Thu Mây")).toBe("LETHUMAY");
  });

  it("reads decomposed and precomposed marks the same way", () => {
    const composed = "Nguyễn Đức Thủy";
    expect(plainLetters(composed.normalize("NFD"))).toBe(plainLetters(composed.normalize("NFC")));
    expect(plainLetters(composed)).toBe("NGUYENDUCTHUY");
  });

  it("ignores anything that is not a letter and extra spaces", () => {
    expect(nameWords("  anh-thư  O'Neil 2nd ")).toEqual(["ANHTHU", "ONEIL", "ND"]);
    expect(nameWords("123 !!")).toEqual([]);
  });
});

describe("letterValue", () => {
  it("follows the Pythagorean table A=1 … I=9, J=1 … R=9, S=1 … Z=8", () => {
    const values = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ").map(letterValue);
    expect(values).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8,
    ]);
  });
});

describe("isVowel", () => {
  it("treats A E I O U as vowels", () => {
    expect(Array.from("AEIOU").every((c) => isVowel(c, "consonant"))).toBe(true);
    expect(isVowel("B", "vowel")).toBe(false);
  });

  it("follows the Y rule", () => {
    expect(isVowel("Y", "vowel")).toBe(true);
    expect(isVowel("Y", "consonant")).toBe(false);
  });
});
