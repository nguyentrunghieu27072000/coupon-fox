// Lớp đọc dữ liệu: đọc JSON trong src/data (partners.json = thật; sample/ = mẫu do scripts/seed.mjs sinh).
// Khi có backend / API mạng affiliate, chỉ cần thay phần thân các hàm này.
import categoriesJson from '@/data/categories.json';
import eventsJson from '@/data/events.json';
import storesJson from '@/data/sample/stores.json';
import couponsJson from '@/data/sample/coupons.json';
import partnersJson from '@/data/partners.json';
import { SITE } from '@/config/site';
import type { ICategory, ICommission, ICoupon, ICouponWithStore, IEvent, IStore } from '@/types/coupon';

const categories = [...(categoriesJson as ICategory[])].sort((a, b) => a.order - b.order);
const events = eventsJson as IEvent[];
// Đối tác thật (partners.json) được gộp với dữ liệu mẫu; đối tác thật đứng trước
const partnerStores = partnersJson.stores as IStore[];
const partnerCoupons = partnersJson.coupons as ICoupon[];
const partnerIds = new Set(partnerStores.map((s) => s.id));

// QUY TẮC: nhà cung cấp thật chỉ được có dữ liệu thật.
// - Mọi ưu đãi của đối tác thật phải có sourceUrl + checkedAt (nguồn công khai hoặc dashboard affiliate).
// - Dữ liệu mẫu (stores.json / coupons.json) không được trỏ tới đối tác thật.
// Vi phạm → lỗi ngay khi chạy dev/build, không âm thầm hiển thị.
function assertRealPartnerData() {
  const errors: string[] = [];
  for (const c of partnerCoupons) {
    if (!partnerIds.has(c.storeId)) errors.push(`partners.json: coupon ${c.id} trỏ tới cửa hàng không phải đối tác (${c.storeId})`);
    if (!c.sourceUrl || !c.checkedAt) errors.push(`partners.json: coupon ${c.id} thiếu sourceUrl/checkedAt`);
  }
  for (const s of storesJson as IStore[]) {
    if (partnerIds.has(s.id)) errors.push(`stores.json (dữ liệu mẫu) chứa đối tác thật: ${s.id}`);
  }
  for (const c of couponsJson as ICoupon[]) {
    if (partnerIds.has(c.storeId)) errors.push(`coupons.json (dữ liệu mẫu) có coupon cho đối tác thật: ${c.id} → ${c.storeId}`);
  }
  if (errors.length) throw new Error(`Dữ liệu đối tác không hợp lệ:\n- ${errors.join('\n- ')}`);
}
assertRealPartnerData();

// Dữ liệu mẫu chỉ được gộp vào khi bật NEXT_PUBLIC_SAMPLE_DATA (máy local)
const stores = [...partnerStores, ...(SITE.sampleData ? (storesJson as IStore[]) : [])];
const coupons = [...partnerCoupons, ...(SITE.sampleData ? (couponsJson as ICoupon[]) : [])];

export const isPartner = (store: IStore) => partnerIds.has(store.id);
export const getPartnerStores = () => [...partnerStores].sort((a, b) => a.name.localeCompare(b.name));
const storeById = new Map(stores.map((s) => [s.id, s]));
const categoryOrder = new Map(categories.map((c) => [c.id, c.order]));

const isExpired = (c: ICoupon, now = Date.now()) => !!c.expiresAt && new Date(c.expiresAt).getTime() < now;
const withStore = (c: ICoupon): ICouponWithStore => ({ ...c, store: storeById.get(c.storeId)!, expired: isExpired(c) });
const newestFirst = (a: ICoupon, b: ICoupon) => b.createdAt.localeCompare(a.createdAt);
const active = (list: ICoupon[]) => list.filter((c) => !isExpired(c));

