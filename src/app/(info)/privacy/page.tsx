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
      intro={`${SITE.name} does not have user accounts, sign-up forms or newsletters, and we do not ask for your name, email or other personal details. We do use Google Analytics to understand how the site is used, as explained below.`}
    >
      <H2>Information collected automatically</H2>
      <p>
        Like any website, our hosting provider receives technical data when you load a page — such as your IP address,
        browser type, the page requested and the time. This data is used to deliver and secure the site and is not
        used to identify you.
      </p>

      <H2>Analytics</H2>
      <p>
        We use Google Analytics 4, provided by Google LLC, to count visits and see which pages and offers are useful.
        It collects data such as pages viewed, clicks on outbound links, approximate location (country/city), device and
        browser type, and how you arrived at the site. Google Analytics 4 does not log or store full IP addresses. We
        use this data only in aggregate and do not use it to identify you or for advertising.
      </p>
      <p>
        Google processes this data under its own policy — see{' '}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          How Google uses information from sites that use its services
        </a>
        . You can opt out with the{' '}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
          Google Analytics opt-out browser add-on
        </a>{' '}
        or by blocking cookies in your browser.
      </p>

      <H2>Cookies</H2>
      <ul>
        <li>
          Google Analytics sets first-party cookies (such as <code>_ga</code> and <code>_ga_*</code>) to tell visits
          apart. They last up to 2 years and contain a random ID, not your name or email.
        </li>
        <li>{SITE.name} does not set advertising cookies.</li>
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
        right to ask what data we hold about you and to have it deleted. We do not hold names or emails, and analytics data is
        pseudonymous, but you can still <Link href="/contact">contact us</Link> with any request.
      </p>

      <H2>Children</H2>
      <p>{SITE.name} is not directed at children under 13 and does not knowingly collect their data.</p>

      <H2>Changes</H2>
      <p>If we add features that collect data, such as a newsletter, we will update this page first. The date at the top shows the latest version.</p>
    </InfoPage>
  );
}
