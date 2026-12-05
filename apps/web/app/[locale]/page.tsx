import type { Metadata } from "next";
import { InputForm } from "../../components/InputForm";
import { NumberList } from "../../components/NumberList";
import { DEFAULT_LOCALE, getMessages, isLocale } from "../../lib/i18n";
import { pageMetadata } from "../../lib/site";

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: param } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const t = getMessages(locale).meta;
  // An absolute title: the home page is not "… · Numero".
  return { ...pageMetadata(locale, "", t.title, t.description), title: { absolute: t.title } };
}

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
      <section aria-labelledby="numbers-title" className="mt-10">
        <h2 id="numbers-title" className="text-xl font-semibold">
          {t.numbers.listTitle}
        </h2>
        <p className="mt-1 text-sm text-sen-fg-muted">{t.numbers.listIntro}</p>
        <NumberList locale={locale} />
      </section>
      <p className="mt-8 text-sm text-sen-fg-muted">{t.home.disclaimer}</p>
    </main>
  );
}
