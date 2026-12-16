/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    // Optimization runs inside `next start` on Hostinger. `sharp` is a direct
    // dependency so the server resizes to AVIF/WebP instead of sending originals.
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    // Cap at 1920 so a full-bleed photo is not encoded at 3840px on a small host.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    // Next.js 16 only encodes qualities listed here. 90 is for the payment QR.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'uploadthing.com',
      },
      {
        protocol: 'https',
        hostname: '*.uploadthing.com',
      },
      {
        protocol: 'https',
        hostname: 'utfs.io',
      },
      {
        protocol: 'https',
        hostname: '*.utfs.io',
      },
      {
        protocol: 'https',
        hostname: 'ufs.sh',
      },
      {
        protocol: 'https',
        hostname: '*.ufs.sh',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'https',
        hostname: '*.vercel.app',
      },
    ],
    // UploadThing file URLs do not change, so keep the resized copy for a year.
    // The optimizer sends Cache-Control: public, max-age=<ttl>, must-revalidate
    // using the larger of this value and the upstream image's own max-age.
    minimumCacheTTL: 31536000, // 1 year in seconds
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
  headers: async () => {
    const oneYear = 'public, max-age=31536000, immutable'
    // Files in public/ are requested by their real path (logo in the header,
    // favicon, fonts). Hashed files under /_next/static are cached by Next
    // itself. Resized photos are cached by minimumCacheTTL on /_next/image
    // (that URL is a query string, so a "/_next/image/:path*" rule never matches).
    const longCached = [
      '/fonts/:path*',
      '/favicon.png',
      '/favicon-32.png',
      '/apple-icon.png',
      '/ink-logo.jpg',
      '/ink-mark.png',
      '/icon.svg',
      '/placeholder.svg',
      '/placeholder-logo.svg',
      '/placeholder-user.jpg',
    ]
    return [
      {
        source: '/image/:path*',
        headers: [
          { key: 'Cache-Control', value: oneYear },
          {
            key: 'Content-Security-Policy',
            value: "img-src 'self' data: https:",
          },
        ],
      },
      ...longCached.map((source) => ({
        source,
        headers: [{ key: 'Cache-Control', value: oneYear }],
      })),
    ]
  },
  // Turbopack config
  turbopack: {},
}

export default nextConfig
