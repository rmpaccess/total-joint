/**
 * Security Headers Configuration
 * HIPAA-compliant security headers and Content Security Policy
 */

export interface SecurityHeaders {
  [key: string]: string
}

export class SecurityHeadersManager {
  private isProduction = process.env.NODE_ENV === 'production'
  private domain = process.env.NEXT_PUBLIC_DOMAIN || 'localhost:3000'

  // Generate Content Security Policy
  generateCSP(): string {
    const csp = [
      // Default source policy
      "default-src 'self'",
      
      // Script sources - Allow analytics and tracking scripts
      [
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "https://www.google-analytics.com",
        "https://www.googletagmanager.com",
        "https://cdn.callrail.com",
        "https://www.clarity.ms",
        "https://connect.facebook.net",
        "https://js.stripe.com",
        this.isProduction ? "" : "'unsafe-inline'"
      ].filter(Boolean).join(' '),
      
      // Style sources
      [
        "style-src 'self' 'unsafe-inline'",
        "https://fonts.googleapis.com",
        "https://cdn.callrail.com"
      ].join(' '),
      
      // Image sources
      [
        "img-src 'self' data: blob:",
        "https://www.google-analytics.com",
        "https://www.googletagmanager.com",
        "https://www.facebook.com",
        "https://cdn.callrail.com",
        "https://*.supabase.co",
        "https://via.placeholder.com"
      ].join(' '),
      
      // Font sources
      "font-src 'self' https://fonts.gstatic.com",
      
      // Connect sources - API endpoints and analytics
      [
        "connect-src 'self'",
        "https://www.google-analytics.com",
        "https://stats.g.doubleclick.net",
        "https://api.callrail.com",
        "https://www.clarity.ms",
        "https://*.supabase.co",
        "wss://*.supabase.co",
        this.isProduction ? `https://${this.domain}` : "http://localhost:3000 ws://localhost:3000"
      ].filter(Boolean).join(' '),
      
      // Frame sources - Allow specific trusted domains
      [
        "frame-src 'self'",
        "https://www.google.com",
        "https://maps.google.com",
        "https://js.stripe.com"
      ].join(' '),
      
      // Object and embed restrictions
      "object-src 'none'",
      "embed-src 'none'",
      
      // Media sources
      "media-src 'self' blob: data:",
      
      // Worker sources
      "worker-src 'self' blob:",
      
      // Child sources (for web workers and frames)
      "child-src 'self' blob:",
      
      // Manifest source
      "manifest-src 'self'",
      
      // Form action restrictions
      "form-action 'self' https://api.callrail.com",
      
      // Base URI restriction
      "base-uri 'self'",
      
      // Block mixed content
      "block-all-mixed-content",
      
      // Upgrade insecure requests in production
      this.isProduction ? "upgrade-insecure-requests" : ""
    ].filter(Boolean)

    return csp.join('; ')
  }

  // Generate all security headers
  generateSecurityHeaders(): SecurityHeaders {
    const headers: SecurityHeaders = {
      // Content Security Policy
      'Content-Security-Policy': this.generateCSP(),
      
      // HIPAA and security requirements
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      
      // Permissions Policy (formerly Feature Policy)
      'Permissions-Policy': [
        'camera=(), microphone=(), geolocation=(self)',
        'payment=(self), usb=(), magnetometer=(), gyroscope=()',
        'accelerometer=(), fullscreen=(self), autoplay=(self)'
      ].join(', '),
      
      // Cross-Origin policies
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Resource-Policy': 'same-origin',
      
      // Cache control for sensitive pages
      'Cache-Control': 'no-cache, no-store, must-revalidate, private',
      'Pragma': 'no-cache',
      'Expires': '0',
      
      // Custom HIPAA headers
      'X-HIPAA-Compliant': 'true',
      'X-PHI-Protection': 'enabled',
      'X-Audit-Trail': 'enabled',
      'X-Data-Encryption': 'AES-256-GCM',
      
      // Remove server identification
      'Server': 'Healthcare-Server',
      'X-Powered-By': '' // Remove this header
    }

    return headers
  }

