import { getStoreBySlug } from '@/lib/data';
import { OUT_LINK_REL, storeOutUrl } from '@/lib/links';

// Link affiliate tới cửa hàng đối tác (lấy từ partners.json) — luôn có rel="sponsored".
export function AffiliateLink({ store, href, children }: { store: string; href?: string; children: React.ReactNode }) {
  const s = getStoreBySlug(store);
  if (!s) throw new Error(`AffiliateLink: không có cửa hàng "${store}" trong dữ liệu`);
  return (
    <a href={href ?? storeOutUrl(s)} target="_blank" rel={OUT_LINK_REL}>
      {children}
    </a>
  );
}

// Link thường tới trang chính thức (chưa có quan hệ affiliate).
export function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
