"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getMessages } from "../../lib/i18n";

// not-found receives no params, so the locale comes from the URL.
export default function NotFound() {
  const { locale = "vi" } = useParams<{ locale?: string }>();
  const t = getMessages(locale).notFound;
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-4">{t.body}</p>
      <p className="mt-6">
        <Link href={`/${locale}`} className="underline underline-offset-4">
          {t.back}
        </Link>
      </p>
    </main>
  );
}