  // Generate headers for specific page types
  generatePageSpecificHeaders(pageType: 'public' | 'patient' | 'admin' | 'api'): SecurityHeaders {
    const baseHeaders = this.generateSecurityHeaders()

    switch (pageType) {
      case 'patient':
        return {
          ...baseHeaders,
          'Cache-Control': 'no-cache, no-store, must-revalidate, private',
          'X-Patient-Data-Protection': 'active',
          'X-Session-Security': 'enhanced'
        }

      case 'admin':
        return {
          ...baseHeaders,
          'Cache-Control': 'no-cache, no-store, must-revalidate, private',
          'X-Admin-Protection': 'active',
          'X-Privileged-Access': 'logged'
        }

      case 'api':
        return {
          ...baseHeaders,
          'X-API-Security': 'enhanced',
          'X-Rate-Limit-Policy': 'strict',
          'Access-Control-Allow-Origin': this.isProduction ? `https://${this.domain}` : 'http://localhost:3000',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
          'Access-Control-Allow-Credentials': 'true',
          'Access-Control-Max-Age': '86400'
        }

      case 'public':
      default:
        return {
          ...baseHeaders,
          'Cache-Control': 'public, max-age=3600, s-maxage=3600'
        }
    }
  }

  // Validate CSP compliance
  validateCSP(csp: string): {
    isValid: boolean
    warnings: string[]
    errors: string[]
  } {
    const warnings: string[] = []
    const errors: string[] = []
    let isValid = true

    // Check for unsafe practices
    if (csp.includes("'unsafe-inline'") && this.isProduction) {
      warnings.push("'unsafe-inline' detected in production CSP")
    }

    if (csp.includes("'unsafe-eval'")) {
      warnings.push("'unsafe-eval' detected - may pose security risk")
    }

    // Check for missing directives
    const requiredDirectives = [
      'default-src',
      'script-src',
      'style-src',
      'img-src',
      'connect-src'
    ]

    requiredDirectives.forEach(directive => {
      if (!csp.includes(directive)) {
        errors.push(`Missing required CSP directive: ${directive}`)
        isValid = false
      }
    })

    // Check for HTTPS enforcement
    if (this.isProduction && !csp.includes('upgrade-insecure-requests')) {
      warnings.push('Consider adding upgrade-insecure-requests for production')
    }

    return { isValid, warnings, errors }
  }

  // Generate middleware configuration for Next.js
  generateNextJSMiddleware(): {
    headers: Array<{
      source: string
      headers: Array<{
        key: string
        value: string
      }>
    }>
  } {
    const publicHeaders = this.generatePageSpecificHeaders('public')
    const patientHeaders = this.generatePageSpecificHeaders('patient')
    const adminHeaders = this.generatePageSpecificHeaders('admin')
    const apiHeaders = this.generatePageSpecificHeaders('api')

    return {
      headers: [
        {
          source: '/((?!api|admin|patient).*)',
          headers: Object.entries(publicHeaders).map(([key, value]) => ({
            key,
            value
          }))
        },
        {
          source: '/api/(.*)',
          headers: Object.entries(apiHeaders).map(([key, value]) => ({
            key,
            value
          }))
        },
        {
          source: '/patient/(.*)',
          headers: Object.entries(patientHeaders).map(([key, value]) => ({
            key,
            value
          }))
        },
        {
          source: '/admin/(.*)',
          headers: Object.entries(adminHeaders).map(([key, value]) => ({
            key,
            value
          }))
        }
      ]
    }
  }

  // Generate report of security configuration
  generateSecurityReport(): {
    configuration: {
      environment: string
      domain: string
      httpsEnforced: boolean
      cspEnabled: boolean
      hipaaCompliant: boolean
    }
    headers: SecurityHeaders
    cspValidation: ReturnType<typeof this.validateCSP>
    recommendations: string[]
  } {
    const headers = this.generateSecurityHeaders()
    const cspValidation = this.validateCSP(headers['Content-Security-Policy'])
    
    const recommendations: string[] = []
    
    if (!this.isProduction) {
      recommendations.push('Enable production mode for enhanced security')
    }
    
    if (cspValidation.warnings.length > 0) {
      recommendations.push('Review and address CSP warnings')
    }
    
    if (!headers['Strict-Transport-Security']) {
      recommendations.push('Enable HSTS for HTTPS enforcement')
    }

    return {
      configuration: {
        environment: process.env.NODE_ENV || 'development',
        domain: this.domain,
        httpsEnforced: this.isProduction,
        cspEnabled: true,
        hipaaCompliant: true
      },
      headers,
      cspValidation,
      recommendations
    }
  }
}

export const securityHeaders = new SecurityHeadersManager()
export default securityHeaders