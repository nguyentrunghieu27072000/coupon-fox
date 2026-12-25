import Link from 'next/link';
import { SITE } from '@/config/site';
import BackToTop from './BackToTop';
import FoxMark from './FoxMark';

// Footer tối giản: logo + link một hàng, dòng bản quyền + công bố hoa hồng bên dưới.
const LINKS: [string, string][] = [
  ['All stores', '/stores'],
  ['Blog', '/blog'],
  ['About', '/about'],
  ['How we verify', '/how-we-verify'],
  ['Affiliate disclosure', '/affiliate-disclosure'],
  ['Privacy', '/privacy'],
  ['Terms', '/terms'],
  ['Contact', '/contact'],
];

const Footer = () => (
  <footer className="mt-24 border-t border-line bg-white">
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-2">
          <FoxMark className="h-7 w-7" />
          <span className="font-display text-lg font-extrabold tracking-tight text-ink">
            {SITE.nameParts[0]}<span className="text-accent">{SITE.nameParts[1]}</span>
          </span>
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" aria-label="Footer">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-ink">{label}</Link>
          ))}
        </nav>
      </div>
      <p className="mt-8 text-xs text-muted">
        © {SITE.year} {SITE.name}. Some links earn us a commission at no extra cost to you.
      </p>
    </div>
    <BackToTop />
  </footer>
);

export default Footer;
