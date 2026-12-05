/** The share image: 1080×1350 (4:5), the size most social apps show without cropping. */
export const SHARE_WIDTH = 1080;
export const SHARE_HEIGHT = 1350;

export interface ShareRow {
  /** The indicator: "Đường đời". */
  readonly name: string;
  /** The number, or "—" when it cannot be worked out. */
  readonly value: string;
  /** The number's title: "Người truyền cảm hứng". */
  readonly title: string;
}

/**
 * What the image shows. Only indicator names and numbers: never the name, the birth date or
 * the birth chart, which would narrow the date down.
 */
export interface ShareContent {
  readonly heading: string;
  readonly rows: readonly ShareRow[];
  readonly footer: string;
}

/** The parts of CanvasRenderingContext2D the drawing uses, so tests can record the calls. */
export type ShareCanvas = Pick<
  CanvasRenderingContext2D,
  | "fillStyle"
  | "font"
  | "textAlign"
  | "textBaseline"
  | "fillRect"
  | "fillText"
  | "beginPath"
  | "roundRect"
  | "fill"
>;

const COLORS = {
  background: "#f7f4ee",
  card: "#ffffff",
  text: "#1c1b1a",
  muted: "#5f5a53",
  accent: "#3f46b8",
} as const;

const MARGIN = 80;
const ROW_TOP = 330;
const ROW_HEIGHT = 170;
const CARD_HEIGHT = 140;

/** Draws `content` onto a 1080×1350 canvas, in `fontFamily` (the page's font). */
export function drawShareImage(ctx: ShareCanvas, content: ShareContent, fontFamily: string): void {
  const font = (weight: number, size: number) =>
    `${String(weight)} ${String(size)}px ${fontFamily}`;
  const textWidth = SHARE_WIDTH - MARGIN * 2;

  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, SHARE_WIDTH, SHARE_HEIGHT);
  ctx.textBaseline = "alphabetic";

  ctx.textAlign = "left";
  ctx.fillStyle = COLORS.accent;
  ctx.font = font(700, 36);
  ctx.fillText("NUMERO", MARGIN, 140);
  ctx.fillStyle = COLORS.text;
  ctx.font = font(700, 64);
  ctx.fillText(content.heading, MARGIN, 230, textWidth);

  content.rows.forEach((row, i) => {
    const top = ROW_TOP + i * ROW_HEIGHT;
    ctx.fillStyle = COLORS.card;
    ctx.beginPath();
    ctx.roundRect(MARGIN, top, textWidth, CARD_HEIGHT, 24);
    ctx.fill();

    ctx.textAlign = "left";
    ctx.fillStyle = COLORS.text;
    ctx.font = font(700, 40);
    ctx.fillText(row.name, MARGIN + 50, top + 62, 620);
    ctx.fillStyle = COLORS.muted;
    ctx.font = font(400, 32);
    ctx.fillText(row.title, MARGIN + 50, top + 110, 620);

    ctx.textAlign = "right";
    ctx.fillStyle = COLORS.accent;
    ctx.font = font(700, 96);
    ctx.fillText(row.value, SHARE_WIDTH - MARGIN - 50, top + 104);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = COLORS.muted;
  ctx.font = font(400, 28);
  ctx.fillText(content.footer, SHARE_WIDTH / 2, SHARE_HEIGHT - 80, textWidth);
}
