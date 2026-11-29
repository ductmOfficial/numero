import { getMessages } from "../../lib/i18n";

export default async function HomePage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getMessages(locale).home;
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-4 text-lg">{t.lead}</p>
      <p className="mt-6 text-sen-fg-muted">{t.privacy}</p>
      <p className="mt-2 text-sm text-sen-fg-muted">{t.disclaimer}</p>
    </main>
  );
}
