import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Khớp với tên repository trên GitHub (hungvan93/anniversary)
  // (Nếu sau này dùng custom domain hoặc username.github.io thì xóa dòng basePath này đi)
  basePath: "/anniversary",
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
