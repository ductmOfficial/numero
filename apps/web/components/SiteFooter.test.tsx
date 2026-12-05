import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./SiteFooter";

describe("SiteFooter", () => {
  it("links to the about page and the numbers in the page's language", () => {
    render(<SiteFooter locale="en" />);
    expect(screen.getByRole("link", { name: "About Numero" })).toHaveAttribute("href", "/en/about");
    expect(screen.getByRole("link", { name: "The 12 numbers" })).toHaveAttribute(
      "href",
      "/en/numbers/1",
    );
  });
});
