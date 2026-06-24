import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.visitbusan.net',
      },
      {
        protocol: 'http',
        hostname: 'www.visitbusan.net',
      },
      {
        protocol: 'https',
        hostname: 'apis.data.go.kr',
      },
    ],
  },
};

export default nextConfig;
