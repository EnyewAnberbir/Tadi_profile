import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This app sits inside another Next project's folder: pin the workspace root here.
  turbopack: { root: path.resolve(__dirname) },
  images: {
    qualities: [75, 90],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
