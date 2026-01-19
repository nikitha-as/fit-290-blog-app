import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "humble-sharing-e27f13c3c9.media.strapiapp.com",
      },
      // {
      //   protocol: "http",
      //   hostname: "localhost",
      //   port: "1337",
      //   pathname: "/uploads/**/*",
      // },
    ],
  },
};

export default nextConfig;
