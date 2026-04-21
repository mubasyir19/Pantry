import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL("https://www.themealdb.com/images/**"),
      new URL("https://github.com/**"),
    ],
  },
};

export default nextConfig;
