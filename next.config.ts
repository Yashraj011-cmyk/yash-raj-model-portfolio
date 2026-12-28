import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Keep local development on localhost:3000/ while production builds target
  // the GitHub Pages repository subpath.
  basePath: process.env.NODE_ENV === "development" ? "" : "/yash-raj-model-portfolio",
  trailingSlash: true,
  images: {
    unoptimized: true,
    qualities: [75, 85],
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
