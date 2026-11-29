/** Whether Y counts as a vowel (soul urge) or a consonant (personality). */
export type YRule = "vowel" | "consonant";

/**
 * The letters of a name in upper case, without Vietnamese marks or anything that is not a
 * letter A–Z: "Đặng Thị Thủy" → "DANGTHITHUY". Each word of the name is kept apart.
 */
export function nameWords(name: string): string[] {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[đĐ]/g, "D")
    .toUpperCase()
    .split(/\s+/)
    .map((word) => word.replace(/[^A-Z]/g, ""))
    .filter((word) => word.length > 0);
}

/** The letters of a whole name as one string: "Lê Thu Mây" → "LETHUMAY". */
export const plainLetters = (name: string): string => nameWords(name).join("");

/** Pythagorean letter values: A, J, S = 1 … I, R = 9. Expects one letter A–Z. */
export const letterValue = (letter: string): number => ((letter.charCodeAt(0) - 65) % 9) + 1;

const VOWELS = new Set(["A", "E", "I", "O", "U"]);

export const isVowel = (letter: string, yRule: YRule): boolean =>
  VOWELS.has(letter) || (letter === "Y" && yRule === "vowel");
