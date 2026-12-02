import type { NextConfig } from "next";

// GitHub Pages serves this site from /<repo-name>/, so the build needs a base
// path there. The deploy workflow sets NEXT_PUBLIC_BASE_PATH; locally it's empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
