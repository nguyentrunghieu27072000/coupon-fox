'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import SearchBar from './SearchBar';
import StoreTile from '@/components/store/StoreTile';
import type { IStore } from '@/types/coupon';

type Entry = { store: IStore; count: number };

export default function SearchResults({ stores, fallback }: { stores: Entry[]; fallback: Entry[] }) {
  const q = useSearchParams().get('q') ?? '';
  const term = q.trim().toLowerCase();
  const results = term
    ? stores.filter(({ store: s }) => s.name.toLowerCase().includes(term) || s.domain.toLowerCase().includes(term))
    : [];

  const grid = (list: Entry[]) => (
    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
      {list.map(({ store, count }) => <StoreTile key={store.id} store={store} count={count} />)}
    </div>
  );

  return (
    <>
      <div className="max-w-xl"><SearchBar initial={q} key={q} /></div>
      <h1 className="mt-8 font-display text-3xl font-extrabold">
        {results.length} result{results.length === 1 ? '' : 's'} for “{q}”
      </h1>
      {results.length > 0 ? grid(results) : (
        <>
          <p className="mt-3 text-muted">No stores matched. Try one of these popular stores, or <Link href="/stores" className="text-accent underline">browse A–Z</Link>.</p>
          {grid(fallback)}
        </>
      )}
    </>
  );
}
