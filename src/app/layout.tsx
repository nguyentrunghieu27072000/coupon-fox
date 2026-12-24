import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter } from 'next/font/google';
import './globals.css';
import SiteLayout from '@/components/layout/SiteLayout';
import { SITE } from '@/config/site';
import { OG_IMAGE } from '@/lib/seo';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.tagline,
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_US', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image' },
  // Bản thử nghiệm: thêm <meta name="robots" content="noindex, nofollow"> vào mọi trang
  ...(SITE.allowIndexing ? {} : { robots: { index: false, follow: false } }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable}`}>
      <body className="font-sans antialiased">
        <GoogleAnalytics />
        {SITE.sampleData && (
          <div className="bg-ink px-4 py-1.5 text-center text-xs text-white/80">
            Preview build — stores with <code>.example</code> domains are sample data, not real offers.
          </div>
        )}
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
