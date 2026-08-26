import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "qpxgafmzblnjcztkwenf.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/categories/**",
      },
      {
        protocol: "https",
        hostname: "qpxgafmzblnjcztkwenf.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/item-images/**",
      },
      {
        protocol: "https",
        hostname: "qpxgafmzblnjcztkwenf.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/tenant-logos/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin({
  requestConfig: "./core/i18n/request.ts",
  experimental: {
    extract: true,
    messages: {
      path: "./core/i18n/messages",
      format: "json",
      locales: "infer",
      sourceLocale: "en",
    },
    srcPath: "./",
  },
});

export default withNextIntl(nextConfig);
