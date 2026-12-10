import Link from 'next/link';
import StoreLogo from './StoreLogo';
import type { IStore } from '@/types/coupon';

export default function StoreTile({ store, count }: { store: IStore; count: number }) {
  return (
    <Link
      href={`/store/${store.slug}`}
      className="group flex flex-col items-center gap-3 rounded-2xl bg-white p-5 border border-line hover:border-accent hover:-translate-y-0.5 transition"
    >
      <StoreLogo store={store} />
      <div className="text-center">
        <div className="font-semibold text-ink group-hover:text-accent transition-colors">{store.name}</div>
        <div className="text-xs text-muted mt-0.5">{count} offer{count === 1 ? '' : 's'}</div>
      </div>
    </Link>
  );
}
