import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  turbopack: {
    // Prevent Next from picking an unrelated lockfile directory as root.
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
};

export default nextConfig;
