import { expect, test } from "@playwright/test";

test("number pages carry canonical, hreflang and Open Graph tags", async ({ page }) => {
  await page.goto("/vi/numbers/7");
  const head = page.locator("head");
  await expect(head.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/vi\/numbers\/7$/);
  await expect(head.locator('link[hreflang="en"]')).toHaveAttribute("href", /\/en\/numbers\/7$/);
  await expect(head.locator('link[hreflang="x-default"]')).toHaveAttribute(
    "href",
    /\/vi\/numbers\/7$/,
  );
  await expect(head.locator('meta[property="og:locale"]')).toHaveAttribute("content", "vi_VN");
  const image = await head.locator('meta[property="og:image"]').getAttribute("content");
  expect(image).toMatch(/\/vi\/numbers\/7\/opengraph-image/);
  const response = await page.request.get(new URL(image ?? "", page.url()).pathname);
  expect(response.headers()["content-type"]).toBe("image/png");
});

test("the sitemap lists every indexable page in both languages, without the report", async ({
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1] ?? "").pathname);
  expect(urls).toHaveLength(2 * (2 + 12));
  expect(urls).toContain("/vi/about");
  expect(urls).toContain("/en/numbers/33");
  expect(urls.some((u) => u.includes("report"))).toBe(false);
  expect(xml).toContain('hreflang="x-default"');

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Sitemap: .+\/sitemap\.xml/);
});
