import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {key: 'X-Content-Type-Options', value: 'nosniff'},
          {key: 'X-Frame-Options', value: 'SAMEORIGIN'},
          {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
          {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()'},
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {key: 'Cache-Control', value: 'public, max-age=31536000, immutable'},
        ],
      },
      {
        source: '/(og-image.png|favicon.ico|favicon-48x48.png|apple-touch-icon.png|icon-192x192.png|icon-512x512.png|logo-512x512.png|icon.svg)',
        headers: [
          {key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400'},
        ],
      },
    ];
  },
};

export default nextConfig;
