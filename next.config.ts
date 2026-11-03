import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  async redirects() {
    return [
      {
        source: "/program/game-development",
        destination: "/program/microsoft-office",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
