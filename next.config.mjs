import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Бекенд віддає фото з max-age=0, і без цього стиснене фото «старіло» за 60 с: кожен наступний перегляд стискав його
    // знову на єдиному процесорі. Імена фото унікальні (uuid) і не перезаписуються, тож 30 днів безпечно.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.audiparts.com.ua",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      // Local backend (BACKEND_URL=http://localhost:3005) serves images too.
      {
        protocol: "http",
        hostname: "localhost",
        port: "3005",
        pathname: "/**",
      },
    ],
  },

  // Адреса, яку знає Google Merchant Center, лишається тією самою; фід тепер у app/feeds/[file] (див. там чому).
  async rewrites() {
    return [{ source: "/google-merchant.xml", destination: "/feeds/google-merchant.xml" }];
  },

  experimental: {
    scrollRestoration: true,
    // The profile photo goes through a server action; the default 1 MB refuses an ordinary phone photo.
    serverActions: { bodySizeLimit: "6mb" },
  },

  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },

  // Усе тут вшивається в браузерний код. Секрети (токен monobank, ключі) сюди не додавати — лише серверний код через process.env.
  env: {
    BACKEND_URL: process.env.BACKEND_URL,
    STORE_ID: process.env.STORE_ID,
    GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
    // Public by design: Google shows it in every «Продовжити як …» window. The client secret stays on the API.
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXT_PUBLIC_PUBLIC_KEY: process.env.NEXT_PUBLIC_PUBLIC_KEY,
    NEXT_PUBLIC_URL_ENDPOINT: process.env.NEXT_PUBLIC_URL_ENDPOINT,
  },
};

export default withNextIntl(nextConfig);
