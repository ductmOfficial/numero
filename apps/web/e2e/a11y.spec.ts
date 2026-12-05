import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/vi",
  "/en",
  "/vi/report",
  "/vi/numbers/11",
  "/en/numbers/7",
  "/vi/about",
  "/vi/no-such-page",
];

for (const colorScheme of ["light", "dark"] as const) {
  for (const path of PAGES) {
    test(`${path} has no accessibility violations (${colorScheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(violations).toEqual([]);
    });
  }

  test(`a full report has no accessibility violations (${colorScheme})`, async ({ page }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem(
        "numero.input.v1",
        JSON.stringify({ fullName: "Lê Thu Mây", birthDate: "1985-04-29" }),
      );
    });
    await page.emulateMedia({ colorScheme });
    await page.goto("/vi/report");
    await expect(page.getByRole("table", { name: "Lưới ngày sinh" })).toBeVisible();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations).toEqual([]);
  });
}
