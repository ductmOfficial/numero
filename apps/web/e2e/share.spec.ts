import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

/** Width and height from a PNG's IHDR chunk. */
const pngSize = (png: Buffer) => ({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) });

test("the share image downloads as a 1080×1350 PNG", async ({ page }) => {
  await page.goto("/vi");
  await page.getByLabel("Họ và tên").fill("Lê Thu Mây");
  await page.getByLabel("Ngày sinh").fill("1985-04-29");
  await page.getByRole("button", { name: "Xem các con số" }).click();

  await expect(
    page.getByRole("img", { name: /^Ảnh chia sẻ: Đường đời 11, Sứ mệnh 33/ }),
  ).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Tải ảnh" }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("numero.png");
  const png = await readFile(await download.path());
  expect(png.subarray(1, 4).toString()).toBe("PNG");
  expect(pngSize(png)).toEqual({ width: 1080, height: 1350 });
});
