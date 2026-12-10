import { SITE } from '@/config/site';

// Khung chung cho các trang thông tin (About, Privacy, Terms, Disclosure...)
export default function InfoPage({
  title,
  intro,
  updated = true,
  children,
}: {
  title: string;
  intro?: string;
  updated?: boolean;
  children: React.ReactNode;
}) {
  const date = new Date(SITE.legalUpdated).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink">{title}</h1>
      {updated && <p className="mt-2 text-sm text-muted">Last updated {date}</p>}
      {intro && <p className="mt-6 text-lg text-ink">{intro}</p>}
      <div className="prose-info mt-8 space-y-6 text-[15px] leading-7 text-ink/90">{children}</div>
    </main>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="pt-4 font-display text-2xl font-bold text-ink">{children}</h2>;
}
