"use client";

import {
  type CalendarDate,
  type Report,
  createReport,
  parseDate,
  validateInput,
} from "@numero/core";
import Link from "next/link";
import { getContent } from "../content";
import { BirthChart } from "./BirthChart";
import { type Locale, getMessages } from "../lib/i18n";
import { fill } from "../lib/fill";
import { formatDate, formatMonth } from "../lib/format";
import { localToday } from "../lib/input";
import { useStoredInput } from "../lib/useStoredInput";
import { NumberCard } from "./NumberCard";
import { ShareImage } from "./ShareImage";

const CORE = ["lifePath", "expression", "soulUrge", "personality", "birthday"] as const;
type Indicator = (typeof CORE)[number] | "personalYear" | "personalMonth";

interface Worked {
  readonly fullName: string;
  readonly birthDate: CalendarDate;
  readonly today: CalendarDate;
  readonly report: Report;
}

/** The report, or undefined when the kept input is no longer valid (edited by hand, say). */
function work(fullName: string, birthDate: string): Worked | undefined {
  const date = parseDate(birthDate);
  const today = localToday();
  if (!date || validateInput({ fullName, birthDate }, today).length > 0) return undefined;
  return { fullName, birthDate: date, today, report: createReport({ fullName, birthDate }, today) };
}

/** The report for the input kept in this tab, worked out in the browser. */
export function ReportView({ locale }: { readonly locale: Locale }) {
  const messages = getMessages(locale);
  const t = messages.report;
  const { numbers, arrows } = getContent(locale);
  const stored = useStoredInput();
  if (!stored.ready) return <p role="status">{t.loading}</p>;
  const worked = stored.input && work(stored.input.fullName, stored.input.birthDate);
  if (!worked) {
    return (
      <section aria-labelledby="empty-title">
        <h2 id="empty-title" className="text-xl font-semibold">
          {t.empty.title}
        </h2>
        <p className="mt-2">{t.empty.body}</p>
        <p className="mt-4">
          <Link href={`/${locale}`} className="underline underline-offset-4">
            {t.empty.action}
          </Link>
        </p>
      </section>
    );
  }

  const { report, today } = worked;
  const missing: Partial<Record<Indicator, string>> = t.missing;
  const card = (key: Indicator, extra?: string) => (
    <li key={key}>
      <NumberCard
        name={extra ? `${t.indicators[key].name} · ${extra}` : t.indicators[key].name}
        intro={t.indicators[key].intro}
        reading={report[key]}
        meaning={report[key] && numbers[report[key].value]}
        missing={missing[key]}
        workingLabel={t.working}
        more={
          report[key] && {
            href: `/${locale}/numbers/${String(report[key].value)}`,
            text: fill(messages.numbers.readMore, { n: report[key].value }),
          }
        }
      />
    </li>
  );

  return (
    <>
      <p className="text-lg">
        {worked.fullName} · {formatDate(worked.birthDate, locale)}
      </p>
      <p className="mt-3">
        <Link href={`/${locale}`} className="underline underline-offset-4">
          {t.edit}
        </Link>
      </p>

      <section aria-labelledby="core-title" className="mt-8">
        <h2 id="core-title" className="text-xl font-semibold">
          {t.core}
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">{CORE.map((key) => card(key))}</ul>
      </section>

      <section aria-labelledby="cycles-title" className="mt-8">
        <h2 id="cycles-title" className="text-xl font-semibold">
          {t.cycles}
        </h2>
        <p className="mt-1 text-sm text-sen-fg-muted">{t.cyclesNote}</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {card("personalYear", String(today.year))}
          {card("personalMonth", formatMonth(today, locale))}
        </ul>
      </section>

      <section aria-labelledby="chart-title" className="mt-8">
        <h2 id="chart-title" className="text-xl font-semibold">
          {t.chart.title}
        </h2>
        <BirthChart chart={report.chart} arrows={arrows} t={t.chart} />
      </section>

      <section aria-labelledby="share-title" className="mt-8">
        <h2 id="share-title" className="text-xl font-semibold">
          {t.share.title}
        </h2>
        <ShareImage
          t={t.share}
          rows={CORE.map((key) => {
            const reading = report[key];
            return {
              name: t.indicators[key].name,
              value: reading ? String(reading.value) : "—",
              title: reading ? numbers[reading.value].title : "",
            };
          })}
        />
      </section>
    </>
  );
}
