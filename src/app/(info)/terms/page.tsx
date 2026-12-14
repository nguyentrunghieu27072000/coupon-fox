import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import InfoPage, { H2 } from '@/components/layout/InfoPage';
import { SITE } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'Terms of Use',
  description: `Terms for using ${SITE.name}.`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <InfoPage title="Terms of Use" intro={`By using ${SITE.name} you agree to these terms.`}>
      <H2>Information on this site</H2>
      <p>
        We work to keep prices, offers and codes accurate, but merchants can change or end them at any time. All
        information is provided &ldquo;as is&rdquo;, without warranty. Always confirm the final price and terms on the
        merchant&apos;s site before you buy.
      </p>

      <H2>Purchases</H2>
      <p>
        {SITE.name} does not sell anything. Any purchase is a contract between you and the merchant, including refunds,
        support and product quality.
      </p>

      <H2>Affiliate links</H2>
      <p>
        Some links earn us a commission. See our <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>.
      </p>

      <H2>Trademarks and content</H2>
      <p>
        Store names and logos are trademarks of their owners and are used only to identify them. The rest of the
        site&apos;s text and design belongs to {SITE.name}; please don&apos;t copy it wholesale.
      </p>

      <H2>Acceptable use</H2>
      <p>Don&apos;t scrape the site in bulk, try to break it, or use it for anything unlawful.</p>

      <H2>Limitation of liability</H2>
      <p>
        To the extent permitted by law, {SITE.name} is not liable for losses arising from use of the site, including
        offers that have changed or expired.
      </p>

      <H2>Changes</H2>
      <p>
        We may update these terms; the date above shows the latest version. Questions? <Link href="/contact">Contact us</Link>.
      </p>
    </InfoPage>
  );
}
