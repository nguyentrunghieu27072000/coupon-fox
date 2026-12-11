import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Xuất toàn bộ site thành file tĩnh trong ./out để host trên Cloudflare (xem wrangler.jsonc)
  output: 'export',
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    // Static export không có server tối ưu ảnh
    unoptimized: true,
  },
};

export default nextConfig;
