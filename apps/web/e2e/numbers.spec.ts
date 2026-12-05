import { expect, test } from "@playwright/test";

test("the home page links to every number page", async ({ page }) => {
  await page.goto("/vi");
  const list = page.getByRole("region", { name: "12 con số" });
  await expect(list.getByRole("link")).toHaveCount(12);
  await list.getByRole("link", { name: /^11/ }).click();
  await expect(page).toHaveURL(/\/vi\/numbers\/11$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Số 11: Người truyền cảm hứng");
  await expect(page).toHaveTitle("Số 11: Người truyền cảm hứng · Numero");
  await expect(page.getByText("11, 22 và 33 là số bậc thầy", { exact: false })).toBeVisible();
});

test("a number page names the indicators it can be and links to its neighbours", async ({
  page,
}) => {
  await page.goto("/en/numbers/33");
  const appears = page.getByRole("region", { name: "33 can be your" });
  await expect(appears.getByRole("listitem")).toHaveCount(6);
  await expect(appears.getByText("Birthday")).toHaveCount(0);
  await page.getByRole("link", { name: "Next number: 1 →" }).click();
  await expect(page).toHaveURL(/\/en\/numbers\/1$/);
  await page.getByRole("link", { name: "Tiếng Việt" }).click();
  await expect(page).toHaveURL(/\/vi\/numbers\/1$/);
});

test("numbers outside 1–9, 11, 22 and 33 do not exist", async ({ page }) => {
  for (const path of ["/vi/numbers/10", "/vi/numbers/0", "/en/numbers/44"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
  }
});

test("each number on the report leads to its page", async ({ page }) => {
  await page.addInitScript(() => {
    window.sessionStorage.setItem(
      "numero.input.v1",
      JSON.stringify({ fullName: "Lê Thu Mây", birthDate: "1985-04-29" }),
    );
  });
  await page.goto("/vi/report");
  await page.getByRole("link", { name: "Đọc thêm về số 33" }).click();
  await expect(page).toHaveURL(/\/vi\/numbers\/33$/);
});
