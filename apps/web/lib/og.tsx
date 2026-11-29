import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

// The images are rendered at build time, from apps/web; read the font files from disk.
const FONT_DIR = join(process.cwd(), "node_modules/@fontsource/be-vietnam-pro/files");
// Each subset is its own family, so a missing glyph falls back by family with the same weight.
const FONT_FILES = [
  ["Latin", 400, "be-vietnam-pro-latin-400-normal.woff"],
  ["Latin", 700, "be-vietnam-pro-latin-700-normal.woff"],
  ["Vietnamese", 400, "be-vietnam-pro-vietnamese-400-normal.woff"],
  ["Vietnamese", 700, "be-vietnam-pro-vietnamese-700-normal.woff"],
] as const;

/** Be Vietnam Pro, Latin and Vietnamese subsets: the default font has no Vietnamese marks. */
const fonts = () =>
  Promise.all(
    FONT_FILES.map(async ([name, weight, file]) => ({
      name,
      data: await readFile(join(FONT_DIR, file)),
      weight,
      style: "normal" as const,
    })),
  );

interface OgCard {
  /** Large text on the left: a number, or the site name. */
  readonly mark: string;
  readonly title: string;
  readonly subtitle: string;
}

/** The Open Graph image for a page, rendered at build time. */
export async function ogImage({ mark, title, subtitle }: OgCard): Promise<ImageResponse> {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 64,
        padding: "0 80px",
        background: "#f7f4ee",
        color: "#1c1b1a",
        fontFamily: "Latin, Vietnamese",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: mark.length > 2 ? 120 : 220,
          fontWeight: 700,
          color: "#3f46b8",
        }}
      >
        {mark}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 700,
            color: "#3f46b8",
            letterSpacing: 4,
          }}
        >
          NUMERO
        </div>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#5f5a53", lineHeight: 1.35 }}>
          {subtitle}
        </div>
      </div>
    </div>,
    { ...OG_SIZE, fonts: await fonts() },
  );
}
