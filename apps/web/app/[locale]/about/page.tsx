import type { Metadata } from "next";
import { DEFAULT_LOCALE, getMessages, isLocale } from "../../../lib/i18n";
import { pageMetadata } from "../../../lib/site";

interface AboutParams {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutParams): Promise<Metadata> {
  const { locale: param } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const t = getMessages(locale).about;
  return pageMetadata(locale, "/about", t.metaTitle, t.description);
}

function Section({
  id,
  title,
  body,
}: {
  readonly id: string;
  readonly title: string;
  readonly body: string | readonly string[];
}) {
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      {(typeof body === "string" ? [body] : body).map((paragraph) => (
        <p key={paragraph} className="mt-3">
          {paragraph}
        </p>
      ))}
    </section>
  );
}

export default async function AboutPage({ params }: AboutParams) {
  const { locale: param } = await params;
  const t = getMessages(isLocale(param) ? param : DEFAULT_LOCALE).about;
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-4 text-lg">{t.lead}</p>
      <Section id="method" title={t.method.title} body={t.method.body} />
      <Section id="y-rule" title={t.y.title} body={t.y.body} />
      <Section id="personal-year" title={t.year.title} body={t.year.body} />
      <Section id="privacy" title={t.privacy.title} body={t.privacy.body} />
      <Section id="disclaimer" title={t.disclaimer.title} body={t.disclaimer.body} />
    </main>
  );
}
