import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js dev tools badge in the corner of the viewport.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 88],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
