import { expect, test } from "@playwright/test";

test("the root opens the Vietnamese home page", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/vi$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "vi");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Thần số học Pitago");
  await expect(page).toHaveTitle("Numero · Thần số học Pitago");
});

test("the language link opens the same page in English and back", async ({ page }) => {
  await page.goto("/vi");
  await page.getByRole("link", { name: "Read in English" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pythagorean numerology");

  await page.getByRole("link", { name: "Đọc bằng tiếng Việt" }).click();
  await expect(page).toHaveURL(/\/vi$/);
});

test("the theme switch changes the theme and keeps it after a reload", async ({ page }) => {
  await page.goto("/vi");
  const dark = page.getByRole("button", { name: "Tối" });
  await dark.click();
  await expect(dark).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Tối" })).toHaveAttribute("aria-pressed", "true");
});

test("the skip link moves to the main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "Keyboard navigation is checked on desktop");
  await page.goto("/vi");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Bỏ qua, tới nội dung chính" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("an unknown page is a 404 in the page's language", async ({ page }) => {
  const response = await page.goto("/en/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await page.getByRole("link", { name: "Back to the home page" }).click();
  await expect(page).toHaveURL(/\/en$/);
});
