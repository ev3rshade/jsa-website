import type { NextConfig } from "next";

const config: NextConfig = {
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        // Other sites may not frame ours, which blocks tricking officers into clicking.
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "X-Content-Type-Options", value: "nosniff" },
      ],
    },
  ],
};

export default config;
