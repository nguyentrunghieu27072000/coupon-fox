// Hướng dẫn theo cửa hàng (slug → nội dung). Cửa hàng chưa có thì trang dùng mô tả mặc định.
// QUY TẮC: giá/tính năng phải lấy từ trang chính thức, ghi ngày kiểm tra; không bịa mã giảm giá.
import type { StoreGuide } from './types';
import elementor from './elementor';

const guides: Record<string, StoreGuide> = { elementor };

export const getStoreGuide = (slug: string) => guides[slug];
export type { StoreGuide } from './types';
