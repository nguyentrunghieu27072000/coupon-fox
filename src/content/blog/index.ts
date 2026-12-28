// Danh sách bài viết. Thêm bài mới: tạo file trong ./posts (export meta + default Content) rồi thêm vào mảng dưới.
// QUY TẮC: giá/ưu đãi trong bài phải lấy từ trang chính thức, ghi rõ ngày kiểm tra; không bịa số liệu test/benchmark.
import type { Post } from './types';
import * as astraDiviElementor from './posts/astra-vs-divi-vs-elementor';

const posts: Post[] = [{ meta: astraDiviElementor.meta, Content: astraDiviElementor.default }];

export const getPosts = () => [...posts].sort((a, b) => b.meta.published.localeCompare(a.meta.published));
export const getPostsForStore = (slug: string) => getPosts().filter((p) => p.meta.stores.includes(slug));
export const getPost = (slug: string) => posts.find((p) => p.meta.slug === slug);
export type { Post, PostMeta } from './types';
