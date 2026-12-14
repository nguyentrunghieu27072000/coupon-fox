import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import InfoPage, { H2 } from '@/components/layout/InfoPage';
import { SITE } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'How We Verify Deals',
  description: `Where ${SITE.name} gets its offers and how it checks them.`,
  path: '/how-we-verify',
});

export default function HowWeVerifyPage() {
  return (
    <InfoPage
      title="How we verify deals"
      intro="An offer is only marked Verified when we have matched it against the merchant's own source on the date shown."
    >
      <H2>Where offers come from</H2>
      <ul>
        <li>The merchant&apos;s public pricing or promotions page.</li>
        <li>Codes and promotions the merchant gives us through its affiliate program.</li>
      </ul>
      <p>We do not copy codes from other coupon sites, and we never make codes up.</p>

      <H2>What &ldquo;Verified&rdquo; means</H2>
      <p>
        The price, plan or code matched the merchant&apos;s source when we last checked it. Prices and promotions can
        change without notice, so always confirm the final price at checkout.
      </p>

      <H2>Codes vs. deals</H2>
      <ul>
        <li><b>Code</b> — a promo code you copy and enter at checkout.</li>
        <li><b>Deal</b> — an offer that needs no code, such as a bundle price, free trial or money-back guarantee.</li>
      </ul>

      <H2>Expired offers</H2>
      <p>
        Offers with an end date disappear from the main list when they expire. Recently expired ones may stay in a
        separate, clearly labelled section.
      </p>

      <H2>Found something wrong?</H2>
      <p>
        Tell us on the <Link href="/contact">Contact</Link> page and we will check it. Merchants can also ask us to
        correct or remove an offer.
      </p>
      <p className="text-sm text-muted">{SITE.name} — see also our <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.</p>
    </InfoPage>
  );
}
