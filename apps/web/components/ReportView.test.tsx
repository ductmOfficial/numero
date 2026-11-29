import { render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "../lib/i18n";
import { clearInput, saveInput } from "../lib/input";
import { ReportView } from "./ReportView";

const t = getMessages("vi").report;
const MAY = { fullName: "Lê Thu Mây", birthDate: "1985-04-29" };

const card = (name: string) => {
  const heading = screen.getByRole("heading", { level: 3, name });
  const article = heading.closest("article");
  if (!article) throw new Error(`No card for ${name}`);
  return within(article);
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 10, 29) });
});

afterEach(() => {
  vi.useRealTimers();
  clearInput();
});

describe("ReportView", () => {
  it("shows every number with its working", () => {
    saveInput(MAY);
    render(<ReportView locale="vi" />);
    expect(screen.getByText("Lê Thu Mây · 29 tháng 4, 1985")).toBeInTheDocument();
    const lifePath = card(t.indicators.lifePath.name);
    expect(lifePath.getByText("11")).toBeInTheDocument();
    expect(lifePath.getByText("1+9+8+5+0+4+2+9 = 38 → 3+8 = 11")).toBeInTheDocument();
    expect(lifePath.getByText("Người truyền cảm hứng")).toBeInTheDocument();
    expect(card(t.indicators.expression.name).getByText("33")).toBeInTheDocument();
    expect(card(t.indicators.soulUrge.name).getByText("7")).toBeInTheDocument();
    expect(card(t.indicators.personality.name).getByText("8")).toBeInTheDocument();
    expect(card(t.indicators.birthday.name).getByText("11")).toBeInTheDocument();
    expect(card(`${t.indicators.personalYear.name} · 2026`).getByText("7")).toBeInTheDocument();
    expect(
      card(`${t.indicators.personalMonth.name} · tháng 11 năm 2026`).getByText("9"),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: t.edit })).toHaveAttribute("href", "/vi");
  });

  it("explains a number that cannot be worked out", () => {
    saveInput({ fullName: "Ai", birthDate: "1985-04-29" });
    render(<ReportView locale="en" />);
    const en = getMessages("en").report;
    // A I: only vowels, so there is no personality number.
    expect(card(en.indicators.expression.name).getByText("1")).toBeInTheDocument();
    const personality = card(en.indicators.personality.name);
    expect(personality.getByText("—")).toBeInTheDocument();
    expect(personality.getByText(en.missing.personality)).toBeInTheDocument();
  });

  it.each([
    ["nothing is kept", undefined],
    ["the kept date is not a date", { fullName: "Mây", birthDate: "1985-02-30" }],
    ["the kept date is after today", { fullName: "Mây", birthDate: "2027-01-01" }],
  ])("asks for the details when %s", (_, input) => {
    if (input) saveInput(input);
    render(<ReportView locale="vi" />);
    expect(screen.getByRole("heading", { name: t.empty.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: t.empty.action })).toHaveAttribute("href", "/vi");
  });

  it("shows nothing personal on the server", () => {
    saveInput(MAY);
    const html = renderToString(<ReportView locale="vi" />);
    expect(html).toContain(t.loading);
    expect(html).not.toContain("Mây");
  });
});
