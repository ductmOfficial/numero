"use client";

import { Button } from "@ductmofficial/sen-ui";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { fill } from "../lib/fill";
import type { Messages } from "../lib/i18n";
import {
  SHARE_HEIGHT,
  SHARE_WIDTH,
  type ShareContent,
  type ShareRow,
  drawShareImage,
} from "../lib/shareImage";

interface ShareImageProps {
  readonly rows: readonly ShareRow[];
  readonly t: Messages["report"]["share"];
}

const subscribe = () => () => undefined;

/** Whether this browser can share files (phones, mostly). False on the server. */
const useCanShareFiles = () =>
  useSyncExternalStore(
    subscribe,
    () => typeof navigator.canShare === "function",
    () => false,
  );

const toBlob = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The canvas could not be encoded"));
    }, "image/png");
  });

/** A preview of the share image, drawn in the browser, with download and share buttons. */
export function ShareImage({ rows, t }: ShareImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canShareFiles = useCanShareFiles();
  const content: ShareContent = { heading: t.heading, rows, footer: t.footer };
  const key = JSON.stringify(content);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    let live = true;
    // Draw once the page font is ready, so the image uses it too.
    void document.fonts.ready.then(() => {
      if (live)
        drawShareImage(
          ctx,
          JSON.parse(key) as ShareContent,
          getComputedStyle(document.body).fontFamily,
        );
    });
    return () => {
      live = false;
    };
  }, [key]);

  async function download() {
    if (!canvasRef.current) return;
    const url = URL.createObjectURL(await toBlob(canvasRef.current));
    const link = document.createElement("a");
    link.href = url;
    link.download = t.fileName;
    link.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  async function share() {
    if (!canvasRef.current) return;
    const file = new File([await toBlob(canvasRef.current)], t.fileName, { type: "image/png" });
    if (!navigator.canShare({ files: [file] })) return download();
    try {
      await navigator.share({ files: [file] });
    } catch (error) {
      // Closing the share sheet is not an error.
      if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
    }
  }

  const list = rows.map((row) => `${row.name} ${row.value}`).join(", ");
  return (
    <>
      <p className="mt-1 text-sm text-sen-fg-muted">{t.intro}</p>
      <canvas
        ref={canvasRef}
        width={SHARE_WIDTH}
        height={SHARE_HEIGHT}
        role="img"
        aria-label={fill(t.alt, { list })}
        className="mt-4 w-full max-w-xs rounded-sen-lg border border-sen-border"
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <Button variant="primary" onClick={() => void download()}>
          {t.download}
        </Button>
        {canShareFiles && (
          <Button variant="secondary" onClick={() => void share()}>
            {t.share}
          </Button>
        )}
      </div>
    </>
  );
}
