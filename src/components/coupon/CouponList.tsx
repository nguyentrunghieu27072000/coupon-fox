'use client';

import { useMemo, useState } from 'react';
import CouponCard from './CouponCard';
import AffiliateNotice from './AffiliateNotice';
import type { ICouponWithStore } from '@/types/coupon';

type Filter = 'all' | 'code' | 'deal' | 'verified';

export default function CouponList({ coupons, showStore = true }: { coupons: ICouponWithStore[]; showStore?: boolean }) {
  const [filter, setFilter] = useState<Filter>('all');
  const counts = useMemo(
    () => ({
      all: coupons.length,
      code: coupons.filter((c) => c.type === 'code').length,
      deal: coupons.filter((c) => c.type === 'deal').length,
      verified: coupons.filter((c) => c.verified).length,
    }),
    [coupons],
  );
  const visible = coupons.filter((c) =>
    filter === 'all' ? true : filter === 'verified' ? c.verified : c.type === filter,
  );
  const tabs: [Filter, string][] = [['all', 'All'], ['code', 'Codes'], ['deal', 'Deals'], ['verified', 'Verified']];

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={filter === key}
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              filter === key ? 'bg-ink text-white' : 'bg-white text-muted border border-line hover:text-ink'
            }`}
          >
            {label} <span className="opacity-60">{counts[key]}</span>
          </button>
        ))}
      </div>
      <AffiliateNotice className="-mt-1 mb-4" />
      <div className="flex flex-col gap-4">
        {visible.map((c) => <CouponCard key={c.id} coupon={c} showStore={showStore} />)}
        {visible.length === 0 && <p className="rounded-2xl bg-white p-8 text-center text-muted">No offers in this filter.</p>}
      </div>
    </div>
  );
}
