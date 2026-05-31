import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "randomuser.me" },
      { protocol: "https", hostname: "imldfmnzmdwqkywtuemn.supabase.co" },
    ],
  },
};

export default nextConfig;
