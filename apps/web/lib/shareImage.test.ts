import { describe, expect, it } from "vitest";
import { type ShareCanvas, drawShareImage } from "./shareImage";

function recordingCanvas() {
  const texts: string[] = [];
  const ctx: ShareCanvas = {
    fillStyle: "",
    font: "",
    textAlign: "left",
    textBaseline: "alphabetic",
    fillRect: () => undefined,
    fillText: (text: string) => {
      texts.push(text);
    },
    beginPath: () => undefined,
    roundRect: () => undefined,
    fill: () => undefined,
  };
  return { ctx, texts };
}

describe("drawShareImage", () => {
  it("draws the heading, one row per number and the footer, and nothing else", () => {
    const { ctx, texts } = recordingCanvas();
    drawShareImage(
      ctx,
      {
        heading: "Các con số của tôi",
        rows: [
          { name: "Đường đời", value: "11", title: "Người truyền cảm hứng" },
          { name: "Nhân cách", value: "—", title: "" },
        ],
        footer: "Thần số học Pitago",
      },
      "sans-serif",
    );
    expect(texts).toEqual([
      "NUMERO",
      "Các con số của tôi",
      "Đường đời",
      "Người truyền cảm hứng",
      "11",
      "Nhân cách",
      "",
      "—",
      "Thần số học Pitago",
    ]);
    expect(ctx.font).toBe("400 28px sans-serif");
  });
});
