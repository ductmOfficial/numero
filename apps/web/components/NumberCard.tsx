import type { NumberReading } from "@numero/core";
import Link from "next/link";
import type { NumberMeaning } from "../content";

interface NumberCardProps {
  readonly name: string;
  readonly intro: string;
  readonly reading: NumberReading | undefined;
  /** What the value means; shared by every indicator. */
  readonly meaning: NumberMeaning | undefined;
  /** Shown instead of the value when the number cannot be worked out. */
  readonly missing?: string;
  readonly workingLabel: string;
  /** A link to the number's own page. */
  readonly more?: { readonly href: string; readonly text: string };
}

/** One number of the report: its name, value, what it is calculated from and the working. */
export function NumberCard({
  name,
  intro,
  reading,
  meaning,
  missing,
  workingLabel,
  more,
}: NumberCardProps) {
  return (
    <article className="rounded-sen-lg border border-sen-border bg-sen-surface p-4">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-4xl font-semibold tabular-nums text-sen-accent-text">
          {reading ? reading.value : "—"}
        </p>
      </div>
      <p className="mt-1 text-sm text-sen-fg-muted">{intro}</p>
      {meaning && (
        <>
          <p className="mt-3 font-medium">{meaning.title}</p>
          <p className="mt-1">{meaning.summary}</p>
        </>
      )}
      {reading ? (
        <p className="mt-3 text-sm">
          <span className="text-sen-fg-muted">{workingLabel}: </span>
          <span className="font-sen-mono break-words">{reading.working}</span>
        </p>
      ) : (
        <p className="mt-3 text-sm">{missing}</p>
      )}
      {more && (
        <p className="mt-3 text-sm">
          <Link href={more.href} className="underline underline-offset-4">
            {more.text}
          </Link>
        </p>
      )}
    </article>
  );
}
