/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Configuration i18n pour next-intl
  i18n: {
    locales: ["fr", "ar"],
    defaultLocale: "fr",
    localeDetection: true,
  },
  trailingSlash: true,
};

module.exports = nextConfig;
