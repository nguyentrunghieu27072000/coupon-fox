import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import InfoPage, { H2 } from '@/components/layout/InfoPage';
import { SITE } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'About Us',
  description: `${SITE.name} lists verified deals for software, web and creator tools — sourced from official pages.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <InfoPage
      title={`About ${SITE.name}`}
      intro={`${SITE.name} helps you pay less for the tools you use to build websites, run online courses and grow a business. Every offer on our partner pages comes from the merchant's own pricing page or affiliate program — never invented.`}
    >
      <H2>What we do</H2>
      <p>
        We track pricing, plan bundles, free trials, guarantees and promo codes for a focused set of software and
        service providers. Each store page shows when its offers were last checked and links to the source.
      </p>

      <H2>What we don&apos;t do</H2>
      <ul>
        <li>We never publish made-up coupon codes or discounts. If a store has no code, we say so.</li>
        <li>We never charge you anything. Using {SITE.name} is free.</li>
        <li>We don&apos;t sell your personal data. We don&apos;t ask for any.</li>
      </ul>

      <H2>How we make money</H2>
      <p>
        Some links on this site are affiliate links. If you buy after clicking one, the merchant may pay us a
        commission at no extra cost to you. Details are in our <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
      </p>

      <H2>Who runs {SITE.name}</H2>
      <p>
        {SITE.name} is run by an independent publisher. We are not owned by, or acting on behalf of, any of the
        brands we list. Questions or corrections are welcome on our <Link href="/contact">Contact</Link> page.
      </p>

      <p>
        Read more about <Link href="/how-we-verify">how we verify deals</Link>.
      </p>
    </InfoPage>
  );
}
