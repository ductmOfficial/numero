import type { NumberReading } from "@numero/core";
import type { ReactNode } from "react";

interface NumberCardProps {
  readonly name: string;
  readonly intro: string;
  readonly reading: NumberReading | undefined;
  /** Shown instead of the value when the number cannot be worked out. */
  readonly missing?: string;
  readonly workingLabel: string;
  readonly children?: ReactNode;
}

/** One number of the report: its name, value, what it is calculated from and the working. */
export function NumberCard({
  name,
  intro,
  reading,
  missing,
  workingLabel,
  children,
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
      {reading ? (
        <p className="mt-3 text-sm">
          <span className="text-sen-fg-muted">{workingLabel}: </span>
          <span className="font-sen-mono break-words">{reading.working}</span>
        </p>
      ) : (
        <p className="mt-3 text-sm">{missing}</p>
      )}
      {children}
    </article>
  );
}
