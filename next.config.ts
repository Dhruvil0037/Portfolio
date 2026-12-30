import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Images are made ahead of time by scripts/images.mjs, so no visitor waits for a resize.
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", imageSizes: [160], deviceSizes: [480, 960, 1400] },
  // Projects that are no longer shown.
  async redirects() {
    return ["kartipr", "learnexik"].map((slug) => ({
      source: `/projects/${slug}`,
      destination: "/#projects",
      permanent: false,
    }));
  },
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
