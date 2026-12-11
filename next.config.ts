import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Đã gỡ basePath để deploy chạy trực tiếp tại domain gốc (vd: https://xxx.vercel.app/)
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

nextConfig.env = {
  ...nextConfig.env,
  NEXT_PUBLIC_BASE_PATH: nextConfig.basePath ?? "",
};

export default nextConfig;
