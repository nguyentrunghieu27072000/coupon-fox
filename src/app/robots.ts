import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

export const dynamic = 'force-static';

// /robots.txt — bản thử nghiệm chặn toàn bộ; khi ra mắt (NEXT_PUBLIC_ALLOW_INDEXING=true) thì mở, chặn trang tìm kiếm.
export default function robots(): MetadataRoute.Robots {
  if (!SITE.allowIndexing) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/search' },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
