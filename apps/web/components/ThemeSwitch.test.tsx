import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getMessages } from "../lib/i18n";
import { ThemeProvider } from "./ThemeProvider";
import { ThemeSwitch } from "./ThemeSwitch";

const t = getMessages("vi").header;

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  // jsdom has no matchMedia; next-themes reads it for the system theme.
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: false,
      media: query,
      addListener: vi.fn(),
      removeListener: vi.fn(),
    })),
  );
});

const renderSwitch = () =>
  render(
    <ThemeProvider>
      <ThemeSwitch label={t.theme} names={t.themes} />
    </ThemeProvider>,
  );

describe("ThemeSwitch", () => {
  it("is a labelled group that starts on the system theme", () => {
    renderSwitch();
    expect(screen.getByRole("group", { name: "Giao diện" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Theo máy" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByRole("button", { name: "Tối" })).toHaveAttribute("aria-pressed", "false");
  });

  it("switches the page theme and remembers the choice", async () => {
    renderSwitch();
    await userEvent.click(screen.getByRole("button", { name: "Tối" }));
    expect(screen.getByRole("button", { name: "Tối" })).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(localStorage.getItem("theme")).toBe("dark");

    await userEvent.click(screen.getByRole("button", { name: "Sáng" }));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });
});
