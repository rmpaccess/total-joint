import type { NextConfig } from "next";
import { securityHeaders } from './src/lib/security/headers'

const nextConfig: NextConfig = {
  // Performance optimizations
  poweredByHeader: false,
  generateEtags: true,
  compress: true,

  // Image optimization
  images: {
    domains: [
      'via.placeholder.com',
      'your-domain.com',
      'supabase.co'
    ],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Internationalization
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    localeDetection: false, // HIPAA compliance - don't auto-detect
  },

  // Security headers
  async headers() {
    const headerConfig = securityHeaders.generateNextJSMiddleware()
    return headerConfig.headers
  },

  // Environment variables validation
  env: {
    CUSTOM_HIPAA_COMPLIANCE: process.env.HIPAA_COMPLIANT_MODE || 'true',
    CUSTOM_AUDIT_ENABLED: process.env.AUDIT_LOG_ENABLED || 'true',
  },

  // Webpack configuration for security
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Security optimizations
    config.optimization = {
      ...config.optimization,
      minimize: !dev,
      sideEffects: false,
    }

    // Remove source maps in production for security
    if (!dev) {
      config.devtool = false
    }

    // Analytics and tracking scripts optimization
    config.resolve.alias = {
      ...config.resolve.alias,
      // Alias for consistent imports
    }

    return config
  },

  // Experimental features
  experimental: {
    // Enable app directory
    appDir: true,
    // Server components
    serverComponents: true,
    // Turbo features
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },

  // Redirects for SEO and security
  async redirects() {
    return [
      // HTTP to HTTPS redirect (handled by reverse proxy in production)
      // Add any other necessary redirects
    ]
  },

  // Rewrites for clean URLs
  async rewrites() {
    return [
      // API rewrites if needed
      {
        source: '/health',
        destination: '/api/health',
      },
      {
        source: '/compliance-status',
        destination: '/api/compliance/status',
      },
    ]
  },

  // Output configuration
  output: 'standalone', // For Docker deployments
  trailingSlash: false,
  
  // TypeScript configuration
  typescript: {
    // Disable type checking during build (handled by CI/CD)
    ignoreBuildErrors: false,
  },

  // ESLint configuration
  eslint: {
    // Disable ESLint during build (handled by CI/CD)
    ignoreDuringBuilds: false,
  },

  // Build optimizations
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
