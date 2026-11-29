import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "../lib/i18n";
import { INPUT_KEY, clearInput } from "../lib/input";
import { InputForm } from "./InputForm";

const push = vi.fn<(href: string) => void>();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const t = getMessages("vi").form;

function renderForm() {
  render(<InputForm locale="vi" t={t} />);
  return {
    name: screen.getByLabelText(t.fullName),
    date: screen.getByLabelText(t.birthDate),
    submit: screen.getByRole("button", { name: t.submit }),
  };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(2026, 10, 29) });
});

afterEach(() => {
  vi.useRealTimers();
  clearInput();
  push.mockReset();
});

describe("InputForm", () => {
  it("shows an error on each empty field and focuses the first", async () => {
    const user = userEvent.setup();
    const { name, date, submit } = renderForm();
    await user.click(submit);
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name).toHaveAccessibleDescription(
      expect.stringContaining(t.errors["no-letters"]) as string,
    );
    expect(date).toHaveAccessibleDescription(t.errors.invalid);
    expect(name).toHaveFocus();
    expect(push).not.toHaveBeenCalled();
  });

  it("rejects a birth date after today", async () => {
    const user = userEvent.setup();
    const { name, date, submit } = renderForm();
    await user.type(name, "Mây");
    await user.type(date, "2026-11-30");
    await user.click(submit);
    expect(date).toHaveAccessibleDescription(t.errors["in-future"]);
    expect(date).toHaveFocus();
    expect(name).not.toHaveAttribute("aria-invalid");
  });

  it("rejects a birth date before 1900", async () => {
    const user = userEvent.setup();
    const { name, date, submit } = renderForm();
    await user.type(name, "Mây");
    await user.type(date, "1899-12-31");
    await user.click(submit);
    expect(date).toHaveAccessibleDescription(t.errors["too-early"]);
  });

  it("keeps a valid input for this tab and opens the report", async () => {
    const user = userEvent.setup();
    const { name, date, submit } = renderForm();
    await user.type(name, "  Lê Thu Mây ");
    await user.type(date, "1985-04-29");
    await user.click(submit);
    expect(JSON.parse(window.sessionStorage.getItem(INPUT_KEY) ?? "")).toEqual({
      fullName: "Lê Thu Mây",
      birthDate: "1985-04-29",
    });
    expect(push).toHaveBeenCalledWith("/vi/report");
  });

  it("renders empty fields on the server, where storage does not exist", () => {
    window.sessionStorage.setItem(
      INPUT_KEY,
      JSON.stringify({ fullName: "Lê Thu Mây", birthDate: "1985-04-29" }),
    );
    const html = renderToString(<InputForm locale="vi" t={t} />);
    expect(html).not.toContain("Lê Thu Mây");
  });

  it("starts from the input kept for this tab", () => {
    window.sessionStorage.setItem(
      INPUT_KEY,
      JSON.stringify({ fullName: "Lê Thu Mây", birthDate: "1985-04-29" }),
    );
    const { name, date } = renderForm();
    expect(name).toHaveValue("Lê Thu Mây");
    expect(date).toHaveValue("1985-04-29");
  });
});
