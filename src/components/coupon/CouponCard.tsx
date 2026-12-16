'use client';

import Link from 'next/link';
import { useState } from 'react';
import StoreLogo from '../store/StoreLogo';
import CouponModal from './CouponModal';
import type { ICouponWithStore } from '@/types/coupon';
import { compactNumber, expiryLabel, timeAgo } from '@/lib/format';
import { OUT_LINK_REL, couponOutUrl } from '@/lib/links';

interface Props {
  coupon: ICouponWithStore;
  showStore?: boolean; // ẩn tên cửa hàng khi đang ở trang chi tiết cửa hàng
}

export default function CouponCard({ coupon, showStore = true }: Props) {
  const [open, setOpen] = useState(false);
  const isCode = coupon.type === 'code';

  return (
    <>
      <article
        className={`group flex items-stretch overflow-hidden rounded-2xl border border-line bg-white transition-shadow ${
          coupon.expired ? 'opacity-60 grayscale' : 'hover:shadow-[0_8px_30px_-12px_rgba(20,22,31,0.25)]'
        }`}
      >
        {/* Cột giảm giá */}
        <div className="relative flex w-28 shrink-0 flex-col items-center justify-center gap-2 bg-paper p-3 text-center sm:w-36">
          {showStore ? (
            <StoreLogo store={coupon.store} size="sm" />
          ) : (
            <span className="font-display text-xl font-extrabold leading-tight text-accent">{coupon.discount}</span>
          )}
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted">
            {isCode ? 'Code' : 'Deal'}
          </span>
          {/* Răng cưa kiểu vé */}
          <span className="absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border border-line bg-white" />
        </div>

        <div className="flex flex-1 flex-col gap-3 border-l-2 border-dashed border-line p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {showStore && (
                <Link href={`/store/${coupon.store.slug}`} className="font-semibold text-muted hover:text-accent">
                  {coupon.store.name}
                </Link>
              )}
              {coupon.expired && <span className="rounded bg-ink/10 px-1.5 py-0.5 font-bold text-ink">EXPIRED</span>}
              {coupon.exclusive && <span className="rounded bg-accent/10 px-1.5 py-0.5 font-bold text-accent">EXCLUSIVE</span>}
              {coupon.verified && <span className="rounded bg-verified/10 px-1.5 py-0.5 font-bold text-verified">✓ VERIFIED</span>}
            </div>
            <h3 className="mt-1 font-display text-lg font-bold leading-snug text-ink">{coupon.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {coupon.lastSaving ? (
                <>A shopper saved <b className="text-ink">{coupon.lastSaving}</b> {timeAgo(coupon.createdAt)}</>
              ) : (
                <>Added {timeAgo(coupon.createdAt)}</>
              )}
              {coupon.usedCount > 0 && <>{' · '}{compactNumber(coupon.usedCount)} used</>}
              {' · '}{expiryLabel(coupon.expiresAt)}
            </p>
          </div>

          {/* Nút "Show code" với mép mã lộ ra — mẫu tương tác quen thuộc của trang coupon */}
          {isCode ? (
            <button onClick={() => setOpen(true)} className="relative h-11 w-full shrink-0 sm:w-44" aria-label={`Show code for ${coupon.title}`}>
              <span className="absolute inset-0 flex items-center justify-end rounded-xl border-2 border-dashed border-accent pr-3 font-mono font-bold text-ink">
                {coupon.code?.slice(-3)}
              </span>
              <span className="absolute inset-y-0 left-0 right-10 flex items-center justify-center rounded-l-xl bg-accent font-semibold text-white transition-all group-hover:right-12 hover:bg-accent-dark">
                Show Code
              </span>
            </button>
          ) : (
            // Deal không có mã → mở thẳng trang cửa hàng (tab mới), không cần popup
            <a
              href={couponOutUrl(coupon)}
              target="_blank"
              rel={OUT_LINK_REL}
              className="grid h-11 w-full shrink-0 place-items-center rounded-xl bg-ink font-semibold text-white hover:bg-ink/85 transition-colors sm:w-44"
            >
              Get Deal
            </a>
          )}
        </div>
      </article>
      {open && <CouponModal coupon={coupon} onClose={() => setOpen(false)} />}
    </>
  );
}
