import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';
import { getPosts } from '@/content/blog';
import { eventHasOffers, getCategories, getCouponsByStore, getEvents, getStores } from '@/lib/data';

export const dynamic = 'force-static';

// /sitemap.xml — chỉ liệt kê trang có nội dung thật; không có /search (noindex) và sự kiện rỗng.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE.url}${path}`;
  const latestCheck = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1);

  const stores = getStores().map((s) => {
    const checked = latestCheck(getCouponsByStore(s.id).map((c) => c.checkedAt ?? c.createdAt));
    return { url: url(`/store/${s.slug}`), ...(checked && { lastModified: checked }), priority: 0.8 };
  });

  return [
    { url: url('/'), priority: 1 },
    { url: url('/stores'), priority: 0.7 },
    ...stores,
    { url: url('/blog'), priority: 0.7 },
    ...getPosts().map((p) => ({ url: url(`/blog/${p.meta.slug}`), lastModified: p.meta.updated, priority: 0.8 })),
    ...getCategories().map((c) => ({ url: url(`/category/${c.slug}`), priority: 0.6 })),
    ...getEvents().filter(eventHasOffers).map((e) => ({ url: url(`/event/${e.slug}`), priority: 0.6 })),
    ...['/about', '/how-we-verify', '/affiliate-disclosure', '/contact', '/privacy', '/terms'].map((p) => ({
      url: url(p),
      priority: 0.3,
    })),
  ];
}
