import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import InfoPage, { H2 } from '@/components/layout/InfoPage';
import { SITE } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'Privacy Policy',
  description: `What data ${SITE.name} collects and how it is used.`,
  path: '/privacy',
});

// LƯU Ý: Cập nhật trang này mỗi khi thêm analytics, form, newsletter hoặc đổi nhà cung cấp hosting.
export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy Policy"
      intro={`${SITE.name} does not have user accounts, sign-up forms or newsletters, and we do not ask for your personal information.`}
    >
      <H2>Information collected automatically</H2>
      <p>
        Like any website, our hosting provider receives technical data when you load a page — such as your IP address,
        browser type, the page requested and the time. This data is used to deliver and secure the site and is not
        used to identify you.
      </p>

      <H2>Cookies</H2>
      <ul>
        <li>{SITE.name} itself does not set advertising or tracking cookies.</li>
        <li>
          When you click a link to a merchant, the merchant or its affiliate network (for example iDevAffiliate or
          Kartra) may set cookies on <i>its own</i> website to record that you were referred by us. Those cookies are
          governed by the merchant&apos;s privacy policy.
        </li>
      </ul>

      <H2>Third-party websites</H2>
      <p>
        Merchant sites we link to have their own privacy practices. We are not responsible for them; please read their
        policies before you buy.
      </p>

      <H2>Your rights</H2>
      <p>
        Depending on where you live (for example the EU/UK under GDPR, or California under the CCPA), you may have the
        right to ask what data we hold about you and to have it deleted. Because we do not collect personal
        information, we will usually hold none — but you can still <Link href="/contact">contact us</Link>.
      </p>

      <H2>Children</H2>
      <p>{SITE.name} is not directed at children under 13 and does not knowingly collect their data.</p>

      <H2>Changes</H2>
      <p>If we add features that collect data, such as analytics or a newsletter, we will update this page first.</p>
    </InfoPage>
  );
}
