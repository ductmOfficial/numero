import { ARROWS, type ArrowKey, type BirthChart as Chart, GRID } from "@numero/core";
import type { ArrowMeaning } from "../content";
import { fill } from "../lib/fill";
import type { Messages } from "../lib/i18n";

interface BirthChartProps {
  readonly chart: Chart;
  readonly arrows: Readonly<Record<ArrowKey, ArrowMeaning>>;
  readonly t: Messages["report"]["chart"];
}

function ArrowList({
  keys,
  state,
  arrows,
}: {
  readonly keys: readonly ArrowKey[];
  readonly state: "full" | "empty";
  readonly arrows: BirthChartProps["arrows"];
}) {
  return (
    <ul className="mt-2 flex flex-col gap-3">
      {keys.map((key) => (
        <li key={key}>
          <p className="font-medium">
            {arrows[key].name} <span className="text-sen-fg-muted">({ARROWS[key].join("-")})</span>
          </p>
          <p className="mt-1">{arrows[key][state]}</p>
        </li>
      ))}
    </ul>
  );
}

/** The 3×3 birth chart, the digits it lacks, and its full and empty arrows. */
export function BirthChart({ chart, arrows, t }: BirthChartProps) {
  const count = (digit: number) => chart.counts[digit] ?? 0;
  return (
    <>
      <p className="mt-1 text-sm text-sen-fg-muted">{t.intro}</p>
      <table className="mt-4 border-collapse">
        <caption className="sr-only">{t.caption}</caption>
        <tbody>
          {GRID.map((row) => (
            <tr key={row.join("")}>
              {row.map((digit) => {
                const n = count(digit);
                return (
                  <td
                    key={digit}
                    className="h-16 w-20 border border-sen-border text-center text-xl font-semibold tabular-nums sm:w-24"
                  >
                    <span aria-hidden="true">{String(digit).repeat(n)}</span>
                    <span className="sr-only">
                      {fill(t.cell, {
                        digit,
                        count: n > 0 ? fill(t.times, { count: n }) : t.absent,
                      })}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3">
        {chart.missing.length > 0
          ? fill(t.missing, { digits: chart.missing.join(", ") })
          : t.noneMissing}
      </p>

      <h3 className="mt-6 text-lg font-semibold">{t.full}</h3>
      {chart.fullArrows.length > 0 ? (
        <ArrowList keys={chart.fullArrows} state="full" arrows={arrows} />
      ) : (
        <p className="mt-2">{t.fullNone}</p>
      )}

      <h3 className="mt-6 text-lg font-semibold">{t.empty}</h3>
      {chart.emptyArrows.length > 0 ? (
        <ArrowList keys={chart.emptyArrows} state="empty" arrows={arrows} />
      ) : (
        <p className="mt-2">{t.emptyNone}</p>
      )}
    </>
  );
}
