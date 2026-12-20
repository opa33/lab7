import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/images/portrait-2.png",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/_next/image",
        has: [
          {
            type: "query" as const,
            key: "url",
            value: "/images/portrait-2.png",
          },
        ],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  turbopack: {
    rules: {
      ...(process.env.AMVERA_SANDBOX_TAGGERS
        ? Object.fromEntries(
            ["*.tsx", "*.jsx"].map((glob) => [glob, {
              condition: { not: "foreign" },
              loaders: [`${process.env.AMVERA_SANDBOX_TAGGERS}/next-loader.js`],
              as: glob,
            }]),
          )
        : {}),
    },
  },
};

export default nextConfig;
