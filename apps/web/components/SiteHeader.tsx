import Link from "next/link";
import { type Locale, getMessages, otherLocale } from "../lib/i18n";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

export function SiteHeader({ locale }: { readonly locale: Locale }) {
  const t = getMessages(locale).header;
  const other = otherLocale(locale);
  return (
    <header className="border-b border-sen-border">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href={`/${locale}`} aria-label={t.home} className="text-lg font-semibold text-sen-fg">
          Numero
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <LocaleSwitch to={other} text={t.otherLanguage} label={t.otherLanguageLabel} />
          <ThemeSwitch label={t.theme} names={t.themes} />
        </div>
      </div>
    </header>
  );
}
