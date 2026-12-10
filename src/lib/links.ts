import type { ICoupon, IStore } from '@/types/coupon';

// Link đi ra cửa hàng: ưu tiên link affiliate, nếu chưa có thì dẫn tới trang chủ cửa hàng
export const storeOutUrl = (store: IStore) => store.affiliateUrl ?? `https://${store.domain}`;

// Link đi ra cho một ưu đãi: deep link riêng của ưu đãi → link affiliate của cửa hàng → trang chủ
export const couponOutUrl = (coupon: ICoupon & { store: IStore }) => coupon.affiliateUrl ?? storeOutUrl(coupon.store);

// rel chuẩn cho link affiliate (Google yêu cầu "sponsored" với link có trả hoa hồng)
export const OUT_LINK_REL = 'sponsored nofollow noopener noreferrer';
