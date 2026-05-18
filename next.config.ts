import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow build even with font warnings in restricted environments
  typescript: { ignoreBuildErrors: false },
  eslint: { ignoreDuringBuilds: false },
};

export default nextConfig;
