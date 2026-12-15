import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF is a little smaller but very slow to encode on first request.
    formats: ["image/webp"],
    deviceSizes: [360, 640, 828, 1080, 1280, 1600],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Product photos hosted on your YouCan CDN or any https host can be used directly.
    remotePatterns: [
      { protocol: "https", hostname: "cdn.youcan.shop" },
      { protocol: "https", hostname: "assets.youcan.shop" },
    ],
  },
};

export default nextConfig;
