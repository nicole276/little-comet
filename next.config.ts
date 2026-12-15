
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/little-comet",
  assetPrefix: "/little-comet/",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
