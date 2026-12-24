import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/delivery/:city(dubai|sharjah|abu-dhabi|ajman|ras-al-khaimah|umm-al-quwain|fujairah|al-ain)", destination: "/delivery", permanent: true },
      { source: "/gifts", has: [{ type: "query", key: "category", value: "(?<slug>[a-z-]+)" }], destination: "/category/:slug", permanent: true },
      { source: "/occasions/christmas", destination: "/occasions/new-year", permanent: true },
    ];
  },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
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
