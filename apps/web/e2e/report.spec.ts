import { expect, test } from "@playwright/test";

test.use({ timezoneId: "Asia/Ho_Chi_Minh" });

test("the report shows Mây's numbers and keeps them after a reload", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-11-29T10:00:00+07:00"));
  await page.goto("/vi");
  await page.getByLabel("Họ và tên").fill("Lê Thu Mây");
  await page.getByLabel("Ngày sinh").fill("1985-04-29");
  await page.getByRole("button", { name: "Xem các con số" }).click();

  await expect(page).toHaveURL(/\/vi\/report$/);
  const value = (name: string) =>
    page
      .getByRole("article")
      .filter({ has: page.getByRole("heading", { name }) })
      .locator("p")
      .first();
  await expect(value("Đường đời")).toContainText("11");
  await expect(page.getByText("1+9+8+5+0+4+2+9 = 38 → 3+8 = 11")).toBeVisible();
  await expect(page.getByText("Người truyền cảm hứng").first()).toBeVisible();
  await expect(value("Sứ mệnh")).toContainText("33");
  await expect(value("Linh hồn")).toContainText("7");
  await expect(value("Nhân cách")).toContainText("8");
  await expect(value("Ngày sinh")).toContainText("11");
  await expect(value("Năm cá nhân · 2026")).toContainText("7");
  await expect(value("Tháng cá nhân · tháng 11 năm 2026")).toContainText("9");
  await expect(
    page.getByText("Nội dung mang tính tham khảo và giải trí", { exact: false }),
  ).toBeVisible();

  const grid = page.getByRole("table", { name: "Lưới ngày sinh" });
  await expect(grid.getByRole("cell", { name: "Số 9: 2 lần" })).toBeVisible();
  await expect(page.getByText("Các số không có trong ngày sinh: 3, 6, 7.")).toBeVisible();

  await page.reload();
  await expect(value("Đường đời")).toContainText("11");

  await page.getByRole("link", { name: "Sửa thông tin" }).click();
  await expect(page.getByLabel("Họ và tên")).toHaveValue("Lê Thu Mây");
});

test("the report keeps names and numbers out of the title and search results", async ({ page }) => {
  await page.goto("/en/report");
  await expect(page.getByRole("heading", { name: "Nothing entered yet" })).toBeVisible();
  await expect(page).toHaveTitle("Your numbers · Numero");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
