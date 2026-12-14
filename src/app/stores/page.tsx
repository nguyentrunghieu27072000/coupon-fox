import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { SITE } from '@/config/site';
import Link from 'next/link';
import { countCouponsForStore, getStores } from '@/lib/data';

export const metadata: Metadata = pageMeta({
  title: 'All Stores A–Z',
  description: `Browse every store on ${SITE.name} from A to Z and jump straight to its current deals and offers.`,
  path: '/stores',
});

export default function StoresPage() {
  const groups = new Map<string, ReturnType<typeof getStores>>();
  for (const s of getStores()) {
    const k = /[a-z]/i.test(s.name[0]) ? s.name[0].toUpperCase() : '#';
    groups.set(k, [...(groups.get(k) ?? []), s]);
  }
  const letters = [...groups.keys()];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">All Stores A–Z</h1>
      <nav className="sticky top-[118px] z-10 mt-6 flex flex-wrap gap-1 rounded-2xl border border-line bg-white p-2">
        {letters.map((l) => (
          <a key={l} href={`#letter-${l}`} className="grid h-9 w-9 place-items-center rounded-lg font-bold text-muted hover:bg-accent hover:text-white">{l}</a>
        ))}
      </nav>
      <div className="mt-8 space-y-8">
        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} className="scroll-mt-48">
            <h2 className="mb-3 font-display text-2xl font-extrabold text-accent">{l}</h2>
            <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
              {groups.get(l)!.map((s) => (
                <li key={s.id}>
                  <Link href={`/store/${s.slug}`} className="flex justify-between border-b border-line py-2 hover:text-accent">
                    <span>{s.name}</span><span className="text-sm text-muted">{countCouponsForStore(s.id)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
