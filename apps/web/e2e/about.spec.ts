import { expect, test } from "@playwright/test";

test("the footer leads to the about page, which explains the method and privacy", async ({
  page,
}) => {
  await page.goto("/vi");
  await page.getByRole("contentinfo").getByRole("link", { name: "Về Numero" }).click();
  await expect(page).toHaveURL(/\/vi\/about$/);
  await expect(page).toHaveTitle("Về Numero · Numero");
  for (const heading of ["Cách tính", "Chữ Y", "Năm và tháng cá nhân", "Dữ liệu của bạn"]) {
    await expect(page.getByRole("heading", { level: 2, name: heading })).toBeVisible();
  }
  await expect(
    page.getByText("Đường đời 11 khi cộng tất cả và 2 khi rút gọn từng phần", { exact: false }),
  ).toBeVisible();
});
