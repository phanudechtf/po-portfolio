import type { NextConfig } from "next";

// The portfolio is a plain static page in public/index.html.
// Serve it at "/" before Next's own routes are checked.
const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/index.html" }],
    };
  },
};

export default nextConfig;
