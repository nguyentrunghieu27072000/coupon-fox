import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StoreLogo from '@/components/store/StoreLogo';
import CouponList from '@/components/coupon/CouponList';
import CouponCard from '@/components/coupon/CouponCard';
import {
  countCouponsForStore,
  getCategories,
  getCouponsByStore,
  getExpiredCouponsByStore,
  getStoreBySlug,
  getStores,
  getStoresByCategory,
  isPartner,
} from '@/lib/data';
import { OUT_LINK_REL, storeOutUrl } from '@/lib/links';
import { pageMeta } from '@/lib/seo';
import { getStoreGuide } from '@/content/stores';
import { getPostsForStore } from '@/content/blog';
import { formatPostDate } from '@/components/blog/formatDate';
import { SITE } from '@/config/site';

type Params = { params: Promise<{ slug: string }> };


export const generateStaticParams = () => getStores().map((s) => ({ slug: s.slug }));

// Chỉ nói "Promo Codes" khi thật sự có mã — tránh quảng cáo mã giả (vi phạm điều khoản affiliate)
const storeHeading = (name: string, hasCodes: boolean) =>
  hasCodes ? `${name} Coupons & Promo Codes` : `${name} Deals & Offers`;
const hasActiveCodes = (storeId: string) => getCouponsByStore(storeId).some((c) => c.type === 'code');

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const store = getStoreBySlug((await params).slug);
  if (!store) return { title: 'Store not found' };
  const n = countCouponsForStore(store.id);
  const guide = getStoreGuide(store.slug);
  const month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  return pageMeta({
    title: guide ? guide.seoTitle.replace('{month}', month) : storeHeading(store.name, hasActiveCodes(store.id)),
    description: guide?.seoDescription ?? `${n} current ${store.name} offer${n === 1 ? '' : 's'}, checked against ${store.domain}. ${store.description}`,
    path: `/store/${store.slug}`,
  });
}

export default async function StorePage({ params }: Params) {
  const store = getStoreBySlug((await params).slug);
  if (!store) notFound();

  const coupons = getCouponsByStore(store.id);
  const expired = getExpiredCouponsByStore(store.id).slice(0, 5);
  const codes = coupons.filter((c) => c.type === 'code').length;
  const cats = getCategories().filter((c) => store.categoryIds.includes(c.id));
  // Trang đối tác thật chỉ gợi ý đối tác thật khác, không trộn cửa hàng mẫu
  const related = getStoresByCategory(store.categoryIds[0])
    .filter((s) => s.id !== store.id && isPartner(s) === isPartner(store))
    .slice(0, 6);
  const month = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const guide = getStoreGuide(store.slug);
  const guides = getPostsForStore(store.slug);
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Stores', item: `${SITE.url}/stores` },
      { '@type': 'ListItem', position: 3, name: store.name, item: `${SITE.url}/store/${store.slug}` },
    ],
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav className="mb-6 text-sm text-muted">
        <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/stores" className="hover:text-ink">Stores</Link> / <span className="text-ink">{store.name}</span>
      </nav>

      <header className="flex flex-col gap-6 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center md:p-8">
        <StoreLogo store={store} size="lg" />
        <div className="flex-1">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {storeHeading(store.name, codes > 0)}
          </h1>
          <p className="mt-1 text-muted">
            {coupons.length} offer{coupons.length === 1 ? '' : 's'}
            {codes > 0 && <> · {codes} code{codes === 1 ? '' : 's'}</>} · updated for {month}
          </p>
          <a href={storeOutUrl(store)} target="_blank" rel={OUT_LINK_REL} className="mt-2 inline-block text-sm font-semibold text-accent hover:underline">
            {store.domain} ↗
          </a>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <CouponList coupons={coupons} showStore={false} />
          {expired.length > 0 && (
            <section className="mt-12">
              <h2 className="mb-1 font-display text-xl font-bold text-ink">Recently expired</h2>
              <p className="mb-4 text-sm text-muted">These may no longer work, but are worth a try.</p>
              <div className="flex flex-col gap-4">
                {expired.map((c) => <CouponCard key={c.id} coupon={c} showStore={false} />)}
              </div>
            </section>
          )}
          {guide && (
            <section className="mt-14 rounded-3xl border border-line bg-white p-6 md:p-10">
              <p className="text-sm text-muted">
                Prices checked on {store.domain} on {formatPostDate(guide.checkedAt)}.
                {guide.aiAssisted && <> <strong className="text-ink">AI disclosure:</strong> this guide was drafted with AI assistance and fact-checked against the official pricing page.</>}
              </p>
              <div className="prose-blog mt-2">
                <guide.Content />
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-display text-lg font-bold">About {store.name}</h2>
            <p className="mt-2 text-sm text-muted">{store.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {cats.map((c) => (
                <Link key={c.id} href={`/category/${c.slug}`} className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-ink hover:text-accent">
                  {c.icon} {c.name}
                </Link>
              ))}
            </div>
          </div>
          {guides.length > 0 && (
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-lg font-bold">Guides</h2>
              <ul className="mt-3 space-y-3">
                {guides.map(({ meta }) => (
                  <li key={meta.slug}>
                    <Link href={`/blog/${meta.slug}`} className="text-sm font-medium text-ink hover:text-accent">
                      {meta.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {related.length > 0 && (
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-display text-lg font-bold">Similar stores</h2>
              <ul className="mt-3 divide-y divide-line">
                {related.map((s) => (
                  <li key={s.id}>
                    <Link href={`/store/${s.slug}`} className="flex items-center justify-between py-2.5 text-sm hover:text-accent">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted">{countCouponsForStore(s.id)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
