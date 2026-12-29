import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    // This project page was removed; keep old links working.
    return [{ source: "/work/aratoluwada-cv", destination: "/work", permanent: false }];
  },
};

export default nextConfig;
