import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/images/:path*",
        destination: "https://qokbynptuwcxxogg.public.blob.vercel-storage.com/partners/:path*",
      },
    ];
  },
};

export default nextConfig;
