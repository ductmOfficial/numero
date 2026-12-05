import Link from "next/link";
import { type Locale, getMessages } from "../lib/i18n";

export function SiteFooter({ locale }: { readonly locale: Locale }) {
  const t = getMessages(locale).footer;
  return (
    <footer className="mt-10 border-t border-sen-border">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Numero">
          <ul className="flex gap-4">
            <li>
              <Link href={`/${locale}/about`} className="underline underline-offset-4">
                {t.about}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/numbers/1`} className="underline underline-offset-4">
                {t.numbers}
              </Link>
            </li>
          </ul>
        </nav>
        <p className="text-sen-fg-muted">{t.note}</p>
      </div>
    </footer>
  );
}
