// Đổi tên thương hiệu tại đây — toàn bộ giao diện đọc từ hằng số này.
export const SITE = {
  name: 'CouponFox',
  nameParts: ['Coupon', 'Fox'], // phần thứ 2 tô màu accent trên logo

  tagline: 'Sly savings on website & business tools — every deal checked against the official source',
  year: new Date().getFullYear(),
  // TODO trước khi ra mắt: điền email liên hệ thật (vd. hello@<tên-miền-của-bạn>). Để trống thì trang Contact báo "coming soon".
  contactEmail: 'contact@coupon-fox.com',
  // Ngày cập nhật gần nhất của các trang pháp lý (About/Privacy/Terms/Disclosure)
  legalUpdated: '2026-12-25',
  // Địa chỉ gốc của trang (dùng cho canonical, sitemap). Đặt biến môi trường khi deploy.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://coupon-fox.com',
  // MẶC ĐỊNH CHẶN Google lập chỉ mục (bản thử nghiệm có dữ liệu mẫu).
  // Chỉ đặt NEXT_PUBLIC_ALLOW_INDEXING=true khi ra mắt thật, sau khi đã gỡ dữ liệu mẫu.
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true',
  // 25 cửa hàng mẫu (src/data/sample) chỉ để phát triển giao diện. Mặc định TẮT → bản deploy chỉ có đối tác thật.
  // Bật ở máy local bằng NEXT_PUBLIC_SAMPLE_DATA=true trong .env
  sampleData: process.env.NEXT_PUBLIC_SAMPLE_DATA === 'true',
  // Google Analytics 4 — Measurement ID (công khai, không phải bí mật). Để trống để tắt.
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? 'G-5PKPJ57EW4',
};

if (SITE.allowIndexing && SITE.sampleData) {
  throw new Error('Không được cho Google index khi đang bật dữ liệu mẫu (NEXT_PUBLIC_SAMPLE_DATA).');
}
