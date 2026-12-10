'use client';

import { useEffect, useState } from 'react';
import StoreLogo from '../store/StoreLogo';
import type { ICouponWithStore } from '@/types/coupon';
import { expiryLabel } from '@/lib/format';
import { OUT_LINK_REL, couponOutUrl } from '@/lib/links';

export default function CouponModal({ coupon, onClose }: { coupon: ICouponWithStore; onClose: () => void }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const copy = async () => {
    if (!coupon.code) return;
    await navigator.clipboard.writeText(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-ink/60 backdrop-blur-sm p-4 animate-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={coupon.title}
    >
      <div className="relative w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl animate-pop" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute right-4 top-4 h-8 w-8 rounded-full text-muted hover:bg-paper" aria-label="Close">
          ✕
        </button>
        <div className="flex justify-center"><StoreLogo store={coupon.store} size="lg" /></div>
        <div className="mt-4 text-sm text-muted">{coupon.store.name}</div>
        <h3 className="mt-1 font-display text-2xl font-bold text-ink">{coupon.title}</h3>

        {coupon.type === 'code' && coupon.code ? (
          <>
            <p className="mt-6 text-sm text-muted">Copy this code and paste it at checkout</p>
            <div className="mt-3 flex overflow-hidden rounded-xl border-2 border-dashed border-accent">
              <span className="flex-1 py-3 font-mono text-xl font-bold tracking-widest text-ink">{coupon.code}</span>
              <button onClick={copy} className="bg-accent px-5 font-semibold text-white hover:bg-accent-dark transition-colors">
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </>
        ) : (
          <p className="mt-6 rounded-xl bg-paper py-4 text-sm text-ink">No code needed — see the current offer on {coupon.store.name}&apos;s site.</p>
        )}

        <a
          href={couponOutUrl(coupon)}
          target="_blank"
          rel={OUT_LINK_REL}
          className="mt-5 block rounded-xl bg-ink py-3 font-semibold text-white hover:bg-ink/85 transition-colors"
        >
          Go to {coupon.store.name} →
        </a>
        <p className="mt-4 text-xs text-muted">{coupon.description} · {expiryLabel(coupon.expiresAt)}</p>
      </div>
    </div>
  );
}
