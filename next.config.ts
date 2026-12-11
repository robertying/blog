import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: false,
  reactCompiler: true,
  images: {
    // Content is at most 42rem (672px) wide, so 2x screens need 1344px at most.
    // The optimizer rejects any other width, so oversized variants can't be requested.
    deviceSizes: [640, 750, 828, 1080, 1344],
  },
};

export default nextConfig;
