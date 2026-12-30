import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "queeryouthgroup.org.np",
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'dictionary.queeryouthgroup.org.np' }],
        destination: 'https://queeryouthgroup.org.np/en/dictionary',
        permanent: false,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin(); 
export default withNextIntl(nextConfig);