import Link from 'next/link';
import SearchBar from '../search/SearchBar';
import FoxMark from './FoxMark';
import { SITE } from '@/config/site';
import { getActiveEvent, getCategories } from '@/lib/data';

const Header = () => {
  const categories = getCategories();
  const activeEvent = getActiveEvent();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <FoxMark />
          <span className="font-display text-xl font-extrabold tracking-tight text-ink">
            {SITE.nameParts[0]}<span className="text-accent">{SITE.nameParts[1]}</span>
          </span>
        </Link>
        <div className="hidden max-w-lg flex-1 md:block"><SearchBar /></div>
        <nav className="ml-auto flex items-center gap-4 text-sm font-semibold text-muted sm:gap-5">
          {activeEvent && (
            <Link href={`/event/${activeEvent.slug}`} className="hidden rounded-full bg-accent/10 px-3 py-1 text-accent hover:bg-accent hover:text-white lg:inline">
              {activeEvent.icon} {activeEvent.name}
            </Link>
          )}
          <Link href="/stores" className="whitespace-nowrap hover:text-ink">All Stores</Link>
          <Link href="/blog" className="hover:text-ink">Blog</Link>
          <Link href="/#categories" className="hidden hover:text-ink sm:inline">Categories</Link>
        </nav>
      </div>
      <div className="md:hidden px-4 pb-3"><SearchBar /></div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 text-sm">
          {categories.map((c) => (
            <Link key={c.id} href={`/category/${c.slug}`} className="whitespace-nowrap rounded-full px-3 py-1 text-muted hover:bg-paper hover:text-ink">
              {c.icon} {c.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
