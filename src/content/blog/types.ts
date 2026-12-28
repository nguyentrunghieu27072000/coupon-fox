import type { ComponentType } from 'react';

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** Ngày đăng, YYYY-MM-DD */
  published: string;
  /** Ngày cập nhật gần nhất (giá, nội dung), YYYY-MM-DD */
  updated: string;
  readingMinutes: number;
  tags: string[];
  /** slug các cửa hàng được nhắc tới → hiện bài ở trang cửa hàng (liên kết nội bộ) */
  stores: string[];
  /** Bài có AI hỗ trợ soạn → bắt buộc ghi nhãn (điều khoản Elementor: nội dung quảng bá do AI tạo phải ghi rõ) */
  aiAssisted: boolean;
}

export interface Post {
  meta: PostMeta;
  Content: ComponentType;
}