// Ước lượng giá trị hoa hồng mỗi đơn (giả định giỏ hàng TB $80, giữ chân 6 tháng) — dùng để ưu tiên hiển thị
export const commissionScore = ({ type, value }: ICommission) =>
  type === 'flat' ? value : type === 'recurring' ? (80 * value * 6) / 100 : (80 * value) / 100;

export const formatCommission = ({ type, value }: ICommission) =>
  type === 'flat' ? `$${value}/sale` : type === 'recurring' ? `${value}% recurring` : `${value}%`;

// Danh mục
// Chỉ hiện danh mục có ít nhất 1 cửa hàng — tránh trang rỗng (Google coi là nội dung mỏng)
const visibleCategories = categories.filter((c) => stores.some((s) => s.categoryIds.includes(c.id)));
export const getCategories = () => visibleCategories;
export const getCategoryBySlug = (slug: string) => visibleCategories.find((c) => c.slug === slug);

// Cửa hàng
export const getStores = () => [...stores].sort((a, b) => a.name.localeCompare(b.name));
// Đối tác thật (có affiliateUrl) lên đầu, sau đó theo thứ tự danh mục
export const getFeaturedStores = (limit = 8) =>
  stores
    .filter((s) => s.featured)
    .sort(
      (a, b) =>
        Number(!!b.affiliateUrl) - Number(!!a.affiliateUrl) ||
        (categoryOrder.get(a.categoryIds[0]) ?? 99) - (categoryOrder.get(b.categoryIds[0]) ?? 99),
    )
    .slice(0, limit);
export const getStoreBySlug = (slug: string) => stores.find((s) => s.slug === slug);
export const getStoresByCategory = (categoryId: string) =>
  stores
    .filter((s) => s.categoryIds.includes(categoryId))
    .sort((a, b) => commissionScore(b.commission) - commissionScore(a.commission));

export const countCouponsForStore = (storeId: string) =>
  active(coupons.filter((c) => c.storeId === storeId)).length;

// Coupon (mặc định chỉ trả coupon còn hạn)
export const getCouponsByStore = (storeId: string) =>
  active(coupons.filter((c) => c.storeId === storeId)).sort(newestFirst).map(withStore);

export const getExpiredCouponsByStore = (storeId: string) =>
  coupons.filter((c) => c.storeId === storeId && isExpired(c)).sort(newestFirst).map(withStore);

export const getExclusiveCoupons = (limit = 8) =>
  active(coupons.filter((c) => c.exclusive)).sort(newestFirst).slice(0, limit).map(withStore);

export const getLatestCoupons = (limit = 12) =>
  active(coupons).sort(newestFirst).slice(0, limit).map(withStore);

export const getCouponsByCategory = (categoryId: string) => {
  const ids = new Set(getStoresByCategory(categoryId).map((s) => s.id));
  return active(coupons.filter((c) => ids.has(c.storeId))).sort(newestFirst).map(withStore);
};

// Sự kiện theo mùa
export type EventStatus = 'upcoming' | 'live' | 'ended';
export const getEvents = () => events;
export const getEventBySlug = (slug: string) => events.find((e) => e.slug === slug);
export const eventStatus = (e: IEvent, now = Date.now()): EventStatus =>
  now < new Date(e.startsAt).getTime() ? 'upcoming' : now > new Date(e.endsAt).getTime() ? 'ended' : 'live';
export const eventHasOffers = (e: IEvent) => coupons.some((c) => c.event === e.id);
// Chỉ quảng bá sự kiện đang diễn ra VÀ có ưu đãi
export const getActiveEvent = () => events.find((e) => eventStatus(e) === 'live' && eventHasOffers(e));
// Coupon còn hạn trước, trong đó cửa hàng hoa hồng cao lên đầu
export const getCouponsByEvent = (eventId: string) =>
  coupons
    .filter((c) => c.event === eventId)
    .map(withStore)
    .sort(
      (a, b) =>
        Number(a.expired) - Number(b.expired) ||
        commissionScore(b.store.commission) - commissionScore(a.store.commission),
    );

