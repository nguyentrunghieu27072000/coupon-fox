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
}

export interface Post {
  meta: PostMeta;
  Content: ComponentType;
}
