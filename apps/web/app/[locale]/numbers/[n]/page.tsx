import { CORE_VALUES } from "@numero/core";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NumberList } from "../../../../components/NumberList";
import { ShareLink } from "../../../../components/ShareLink";
import { getContent } from "../../../../content";
import { fill } from "../../../../lib/fill";
import { DEFAULT_LOCALE, getMessages, isLocale } from "../../../../lib/i18n";
import { indicatorsFor, isMaster, neighbours, parseCoreValue } from "../../../../lib/numbers";
import { pageMetadata } from "../../../../lib/site";

// Only 1–9, 11, 22 and 33 exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return CORE_VALUES.map((n) => ({ n: String(n) }));
}

interface NumberParams {
  readonly params: Promise<{ locale: string; n: string }>;
}

async function resolve(params: NumberParams["params"]) {
  const { locale: param, n: segment } = await params;
  const locale = isLocale(param) ? param : DEFAULT_LOCALE;
  const n = parseCoreValue(segment);
  if (n === undefined) notFound();
  return { locale, n, meaning: getContent(locale).numbers[n], t: getMessages(locale) };
}

export async function generateMetadata({ params }: NumberParams): Promise<Metadata> {
  const { locale, n, meaning, t } = await resolve(params);
  return pageMetadata(
    locale,
    `/numbers/${String(n)}`,
    fill(t.numbers.metaTitle, { n, title: meaning.title }),
    meaning.summary,
  );
}

export default async function NumberPage({ params }: NumberParams) {
  const { locale, n, meaning, t } = await resolve(params);
  const { previous, next } = neighbours(n);
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-6xl font-semibold tabular-nums text-sen-accent-text" aria-hidden="true">
        {n}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">
        <span className="sr-only">{fill(t.numbers.heading, { n })}: </span>
        {meaning.title}
      </h1>
      <p className="mt-2 text-sen-fg-muted">
        <span className="sr-only">{t.numbers.keywords}: </span>
        {meaning.keywords.join(" · ")}
      </p>
      <p className="mt-6 text-lg">{meaning.summary}</p>
      {meaning.details.map((paragraph) => (
        <p key={paragraph} className="mt-4">
          {paragraph}
        </p>
      ))}
      {isMaster(n) && <p className="mt-4 text-sm text-sen-fg-muted">{t.numbers.master}</p>}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <section aria-labelledby="strengths-title">
          <h2 id="strengths-title" className="text-xl font-semibold">
            {t.numbers.strengths}
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {meaning.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="cautions-title">
          <h2 id="cautions-title" className="text-xl font-semibold">
            {t.numbers.cautions}
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {meaning.cautions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="appears-title" className="mt-8">
        <h2 id="appears-title" className="text-xl font-semibold">
          {fill(t.numbers.appearsIn, { n })}
        </h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {indicatorsFor(n).map((key) => (
            <li key={key} className="rounded-sen-full border border-sen-border px-3 py-1 text-sm">
              {t.report.indicators[key].name}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-col gap-4">
        <ShareLink
          title={fill(t.numbers.metaTitle, { n, title: meaning.title })}
          label={t.numbers.share}
          copied={t.numbers.copied}
        />
        <p>
          <Link href={`/${locale}`} className="underline underline-offset-4">
            {t.numbers.calculate}
          </Link>
        </p>
      </div>

      <nav aria-label={t.numbers.listTitle} className="mt-10 border-t border-sen-border pt-6">
        <div className="flex justify-between gap-4">
          <Link
            href={`/${locale}/numbers/${String(previous)}`}
            className="underline underline-offset-4"
          >
            ← {t.numbers.previous}: {previous}
          </Link>
          <Link
            href={`/${locale}/numbers/${String(next)}`}
            className="underline underline-offset-4"
          >
            {t.numbers.next}: {next} →
          </Link>
        </div>
        <NumberList locale={locale} current={n} />
      </nav>

      <p className="mt-10 text-sm text-sen-fg-muted">{t.home.disclaimer}</p>
    </main>
  );
}
