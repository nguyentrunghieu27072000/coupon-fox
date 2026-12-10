import Link from 'next/link';
import { SITE } from '@/config/site';
import { getCategories } from '@/lib/data';
import BackToTop from './BackToTop';

const Footer = () => {
  const cols: { title: string; links: [string, string][] }[] = [
    { title: 'About', links: [['About', '/about'], ['How We Verify Deals', '/how-we-verify'], ['How We Make Money', '/affiliate-disclosure'], ['Contact', '/contact']] },
    { title: 'Shop', links: [['All Stores', '/stores'], ...getCategories().slice(0, 4).map((c): [string, string] => [c.name, `/category/${c.slug}`])] },
    { title: 'Legal', links: [['Affiliate Disclosure', '/affiliate-disclosure'], ['Privacy Policy', '/privacy'], ['Terms of Use', '/terms']] },
  ];
  return (
    <footer className="relative mt-20 overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-extrabold">{SITE.name}</div>
          <p className="mt-3 text-sm text-white/60">{SITE.tagline}.</p>
        </div>
        {cols.map((col) => (
          <div key={col.title}>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white/50">{col.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {col.links.map(([label, href]) => (
                <li key={label}><Link href={href} className="text-white/80 hover:text-accent">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-7xl border-t border-white/10 px-4 py-6 text-xs text-white/50">
        © {SITE.year} {SITE.name}. Shopping through some links may earn us a commission. Third-party trademarks belong to their respective owners.
      </div>
      <div aria-hidden className="pointer-events-none -mb-6 select-none text-center font-display text-[18vw] font-black leading-none text-white/[0.04]">
        {SITE.name}
      </div>
      <BackToTop />
    </footer>
  );
};

export default Footer;
