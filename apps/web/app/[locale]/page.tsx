import { InputForm } from "../../components/InputForm";
import { DEFAULT_LOCALE, getMessages, isLocale } from "../../lib/i18n";

export default async function HomePage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: param } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const t = getMessages(locale);
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t.home.title}</h1>
      <p className="mt-4 text-lg">{t.home.lead}</p>
      <section className="mt-8 max-w-md">
        <InputForm locale={locale} t={t.form} />
      </section>
      <p className="mt-8 text-sen-fg-muted">{t.home.privacy}</p>
      <p className="mt-2 text-sm text-sen-fg-muted">{t.home.disclaimer}</p>
    </main>
  );
}
