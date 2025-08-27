/**
 * Analytics Configuration
 * Centralized configuration for all analytics providers
 */

export interface AnalyticsConfig {
  ga4: {
    measurementId: string
    enabled: boolean
    serverSideTracking: boolean
    hipaaCompliant: boolean
  }
  callrail: {
    accountId: string
    enabled: boolean
    defaultNumber: string
    trackingNumbers: Record<string, string>
  }
  facebook: {
    pixelId: string
    enabled: boolean
  }
  gtm: {
    containerId: string
    enabled: boolean
  }
}

// Environment-based configuration
export const analyticsConfig: AnalyticsConfig = {
  ga4: {
    measurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '',
    enabled: !!process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && process.env.NODE_ENV === 'production',
    serverSideTracking: process.env.NEXT_PUBLIC_GA4_SERVER_SIDE === 'true',
    hipaaCompliant: true
  },
  callrail: {
    accountId: process.env.NEXT_PUBLIC_CALLRAIL_ACCOUNT_ID || '',
    enabled: !!process.env.NEXT_PUBLIC_CALLRAIL_ACCOUNT_ID,
    defaultNumber: process.env.NEXT_PUBLIC_DEFAULT_PHONE || '(214) 555-0100',
    trackingNumbers: {
      organic: process.env.NEXT_PUBLIC_CALLRAIL_ORGANIC || '(214) 555-0101',
      paid: process.env.NEXT_PUBLIC_CALLRAIL_PAID || '(214) 555-0102',
      social: process.env.NEXT_PUBLIC_CALLRAIL_SOCIAL || '(214) 555-0103',
      direct: process.env.NEXT_PUBLIC_CALLRAIL_DIRECT || '(214) 555-0104'
    }
  },
  facebook: {
    pixelId: process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || '',
    enabled: !!process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && process.env.NODE_ENV === 'production'
  },
  gtm: {
    containerId: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || '',
    enabled: !!process.env.NEXT_PUBLIC_GTM_CONTAINER_ID
  }
}

// HIPAA-compliant event filtering
export const hipaaCompliantFields = [
  'event_category',
  'event_label',
  'value',
  'currency',
  'location_id',
  'condition_type',
  'treatment_type',
  'provider_specialty',
  'city',
  'traffic_source',
  'campaign_id',
  'ad_group',
  'keyword'
]

// Filter out PII from analytics events
export const sanitizeEventData = (eventData: Record<string, any>): Record<string, any> => {
  const sanitized: Record<string, any> = {}
  
  hipaaCompliantFields.forEach(field => {
    if (eventData[field] !== undefined) {
      sanitized[field] = eventData[field]
    }
  })
  
  return sanitized
}