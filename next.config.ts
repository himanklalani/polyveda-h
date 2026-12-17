import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.polyveda.com' }],
        destination: 'https://polyveda.com/:path*',
        permanent: true,
      },
    ];
  },
  allowedDevOrigins: [
    '192.168.0.112',
    '192.168.0.115',
    '192.168.0.104',
    '192.168.29.61',
    'http://192.168.0.112:3000',
    'http://192.168.0.115:3000',
    'http://192.168.0.104:3000',
    'http://192.168.29.61:3000',
  ],
};

export default nextConfig;
