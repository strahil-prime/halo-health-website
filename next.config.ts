import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // AVIF first (about 30% smaller than WebP), cached for a year.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    // 75 by default; hero slides 80, homepage highlight photos 85.
    qualities: [75, 80, 85],
  },
};

export default nextConfig;
