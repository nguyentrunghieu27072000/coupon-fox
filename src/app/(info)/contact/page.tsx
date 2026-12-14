import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import InfoPage, { H2 } from '@/components/layout/InfoPage';
import { SITE } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'Contact',
  description: `Get in touch with ${SITE.name}.`,
  path: '/contact',
});

export default function ContactPage() {
  const email = SITE.contactEmail;
  return (
    <InfoPage title="Contact" updated={false} intro="Spotted an outdated offer, or represent a brand we list? We'd like to hear from you.">
      {email ? (
        <p className="rounded-2xl border border-line bg-white p-6 text-lg">
          Email: <a href={`mailto:${email}`}>{email}</a>
        </p>
      ) : (
        <p className="rounded-2xl border border-line bg-white p-6 text-muted">Contact details coming soon.</p>
      )}

      <H2>Good to include</H2>
      <ul>
        <li>The store page link and what looks wrong.</li>
        <li>For merchants: the offer to add, correct or remove, and a link to your official source.</li>
      </ul>
    </InfoPage>
  );
}
