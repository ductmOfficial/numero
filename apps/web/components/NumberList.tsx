import { CORE_VALUES } from "@numero/core";
import Link from "next/link";
import { getContent } from "../content";
import type { Locale } from "../lib/i18n";

/** Links to the twelve number pages. */
export function NumberList({
  locale,
  current,
}: {
  readonly locale: Locale;
  readonly current?: number;
}) {
  const { numbers } = getContent(locale);
  return (
    <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
      {CORE_VALUES.map((n) => (
        <li key={n}>
          <Link
            href={`/${locale}/numbers/${String(n)}`}
            aria-current={n === current ? "page" : undefined}
            className="flex items-baseline gap-3 rounded-sen-md border border-sen-border px-3 py-2 hover:bg-sen-surface-hover aria-[current=page]:border-sen-accent"
          >
            <span className="text-xl font-semibold tabular-nums text-sen-accent-text">{n}</span>
            <span className="text-sm">{numbers[n].title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
