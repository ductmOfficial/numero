import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SiteHeader } from "./SiteHeader";

const pathname = vi.hoisted(() => ({ current: "/vi" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));

describe("SiteHeader", () => {
  it("links home and to the same page in English", () => {
    pathname.current = "/vi/numbers/7";
    render(<SiteHeader locale="vi" />);
    expect(screen.getByRole("link", { name: "Numero, về trang chủ" })).toHaveAttribute(
      "href",
      "/vi",
    );
    const english = screen.getByRole("link", { name: "Read in English" });
    expect(english).toHaveAttribute("href", "/en/numbers/7");
    expect(english).toHaveAttribute("hreflang", "en");
    expect(english).toHaveAttribute("lang", "en");
    expect(english).toHaveTextContent("English");
  });

  it("offers Vietnamese on English pages", () => {
    pathname.current = "/en";
    render(<SiteHeader locale="en" />);
    expect(screen.getByRole("link", { name: "Đọc bằng tiếng Việt" })).toHaveAttribute(
      "href",
      "/vi",
    );
    expect(screen.getByRole("group", { name: "Theme" })).toBeInTheDocument();
  });
});
