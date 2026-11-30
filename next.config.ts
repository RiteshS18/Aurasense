import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React strict mode for better development warnings
  reactStrictMode: true,

  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },

  // External packages that need to be transpiled
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei"],

  // Turbopack config (Next.js 16 default bundler)
  turbopack: {},

  // Serve the standalone HTML website at "/"
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/site.html",
        },
      ],
    };
  },
};

export default nextConfig;
