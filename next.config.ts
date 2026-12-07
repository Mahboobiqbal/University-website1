import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";

const projectRoot = fs.realpathSync?.native
  ? fs.realpathSync.native(process.cwd())
  : process.cwd();

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "127.0.0.1:3000",
    "localhost:3000",
  ],
  experimental: {
    optimizePackageImports: ["framer-motion", "swiper", "leaflet", "react-leaflet"],
  },
  headers: async () => {
    const mediaCache = {
      key: "Cache-Control",
      value: "public, max-age=86400, stale-while-revalidate=604800",
    };
    const mediaExtensions = [
      "jpg",
      "jpeg",
      "png",
      "gif",
      "webp",
      "avif",
      "svg",
      "ico",
      "mp4",
      "webm",
      "woff",
      "woff2",
      "ttf",
      "otf",
    ];
    return [
      ...mediaExtensions.map((extension) => ({
        source: `/:path*.${extension}`,
        headers: [mediaCache],
      })),
      {
        source: "/api/search",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=30, s-maxage=60, stale-while-revalidate=300",
          },
        ],
      },
    ];
  },
  webpack: (config) => {
    config.context = projectRoot;
    config.resolve = config.resolve || {};
    config.resolve.modules = [
      path.resolve(projectRoot, "node_modules"),
      ...(config.resolve.modules || ["node_modules"]),
    ];
    return config;
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uswat.edu.pk",
      },
      {
        protocol: "http",
        hostname: "uswat.edu.pk",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
