import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Runs as a Node container on website-vm (the chat assistant API runs in-process).
  output: "standalone",
  images: { unoptimized: true },
  experimental: {
    cpus: 2,
    memoryBasedWorkersCount: true,
    webpackMemoryOptimizations: true,
    serverSourceMaps: false,
  },
  productionBrowserSourceMaps: false,
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
