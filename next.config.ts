import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // LAN IPs so the dev server can be opened from a phone on the same Wi-Fi
  allowedDevOrigins: ["192.168.178.156", "192.168.1.226", "192.168.*.*"],
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
