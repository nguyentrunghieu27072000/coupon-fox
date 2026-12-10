export type CouponType = 'code' | 'deal';

export interface ICategory {
  id: string;
  slug: string;
  name: string;
  icon: string;
  order: number; // thứ tự hiển thị (theo độ "hot" của danh mục)
  trend: string | null; // ghi chú nguồn xu hướng, dùng nội bộ
}

export interface IEvent {
  id: string;
  slug: string;
  name: string;
  icon: string;
  startsAt: string;
  endsAt: string;
}

export type CommissionType = 'percent' | 'recurring' | 'flat';

export interface ICommission {
  type: CommissionType; // percent: % mỗi đơn · recurring: % định kỳ · flat: USD mỗi đơn/lead
  value: number;
}

export interface IStore {
  id: string;
  slug: string;
  name: string;
  domain: string;
  affiliateUrl?: string; // link affiliate thật; nếu không có sẽ dẫn tới https://domain
  logoUrl?: string; // logo thật, vd "/logos/elegant-themes.png"; nếu không có sẽ hiện chữ viết tắt
  logoColor: string;
  categoryIds: string[];
  featured: boolean;
  commission: ICommission;
  description: string;
}

export interface ICoupon {
  id: string;
  storeId: string;
  type: CouponType;
  discount: string;
  title: string;
  description: string;
  code: string | null;
  event: string | null; // IEvent.id
  verified: boolean;
  exclusive: boolean;
  usedCount: number;
  lastSaving: string | null;
  createdAt: string;
  expiresAt: string | null;
  affiliateUrl?: string; // link affiliate riêng cho ưu đãi này (deep link từ dashboard); không có thì dùng link của cửa hàng
  sourceUrl?: string; // trang công khai nơi lấy thông tin ưu đãi (đối tác thật)
  checkedAt?: string; // lần cuối kiểm tra thông tin còn đúng
}

export interface ICouponWithStore extends ICoupon {
  store: IStore;
  expired: boolean;
}
