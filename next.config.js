const withNextIntl = require('next-intl/plugin')('./src/lib/i18n.ts')

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopack: true
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      {
        protocol: 'https', 
        hostname: 'images.unsplash.com',
      }
    ]
  },
  async redirects() {
    return [
      // Redirect common condition searches to service pages
      {
        source: '/knee-pain',
        destination: '/conditions/knee',
        permanent: true,
      },
      {
        source: '/shoulder-pain', 
        destination: '/conditions/shoulder',
        permanent: true,
      },
      {
        source: '/hip-pain',
        destination: '/conditions/hip',
        permanent: true,
      },
      // Redirect Spanish paths to proper locale structure
      {
        source: '/es/:path*',
        destination: '/:path*',
        has: [
          {
            type: 'header',
            key: 'x-pathname',
            value: '/es/(.*)',
          },
        ],
        permanent: true,
      },
    ]
  },
}

module.exports = withNextIntl(nextConfig)