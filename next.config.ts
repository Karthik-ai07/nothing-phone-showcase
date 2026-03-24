import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/nothing-phone-showcase',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
