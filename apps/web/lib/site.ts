import type { Metadata } from "next";
import { LOCALES, type Locale } from "./i18n";

/**
 * The site's public origin, for canonical links, the sitemap and Open Graph. Vercel sets
 * VERCEL_PROJECT_PRODUCTION_URL at build time; SITE_URL overrides it, for a custom domain.
 */
function siteOrigin(): string {
  const { SITE_URL: site, VERCEL_PROJECT_PRODUCTION_URL: vercel } = process.env;
  // Empty values count as unset.
  if (site) return site;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = new URL(siteOrigin());

/** The same page in every locale: `/numbers/7` → { vi: "/vi/numbers/7", en: … }. */
export const localePaths = (path: string): Record<Locale | "x-default", string> => ({
  ...(Object.fromEntries(LOCALES.map((l) => [l, `/${l}${path}`])) as Record<Locale, string>),
  "x-default": `/vi${path}`,
});

/** Canonical and hreflang links plus Open Graph basics for `path` (after the locale). */
export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages: localePaths(path) },
    openGraph: {
      type: "website",
      siteName: "Numero",
      title,
      description,
      url: `/${locale}${path}`,
      locale: locale === "vi" ? "vi_VN" : "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
