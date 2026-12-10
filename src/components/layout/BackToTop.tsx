'use client';

import { ArrowUp } from '@deemlol/next-icons';

export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-30 grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-lg ring-1 ring-white/20 hover:bg-accent"
      aria-label="Back to top"
    >
      <ArrowUp />
    </button>
  );
}
