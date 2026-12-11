import { Suspense } from 'react';
import type { Metadata } from 'next';
import SearchResults from '@/components/search/SearchResults';
import { countCouponsForStore, getFeaturedStores, getStores } from '@/lib/data';
import type { IStore } from '@/types/coupon';

// Trang kết quả tìm kiếm luôn noindex: mỗi ?q= tạo một URL mới, không nên để Google lập chỉ mục
export const metadata: Metadata = { title: 'Search', robots: { index: false, follow: true } };

const withCount = (store: IStore) => ({ store, count: countCouponsForStore(store.id) });

// Site là static export nên không đọc ?q= trên server: gửi sẵn danh sách store, lọc ở trình duyệt.
export default function SearchPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Suspense>
        <SearchResults stores={getStores().map(withCount)} fallback={getFeaturedStores().slice(0, 4).map(withCount)} />
      </Suspense>
    </main>
  );
}
