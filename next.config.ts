import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    // Disable sharp-based image optimization to avoid native module issues on Vercel
    unoptimized: true,
  },
};

export default nextConfig;
