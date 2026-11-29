import { expect, test } from "@playwright/test";

const NAME = "Lê Thu Mây";
const DATE = "1985-04-29";

/** Every way the input could show up in a request. */
const NEEDLES = [
  NAME,
  encodeURIComponent(NAME),
  NAME.normalize("NFD"),
  "Mây",
  encodeURIComponent("Mây"),
  "LETHUMAY",
  DATE,
  "19850429",
  "29/04/1985",
  "29-04-1985",
];

test("the name and birth date never leave the browser", async ({ page }) => {
  const sent: string[] = [];
  page.on("request", (request) => {
    sent.push(`${request.method()} ${request.url()}\n${request.postData() ?? ""}`);
  });

  await page.goto("/vi");
  await page.getByLabel("Họ và tên").fill(NAME);
  await page.getByLabel("Ngày sinh").fill(DATE);
  await page.getByRole("button", { name: "Xem các con số" }).click();
  await expect(page).toHaveURL(/\/vi\/report$/);
  await expect(page.getByText(`${NAME} · 29 tháng 4, 1985`)).toBeVisible();

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Tải ảnh" }).click(),
  ]);
  await download.path();

  // The other language reads the same input from this tab.
  await page.getByRole("link", { name: "Read in English" }).click();
  await expect(page).toHaveURL(/\/en\/report$/);
  await expect(page.getByText(`${NAME} · 29 April 1985`)).toBeVisible();
  await page.reload();
  await expect(page.getByText(`${NAME} · 29 April 1985`)).toBeVisible();

  expect(sent.length).toBeGreaterThan(0);
  for (const request of sent) {
    for (const needle of NEEDLES) expect(request).not.toContain(needle);
  }

  // Kept for this tab only: nothing in cookies or local storage.
  expect(await page.context().cookies()).toEqual([]);
  const local = await page.evaluate(() => JSON.stringify(window.localStorage));
  for (const needle of NEEDLES) expect(local).not.toContain(needle);
  expect(await page.title()).not.toContain("Mây");
});

test("a new tab starts without the input", async ({ page, context }) => {
  await page.goto("/vi");
  await page.getByLabel("Họ và tên").fill(NAME);
  await page.getByLabel("Ngày sinh").fill(DATE);
  await page.getByRole("button", { name: "Xem các con số" }).click();
  await expect(page).toHaveURL(/\/vi\/report$/);

  const other = await context.newPage();
  await other.goto("/vi/report");
  await expect(other.getByRole("heading", { name: "Chưa có thông tin" })).toBeVisible();
});
