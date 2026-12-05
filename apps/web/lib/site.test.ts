import { afterEach, describe, expect, it, vi } from "vitest";
import { localePaths, pageMetadata } from "./site";

describe("localePaths", () => {
  it("lists the page in every locale with Vietnamese as the default", () => {
    expect(localePaths("/numbers/7")).toEqual({
      vi: "/vi/numbers/7",
      en: "/en/numbers/7",
      "x-default": "/vi/numbers/7",
    });
  });
});

describe("pageMetadata", () => {
  it("sets the canonical link, alternates and Open Graph for the page", () => {
    const meta = pageMetadata("en", "/about", "About Numero", "How it works");
    expect(meta.alternates).toEqual({
      canonical: "/en/about",
      languages: { vi: "/vi/about", en: "/en/about", "x-default": "/vi/about" },
    });
    expect(meta.openGraph).toMatchObject({
      url: "/en/about",
      locale: "en_GB",
      title: "About Numero",
    });
    expect(pageMetadata("vi", "", "Numero", "").openGraph).toMatchObject({
      url: "/vi",
      locale: "vi_VN",
    });
  });
});

describe("SITE_URL", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  const load = async () => (await import("./site")).SITE_URL.toString();

  it("prefers SITE_URL, then Vercel's production address, then localhost", async () => {
    vi.stubEnv("SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    expect(await load()).toBe("http://localhost:3000/");
    vi.resetModules();
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "numero.example.app");
    expect(await load()).toBe("https://numero.example.app/");
    vi.resetModules();
    vi.stubEnv("SITE_URL", "https://numero.example.com");
    expect(await load()).toBe("https://numero.example.com/");
  });
});
