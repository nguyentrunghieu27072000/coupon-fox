import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import InfoPage, { H2 } from '@/components/layout/InfoPage';
import { SITE } from '@/config/site';
import { getPartnerStores } from '@/lib/data';

export const metadata: Metadata = pageMeta({
  title: 'Affiliate Disclosure',
  description: `How ${SITE.name} earns money through affiliate links.`,
  path: '/affiliate-disclosure',
});

export default function AffiliateDisclosurePage() {
  const partners = getPartnerStores();
  return (
    <InfoPage
      title="Affiliate Disclosure"
      intro={`${SITE.name} earns money through affiliate links. If you click a link to a merchant and then make a purchase, we may receive a commission. You do not pay anything extra.`}
    >
      <H2>How it works</H2>
      <p>
        Buttons such as &ldquo;Get Deal&rdquo;, &ldquo;Show Code&rdquo; and &ldquo;Go to [store]&rdquo; take you to the
        merchant through a tracking link. The merchant or its affiliate network may set a cookie so it knows the visit
        came from us. If you buy within the merchant&apos;s referral window, it pays us a share of the sale.
      </p>

      <H2>Our affiliate partners</H2>
      {partners.length > 0 ? (
        <ul>
          {partners.map((s) => (
            <li key={s.id}>
              <Link href={`/store/${s.slug}`}>{s.name}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>We do not have any affiliate partners yet.</p>
      )}

      <H2>Does this affect what we show?</H2>
      <p>
        Commissions may influence which stores we cover and the order they appear in. They never change the facts:
        we only publish offers we can match to the merchant&apos;s own source, and we never invent codes or discounts.
        See <Link href="/how-we-verify">how we verify deals</Link>.
      </p>

      <H2>AI-assisted content</H2>
      <p>
        Some articles and offer descriptions are drafted with the help of AI tools. Articles that use AI are labelled at
        the top. Prices, plans and other facts are always checked against the merchant&apos;s official pages before
        publishing.
      </p>

      <H2>Trademarks</H2>
      <p>
        Brand names and logos belong to their owners and are used only to identify their products. {SITE.name} is an
        independent site: it is not affiliated with, endorsed by or sponsored by any of the brands we list.
      </p>

      <p>
        This disclosure is provided in line with the U.S. Federal Trade Commission&apos;s guidance on endorsements. Questions?{' '}
        <Link href="/contact">Contact us</Link>.
      </p>
    </InfoPage>
  );
}
