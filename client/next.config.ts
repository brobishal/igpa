import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is for photographs; everything else uses the default 75.
  images: { qualities: [75, 90] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Every address except the real domain tells search engines not to list it.
  async headers() {
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: "(www\\.)?igpa\\.org\\.np" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  // Old WordPress addresses that must keep working (brief, section 9).
  async redirects() {
    return [
      { source: "/contat", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
