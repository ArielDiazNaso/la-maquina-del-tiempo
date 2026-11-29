import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Local images from /public are always allowed.
    // Add remote domains here if you later use a CDN:
    // remotePatterns: [{ protocol: "https", hostname: "your-cdn.com" }],
  },
};

export default nextConfig;
