import type { ComponentType } from 'react';

// Nội dung hướng dẫn riêng cho trang cửa hàng (giúp SEO: trang không chỉ là danh sách nút deal).
export interface StoreGuide {
  /** Tiêu đề SEO; {month} được thay bằng "December 2026" lúc build */
  seoTitle: string;
  seoDescription: string;
  /** Ngày kiểm tra giá trên trang chính thức, YYYY-MM-DD */
  checkedAt: string;
  /** Nội dung có AI hỗ trợ soạn → hiện nhãn AI disclosure (điều khoản Elementor) */
  aiAssisted: boolean;
  Content: ComponentType;
}
