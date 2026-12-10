import type { Metadata } from 'next';
import Link from 'next/link';
import StoreTile from '@/components/store/StoreTile';
import SearchBar from '@/components/search/SearchBar';
import { countCouponsForStore, getFeaturedStores, searchStores } from '@/lib/data';

// Trang kết quả tìm kiếm luôn noindex: mỗi ?q= tạo một URL mới, không nên để Google lập chỉ mục
export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: true } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = (await searchParams).q ?? '';
  const results = searchStores(q);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="max-w-xl"><SearchBar initial={q} key={q} /></div>
      <h1 className="mt-8 font-display text-3xl font-extrabold">
        {results.length} result{results.length === 1 ? '' : 's'} for “{q}”
      </h1>
      {results.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {results.map((s) => <StoreTile key={s.id} store={s} count={countCouponsForStore(s.id)} />)}
        </div>
      ) : (
        <>
          <p className="mt-3 text-muted">No stores matched. Try one of these popular stores, or <Link href="/stores" className="text-accent underline">browse A–Z</Link>.</p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {getFeaturedStores().slice(0, 4).map((s) => <StoreTile key={s.id} store={s} count={countCouponsForStore(s.id)} />)}
          </div>
        </>
      )}
    </main>
  );
}
