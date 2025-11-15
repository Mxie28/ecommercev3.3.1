import "next";

declare module "next" {
  interface NextConfig {
    /**
     * Compiler options for React
     */
    compiler?: {
      reactRemoveProperties?: boolean;
      [key: string]: any;
    };

    /**
     * Enable SWC minification
     */
    swcMinify?: boolean;

    /**
     * PWA configuration (from next-pwa)
     */
    pwa?: {
      dest?: string;
      register?: boolean;
      skipWaiting?: boolean;
      disable?: boolean;
      runtimeCaching?: unknown;
      [key: string]: any; // allows future options
    };
  }
}
