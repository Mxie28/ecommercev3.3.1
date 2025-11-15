// src/types/next-pwa.d.ts

// TypeScript declaration for next-pwa module
declare module "next-pwa" {
  import type { NextConfig } from "next";

  /**
   * withPWA is a wrapper function that adds PWA support to Next.js config.
   * @param nextConfig - The Next.js configuration object
   * @returns Next.js configuration enhanced with PWA
   */
  function withPWA(nextConfig: NextConfig): NextConfig;

  export default withPWA;
}

// TypeScript declaration for next-pwa cache
declare module "next-pwa/cache" {
  /**
   * runtimeCaching defines caching strategies used by next-pwa
   * It is typically an array of caching rules for service worker
   */
  const runtimeCaching: unknown;

  export default runtimeCaching;
}
