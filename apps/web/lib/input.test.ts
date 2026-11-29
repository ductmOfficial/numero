import { afterEach, describe, expect, it, vi } from "vitest";
import {
  INPUT_KEY,
  clearInput,
  localToday,
  parseStoredInput,
  readStoredInput,
  saveInput,
} from "./input";

const MAY = { fullName: "Lê Thu Mây", birthDate: "1985-04-29" };

afterEach(() => {
  clearInput();
  vi.restoreAllMocks();
});

describe("parseStoredInput", () => {
  it("reads a stored input and drops extra fields", () => {
    expect(parseStoredInput(JSON.stringify({ ...MAY, extra: 1 }))).toEqual(MAY);
  });

  it.each([null, "", "not json", "null", "42", JSON.stringify({ fullName: "Mây" })])(
    "ignores %j",
    (raw) => {
      expect(parseStoredInput(raw)).toBeUndefined();
    },
  );
});

describe("saveInput and readStoredInput", () => {
  it("keep the input in session storage", () => {
    saveInput(MAY);
    expect(window.sessionStorage.getItem(INPUT_KEY)).toBe(JSON.stringify(MAY));
    expect(parseStoredInput(readStoredInput())).toEqual(MAY);
    clearInput();
    expect(readStoredInput()).toBeNull();
  });

  it("fall back to memory when storage is blocked", () => {
    const blocked = () => {
      throw new DOMException("blocked", "SecurityError");
    };
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(blocked);
    saveInput(MAY);
    expect(parseStoredInput(readStoredInput())).toEqual(MAY);
    clearInput();
    expect(readStoredInput()).toBeNull();
  });
});

describe("localToday", () => {
  it("uses the device's calendar date", () => {
    expect(localToday(new Date(2026, 10, 29, 23, 59))).toEqual({ year: 2026, month: 11, day: 29 });
  });
});
