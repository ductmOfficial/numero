import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Every page lives under a locale; Vietnamese is the default.
  redirects() {
    return Promise.resolve([{ source: "/", destination: "/vi", permanent: false }]);
  },
};

export default nextConfig;
