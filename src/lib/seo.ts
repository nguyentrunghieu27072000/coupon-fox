import type { Metadata } from 'next';
import { SITE } from '@/config/site';

export const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: `${SITE.name} — verified coupon codes & deals` };

// Metadata chuẩn cho mỗi trang: title, mô tả, canonical, Open Graph.
// (openGraph ở trang con THAY THẾ hẳn openGraph của layout nên phải khai báo lại siteName.)
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const desc = description.length > 160 ? `${description.slice(0, 157).trimEnd()}…` : description;
  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE.name, locale: 'en_US', title: `${title} | ${SITE.name}`, description: desc, url: path, images: [OG_IMAGE] },
  };
}
