import type { NextConfig } from "next";
import withPWA from "next-pwa";
import runtimeCaching from "next-pwa/cache";

const isProd = process.env.NODE_ENV === "production";

/**
 * PWA options only
 */
const pwaOptions = {
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: !isProd,
  runtimeCaching,
};

/**
 * Wrap with PWA
 */
const withPWAConfig = withPWA(pwaOptions);

/**
 * Merge with Next.js config
 */
const nextConfig: NextConfig = {
  ...withPWAConfig,

  reactStrictMode: true, // Highlight potential problems

  // Compiler options (React)
  compiler: {
    reactRemoveProperties: true, // Remove __DEV__ in production
  },

  // Allowed image domains
  images: {
    domains: ["yourcdn.com", "images.unsplash.com"],
  },

  // Optional Webpack customization
  webpack: (config) => config,
};

export default nextConfig;
