import { expect, test } from "@playwright/test";

test("the form explains what is missing", async ({ page }) => {
  await page.goto("/vi");
  await page.getByRole("button", { name: "Xem các con số" }).click();
  const name = page.getByLabel("Họ và tên");
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toBeFocused();
  await expect(page.getByText("Nhập họ tên có ít nhất một chữ cái.")).toBeVisible();
  await expect(page.getByText("Nhập ngày sinh đầy đủ, gồm ngày, tháng và năm.")).toBeVisible();
});

test("a valid input opens the report in the same language", async ({ page }) => {
  await page.goto("/en");
  await page.getByLabel("Full name").fill("Lê Thu Mây");
  await page.getByLabel("Birth date").fill("1985-04-29");
  await page.getByRole("button", { name: "See my numbers" }).click();
  await expect(page).toHaveURL(/\/en\/report$/);
  await expect(page.getByRole("heading", { name: "Life Path" })).toBeVisible();
});
