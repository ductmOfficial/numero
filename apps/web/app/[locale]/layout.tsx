import "../globals.css";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { ThemeProvider } from "../../components/ThemeProvider";
import { DEFAULT_LOCALE, LOCALES, getMessages, isLocale } from "../../lib/i18n";
import { SITE_URL, pageMetadata } from "../../lib/site";

// Only the listed locales exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

interface LocaleParams {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale: param } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const t = getMessages(locale).meta;
  // Pages set their own canonical and alternates; these are the defaults for the rest.
  return {
    ...pageMetadata(locale, "", t.title, t.description),
    metadataBase: SITE_URL,
    title: { default: t.title, template: "%s · Numero" },
    applicationName: "Numero",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { readonly children: ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getMessages(locale).header;
  return (
    // next-themes sets data-theme before hydration, hence suppressHydrationWarning.
    <html lang={locale} suppressHydrationWarning>
      <body className="min-h-dvh bg-sen-bg font-sen text-sen-fg antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sen-md focus:bg-sen-surface focus:px-4 focus:py-2"
          >
            {t.skipToContent}
          </a>
          <SiteHeader locale={locale} />
          {children}
          <SiteFooter locale={locale} />
        </ThemeProvider>
      </body>
    </html>
  );
}
