# CouponFox

Trang tổng hợp deal và mã giảm giá cho phần mềm, công cụ làm web và creator (Next.js 15, App Router, Tailwind CSS v4). Dữ liệu đọc từ file JSON, chưa có backend.

## Chạy dự án

```bash
pnpm dev     # chế độ phát triển, tự cập nhật khi sửa code → http://localhost:5001
pnpm build   # build bản production
pnpm start   # chạy bản đã build (KHÔNG tự cập nhật khi sửa code)
pnpm lint
pnpm seed    # sinh lại dữ liệu MẪU vào src/data/sample/
```

Cổng mặc định đặt trong `package.json` (`-p 5001`).

## Cấu trúc thư mục

```
src/
├── app/                        # Routes (Next.js App Router)
│   ├── layout.tsx              # Root layout: font, metadata, SiteLayout
│   ├── page.tsx                # Trang chủ
│   ├── not-found.tsx
│   ├── globals.css             # Theme (màu, font) + style dùng chung
│   ├── store/[slug]/           # Trang cửa hàng
│   ├── category/[slug]/        # Trang danh mục
│   ├── event/[slug]/           # Trang sự kiện theo mùa (Black Friday, Holiday…)
│   ├── stores/                 # Danh sách cửa hàng A–Z
│   ├── search/                 # Kết quả tìm kiếm
│   └── (info)/                 # Trang thông tin — nhóm route, KHÔNG ảnh hưởng URL
│       ├── about/  contact/  how-we-verify/
│       └── affiliate-disclosure/  privacy/  terms/
├── components/
│   ├── layout/                 # SiteLayout, Header, Footer, FoxMark (logo), BackToTop, InfoPage
│   ├── coupon/                 # CouponCard, CouponList (tab lọc), CouponModal (hiện mã, nút đi tới cửa hàng)
│   ├── store/                  # StoreLogo, StoreTile
│   └── search/                 # SearchBar
├── config/
│   └── site.ts                 # Tên thương hiệu, tagline, email liên hệ, ngày cập nhật trang pháp lý
├── data/
│   ├── partners.json           # ĐỐI TÁC AFFILIATE THẬT — nhập tay, mỗi ưu đãi phải có sourceUrl + checkedAt
│   ├── categories.json         # Danh mục (cấu hình, sửa tay)
│   ├── events.json             # Sự kiện theo mùa (cấu hình, sửa tay)
│   └── sample/                 # Dữ liệu MẪU hư cấu do `pnpm seed` sinh — gỡ trước khi ra mắt
├── lib/
│   ├── data.ts                 # Lớp đọc dữ liệu + kiểm tra quy tắc đối tác thật
│   ├── links.ts                # Link affiliate đi ra (storeOutUrl, couponOutUrl, rel="sponsored")
│   └── format.ts               # Định dạng thời gian, ngày hết hạn, số
└── types/
    └── coupon.ts               # Kiểu dữ liệu: ICategory, IStore, ICoupon, IEvent…
public/
└── logos/                      # Logo cửa hàng (<slug>.png), dùng qua trường logoUrl
scripts/
└── seed.mjs                    # Sinh dữ liệu mẫu (chỉ ghi vào src/data/sample/)
```

## Thêm một đối tác affiliate

1. Thêm cửa hàng vào `stores` trong `src/data/partners.json`, kèm `affiliateUrl` lấy từ dashboard affiliate.
2. Thêm ưu đãi vào `coupons`. **Chỉ dùng ưu đãi thật** từ trang công khai của nhà cung cấp hoặc từ dashboard affiliate, mỗi ưu đãi có `sourceUrl` + `checkedAt`. Không bịa mã hay mức giảm giá.
3. (Tuỳ chọn) Lưu logo vào `public/logos/<slug>.png` và đặt `logoUrl`.

`src/lib/data.ts` báo lỗi ngay khi chạy nếu dữ liệu đối tác vi phạm các quy tắc trên.
