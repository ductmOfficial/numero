import type { Metadata } from "next";
import { ReportView } from "../../../components/ReportView";
import { DEFAULT_LOCALE, getMessages, isLocale } from "../../../lib/i18n";
import { pageMetadata } from "../../../lib/site";

interface ReportParams {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ReportParams): Promise<Metadata> {
  const { locale: param } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const t = getMessages(locale);
  // The report holds personal numbers: keep it out of search results.
  return {
    ...pageMetadata(locale, "/report", t.report.metaTitle, t.meta.description),
    robots: { index: false, follow: true },
  };
}

export default async function ReportPage({ params }: ReportParams) {
  const { locale: param } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const t = getMessages(locale).report;
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
      <div className="mt-4">
        <ReportView locale={locale} />
      </div>
      <p className="mt-10 border-t border-sen-border pt-4 text-sm text-sen-fg-muted">
        {t.disclaimer}
      </p>
    </main>
  );
}
