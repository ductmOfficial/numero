import { birthChart } from "@numero/core";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getContent } from "../content";
import { getMessages } from "../lib/i18n";
import { BirthChart } from "./BirthChart";

const t = getMessages("vi").report.chart;
const { arrows } = getContent("vi");

const renderChart = (year: number, month: number, day: number) =>
  render(<BirthChart chart={birthChart({ year, month, day })} arrows={arrows} t={t} />);

describe("BirthChart", () => {
  it("draws the grid with each digit as often as it appears", () => {
    renderChart(1985, 4, 29);
    const cells = within(screen.getByRole("table", { name: t.caption })).getAllByRole("cell");
    // Rows 3 6 9 / 2 5 8 / 1 4 7.
    expect(cells.map((cell) => cell.textContent)).toEqual([
      "Số 3: không có",
      "Số 6: không có",
      "99Số 9: 2 lần",
      "2Số 2: 1 lần",
      "5Số 5: 1 lần",
      "8Số 8: 1 lần",
      "1Số 1: 1 lần",
      "4Số 4: 1 lần",
      "Số 7: không có",
    ]);
    expect(screen.getByText("Các số không có trong ngày sinh: 3, 6, 7.")).toBeInTheDocument();
  });

  it("lists full arrows and says when none is empty", () => {
    renderChart(1985, 4, 29);
    expect(screen.getByText(arrows.emotion.full)).toBeInTheDocument();
    expect(screen.getByText(arrows.determination.full)).toBeInTheDocument();
    expect(screen.getByText(t.emptyNone)).toBeInTheDocument();
  });

  it("lists empty arrows and says when none is full", () => {
    renderChart(2000, 1, 1);
    expect(screen.getByText(t.fullNone)).toBeInTheDocument();
    for (const key of ["willpower", "activity", "intellect", "spirituality"] as const) {
      expect(screen.getByText(arrows[key].empty)).toBeInTheDocument();
    }
  });

  it("says when every digit is present", () => {
    renderChart(1987, 6, 25); // 1 9 8 7 0 6 2 5: 3 and 4 missing
    expect(screen.queryByText(t.noneMissing)).not.toBeInTheDocument();
    render(
      <BirthChart
        chart={{ counts: {}, fullArrows: [], emptyArrows: [], missing: [] }}
        arrows={arrows}
        t={t}
      />,
    );
    expect(screen.getByText(t.noneMissing)).toBeInTheDocument();
  });
});
