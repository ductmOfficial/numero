"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type Locale, switchLocalePath } from "../lib/i18n";

interface LocaleSwitchProps {
  /** The locale the link leads to. */
  readonly to: Locale;
  /** The link text, in the target language. */
  readonly text: string;
  /** The accessible name, in the target language. */
  readonly label: string;
}

/** A link to the same page in the other language. */
export function LocaleSwitch({ to, text, label }: LocaleSwitchProps) {
  const pathname = usePathname();
  return (
    <Link
      href={switchLocalePath(pathname, to)}
      hrefLang={to}
      lang={to}
      aria-label={label}
      className="rounded-sen-md px-2 py-1 text-sen-fg underline underline-offset-4"
    >
      {text}
    </Link>
  );
}
