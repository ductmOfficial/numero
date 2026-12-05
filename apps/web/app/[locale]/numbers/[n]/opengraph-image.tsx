import { CORE_VALUES } from "@numero/core";
import { getContent } from "../../../../content";
import { fill } from "../../../../lib/fill";
import { DEFAULT_LOCALE, LOCALES, getMessages, isLocale } from "../../../../lib/i18n";
import { parseCoreValue } from "../../../../lib/numbers";
import { OG_SIZE, ogImage } from "../../../../lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Numero";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => CORE_VALUES.map((n) => ({ locale, n: String(n) })));
}

export default async function Image({
  params,
}: {
  readonly params: Promise<{ locale: string; n: string }>;
}) {
  const { locale: param, n: segment } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const n = parseCoreValue(segment) ?? 1;
  const meaning = getContent(locale).numbers[n];
  return ogImage({
    mark: String(n),
    title: `${fill(getMessages(locale).numbers.heading, { n })}: ${meaning.title}`,
    subtitle: meaning.keywords.join(" · "),
  });
}
