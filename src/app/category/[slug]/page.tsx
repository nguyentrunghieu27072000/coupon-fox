import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StoreTile from '@/components/store/StoreTile';
import CouponList from '@/components/coupon/CouponList';
import { pageMeta } from '@/lib/seo';
import { countCouponsForStore, getCategories, getCategoryBySlug, getCouponsByCategory, getStoresByCategory } from '@/lib/data';

type Params = { params: Promise<{ slug: string }> };


export const generateStaticParams = () => getCategories().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const cat = getCategoryBySlug((await params).slug);
  if (!cat) return { title: 'Category not found' };
  const names = getStoresByCategory(cat.id).map((s) => s.name);
  return pageMeta({
    title: `${cat.name} Coupons`,
    description: `Current ${cat.name.toLowerCase()} deals and offers from ${names.slice(0, 5).join(', ')}${names.length > 5 ? ' and more' : ''}.`,
    path: `/category/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: Params) {
  const cat = getCategoryBySlug((await params).slug);
  if (!cat) notFound();
  const stores = getStoresByCategory(cat.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">{cat.icon} {cat.name} Coupons</h1>
      <p className="mt-2 text-muted">{stores.length} store{stores.length === 1 ? '' : 's'} in this category</p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {stores.map((s) => <StoreTile key={s.id} store={s} count={countCouponsForStore(s.id)} />)}
      </div>
      <h2 className="mb-5 mt-12 font-display text-2xl font-extrabold">All {cat.name} offers</h2>
      <CouponList coupons={getCouponsByCategory(cat.id)} />
    </main>
  );
}
