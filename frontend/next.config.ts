import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable server-side rewrites - let browser make direct API calls
  // This ensures cookies are sent correctly with credentials: 'include'
  async rewrites() {
    return [];  // No rewrites - browser handles API calls directly
  },
};

export default nextConfig;
