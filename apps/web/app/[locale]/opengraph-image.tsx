import { DEFAULT_LOCALE, LOCALES, getMessages, isLocale } from "../../lib/i18n";
import { OG_SIZE, ogImage } from "../../lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Numero";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Image({ params }: { readonly params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getMessages(isLocale(locale) ? locale : DEFAULT_LOCALE).home;
  return ogImage({ mark: "1–9", title: t.title, subtitle: t.lead });
}
