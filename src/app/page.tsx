import type { Metadata } from 'next';
import Link from 'next/link';
import SearchBar from '@/components/search/SearchBar';
import StoreTile from '@/components/store/StoreTile';
import CouponCard from '@/components/coupon/CouponCard';
import CouponList from '@/components/coupon/CouponList';
import { SITE } from '@/config/site';
import {
  countCouponsForStore,
  getActiveEvent,
  getCategories,
  getCouponsByEvent,
  getExclusiveCoupons,
  getFeaturedStores,
  getLatestCoupons,
  getStores,
  getStoresByCategory,
} from '@/lib/data';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Dữ liệu có cấu trúc (JSON-LD): giúp Google hiểu tên site và logo
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: SITE.name, url: SITE.url },
    { '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/apple-icon.png` },
  ],
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function SectionTitle({ title, href, cta }: { title: string; href?: string; cta?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between">
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink md:text-3xl">{title}</h2>
      {href && <Link href={href} className="text-sm font-semibold text-accent hover:underline">{cta ?? 'View all'} →</Link>}
    </div>
  );
}

export default function Home() {
  const featured = getFeaturedStores();
  const exclusive = getExclusiveCoupons(6);
  const latest = getLatestCoupons(10);
  const categories = getCategories();
  const activeEvent = getActiveEvent();
  // Mỗi cửa hàng tối đa 1 coupon để khu sự kiện đa dạng (danh sách đã xếp theo hoa hồng)
  const seenStores = new Set<string>();
  const eventCoupons = activeEvent
    ? getCouponsByEvent(activeEvent.id)
        .filter((c) => !c.expired && !seenStores.has(c.storeId) && seenStores.add(c.storeId))
        .slice(0, 4)
    : [];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-verified/20 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1 text-sm text-white/80">
            {getStores().length} stores · every offer checked at the source
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
            Stop paying full price.<br />
            <span className="text-accent">Find a real deal in seconds.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{SITE.tagline}.</p>
          <div className="mx-auto mt-8 max-w-xl"><SearchBar size="lg" /></div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-14">
        <section>
          <SectionTitle title="Featured Stores" href="/stores" cta="All stores" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            {featured.map((s) => <StoreTile key={s.id} store={s} count={countCouponsForStore(s.id)} />)}
          </div>
        </section>

        {activeEvent && eventCoupons.length > 0 && (
          <section className="rounded-3xl bg-ink p-6 text-white md:p-10">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider">Live now</span>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight">
                  {activeEvent.icon} {activeEvent.name}
                </h2>
              </div>
              <Link href={`/event/${activeEvent.slug}`} className="text-sm font-semibold text-accent hover:underline">
                See all {activeEvent.name.toLowerCase()} →
              </Link>
            </div>
            <div className="grid gap-4 text-ink lg:grid-cols-2">
              {eventCoupons.map((c) => <CouponCard key={c.id} coupon={c} />)}
            </div>
          </section>
        )}

        {exclusive.length > 0 && (
          <section>
            <SectionTitle title={`${SITE.name} Exclusive Codes`} />
            <div className="grid gap-4 lg:grid-cols-2">
              {exclusive.map((c) => <CouponCard key={c.id} coupon={c} />)}
            </div>
          </section>
        )}

        <section id="categories" className="scroll-mt-32">
          <SectionTitle title="Shop by Category" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-accent transition-colors"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-paper text-2xl">{c.icon}</span>
                <span>
                  <span className="block font-semibold text-ink group-hover:text-accent">{c.name}</span>
                  <span className="text-xs text-muted">{plural(getStoresByCategory(c.id).length, 'store')}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <SectionTitle title="Latest Coupons" />
            <CouponList coupons={latest} />
          </div>
          <aside className="h-fit rounded-3xl bg-accent p-7 text-white lg:sticky lg:top-36">
            <h3 className="font-display text-2xl font-extrabold">How it works</h3>
            <ol className="mt-5 space-y-4 text-sm">
              {['Find the store or tool you’re about to buy.', 'Click “Get Deal” — or “Show Code” and copy it.', 'Confirm the final price at checkout and save.'].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white font-bold text-accent">{i + 1}</span>
                  <span className="pt-1 text-white/90">{t}</span>
                </li>
              ))}
            </ol>
          </aside>
        </section>
      </div>
    </main>
  );
}
