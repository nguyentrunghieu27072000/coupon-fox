'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SearchBar({ size = 'sm', initial = '' }: { size?: 'sm' | 'lg'; initial?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);
  const lg = size === 'lg';

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className={`flex w-full overflow-hidden rounded-full bg-white ring-1 ring-line focus-within:ring-2 focus-within:ring-accent ${lg ? 'p-1.5 shadow-xl' : 'p-1'}`}
      role="search"
    >
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search stores, e.g. Elegant Themes"
        aria-label="Search stores"
        className={`min-w-0 flex-1 bg-transparent text-ink placeholder:text-muted focus:outline-none ${lg ? 'px-5 text-lg' : 'px-4 text-sm'}`}
      />
      <button className={`rounded-full bg-accent font-semibold text-white hover:bg-accent-dark transition-colors ${lg ? 'px-7 py-3' : 'px-5 py-2 text-sm'}`}>
        Search
      </button>
    </form>
  );
}
