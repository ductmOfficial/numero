import { describe, expect, it } from "vitest";
import { InvalidInputError, createReport, validateInput } from "./report.js";

const today = { year: 2026, month: 11, day: 29 };

describe("validateInput", () => {
  it("accepts a name with letters and a date from 1900 to today", () => {
    expect(validateInput({ fullName: "Mây", birthDate: "1900-01-01" }, today)).toEqual([]);
    expect(validateInput({ fullName: "Mây", birthDate: "2026-11-29" }, today)).toEqual([]);
  });

  it("reports each problem by field", () => {
    expect(validateInput({ fullName: " 12 ", birthDate: "2026-02-30" }, today)).toEqual([
      { field: "fullName", code: "no-letters" },
      { field: "birthDate", code: "invalid" },
    ]);
    expect(validateInput({ fullName: "Mây", birthDate: "1899-12-31" }, today)).toEqual([
      { field: "birthDate", code: "too-early" },
    ]);
    expect(validateInput({ fullName: "Mây", birthDate: "2026-11-30" }, today)).toEqual([
      { field: "birthDate", code: "in-future" },
    ]);
  });
});

describe("createReport", () => {
  it("collects every number with the default options", () => {
    const report = createReport({ fullName: "Lê Thu Mây", birthDate: "1985-04-29" }, today);
    expect({
      lifePath: report.lifePath.value,
      expression: report.expression?.value,
      soulUrge: report.soulUrge?.value,
      personality: report.personality?.value,
      birthday: report.birthday.value,
      personalYear: report.personalYear.value,
      personalMonth: report.personalMonth.value,
    }).toEqual({
      lifePath: 11,
      expression: 33,
      soulUrge: 7,
      personality: 8,
      birthday: 11,
      personalYear: 7,
      personalMonth: 9,
    });
    expect(report.chart.fullArrows).toEqual(["emotion", "determination"]);
  });

  it("follows the options it is given", () => {
    const report = createReport({ fullName: "Lê Thu Mây", birthDate: "1985-04-29" }, today, {
      method: "reduce-parts",
      yRule: "consonant",
    });
    expect(report.lifePath.value).toBe(2);
    expect(report.soulUrge?.value).toBe(9);
  });

  it("throws on input that does not validate", () => {
    const run = () => createReport({ fullName: "", birthDate: "1985-04-31" }, today);
    expect(run).toThrow(InvalidInputError);
    expect(run).toThrow("Invalid input: fullName no-letters, birthDate invalid");
  });
});
