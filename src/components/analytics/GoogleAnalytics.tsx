import Script from 'next/script';
import { SITE } from '@/config/site';

// Google Analytics 4 (gtag.js) — chỉ chạy ở bản production để lượt truy cập khi dev không làm bẩn số liệu.
// Lượt chuyển trang trong site và lượt bấm link ra ngoài ("Get Deal") được GA4 tự đo
// nhờ "Tính năng đo lường nâng cao" đã bật trong luồng dữ liệu.
export default function GoogleAnalytics() {
  if (process.env.NODE_ENV !== 'production' || !SITE.gaId) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${SITE.gaId}');`}
      </Script>
    </>
  );
}
