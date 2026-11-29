import { CORE_VALUES } from "@numero/core";
import type { MetadataRoute } from "next";
import { LOCALES } from "../lib/i18n";
import { SITE_URL, localePaths } from "../lib/site";

export const dynamic = "force-static";

const absolute = (path: string) => new URL(path, SITE_URL).toString();

/** Every indexable page in every locale, each listing its translations. The report is left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", ...CORE_VALUES.map((n) => `/numbers/${String(n)}`)];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(localePaths(path)).map(([l, p]) => [l, absolute(p)]),
    );
    return LOCALES.map((locale) => ({
      url: absolute(`/${locale}${path}`),
      alternates: { languages },
    }));
  });
}
