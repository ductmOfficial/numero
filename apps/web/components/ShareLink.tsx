"use client";

import { Button } from "@ductmofficial/sen-ui";
import { useState } from "react";

interface ShareLinkProps {
  readonly title: string;
  readonly label: string;
  readonly copied: string;
}

/** Shares the current page's address, or copies it where the browser cannot share. */
export function ShareLink({ title, label, copied }: ShareLinkProps) {
  const [status, setStatus] = useState("");

  async function share() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
      }
      return;
    }
    await navigator.clipboard.writeText(url);
    setStatus(copied);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="secondary" onClick={() => void share()}>
        {label}
      </Button>
      <p role="status" className="text-sm text-sen-fg-muted">
        {status}
      </p>
    </div>
  );
}
