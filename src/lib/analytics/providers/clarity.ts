/**
 * Microsoft Clarity Provider
 * Heatmaps and user session recording with HIPAA compliance
 */

import { analyticsConfig } from '../config'

declare global {
  interface Window {
    clarity: {
      (command: string, ...args: any[]): void;
      q?: any[];
    };
  }
}

interface ClarityConfig {
  projectId: string
  enabled: boolean
  hipaaCompliant: boolean
  maskSensitiveContent: boolean
}

class ClarityProvider {
  private initialized = false
  private config: ClarityConfig = {
    projectId: process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '',
    enabled: !!process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID && process.env.NODE_ENV === 'production',
    hipaaCompliant: true,
    maskSensitiveContent: true
  }

  constructor() {
    this.initialize()
  }

  private initialize(): void {
    if (!this.config.enabled || !this.config.projectId || this.initialized) {
      return
    }

    try {
      // Load Clarity script
      (function(c: any, l: any, a: any, r: any, i: any, t: any, y: any) {
        c[a] = c[a] || function() {
          (c[a].q = c[a].q || []).push(arguments)
        }
        t = l.createElement(r)
        t.async = 1
        t.src = "https://www.clarity.ms/tag/" + i
        y = l.getElementsByTagName(r)[0]
        y.parentNode.insertBefore(t, y)
      })(window, document, "clarity", "script", this.config.projectId)

      // Configure HIPAA-compliant settings
      this.setupHIPAACompliance()

      this.initialized = true
      console.log('Microsoft Clarity initialized with HIPAA compliance')
    } catch (error) {
      console.error('Clarity initialization failed:', error)
    }
  }

  private setupHIPAACompliance(): void {
    if (!window.clarity) return

    // Set HIPAA-compliant configuration
    window.clarity('set', {
      // Mask sensitive form fields
      'MaskTextSelector': [
        'input[type="email"]',
        'input[type="tel"]',
        'input[name*="phone"]',
        'input[name*="email"]',
        'input[name*="name"]',
        'input[name*="address"]',
        'input[name*="ssn"]',
        'input[name*="dob"]',
        'input[name*="birth"]',
        'textarea[name*="message"]',
        'textarea[name*="note"]',
        'textarea[name*="comment"]',
        '.phi-field',
        '.patient-info',
        '.sensitive-data'
      ].join(','),
      
      // Mask sensitive element content
      'MaskElementSelector': [
        '.patient-data',
        '.medical-info',
        '.phi-content',
        '.insurance-info',
        '.payment-info',
        '.personal-info'
      ].join(','),
      
      // Configure recording settings
      'UploadOnCapture': false, // Review recordings before upload
      'CookieConsentRequired': true,
      'DataRetentionPeriod': 90, // 90 days max retention
      'GDPRCompliant': true,
      'HIPAACompliant': true
    })

    // Set custom dimensions for healthcare analytics
    this.setCustomDimensions({
      site_type: 'healthcare',
      specialty: 'orthopedic',
      hipaa_compliant: true,
      data_masked: true
    })
  }

  // Set custom dimensions for segmentation
  setCustomDimensions(dimensions: Record<string, any>): void {
    if (!this.initialized || !window.clarity) return

    try {
      Object.entries(dimensions).forEach(([key, value]) => {
        window.clarity('set', key, value)
      })
    } catch (error) {
      console.error('Clarity custom dimensions error:', error)
    }
  }

  // Track custom events
  trackEvent(eventName: string, properties?: Record<string, any>): void {
    if (!this.initialized || !window.clarity) return

    try {
      if (properties) {
        // Filter out any potentially sensitive data
        const safeProperties = this.sanitizeProperties(properties)
        window.clarity('event', eventName, safeProperties)
      } else {
        window.clarity('event', eventName)
      }
    } catch (error) {
      console.error('Clarity event tracking error:', error)
    }
  }

  // Sanitize properties to remove PII
  private sanitizeProperties(properties: Record<string, any>): Record<string, any> {
    const sanitized: Record<string, any> = {}
    const allowedFields = [
      'event_category',
      'event_action',
      'event_label',
      'value',
      'city',
      'location_id',
      'condition_type',
      'treatment_type',
      'provider_specialty',
      'traffic_source',
      'campaign_id',
      'page_type',
      'device_type',
      'browser_type',
      'session_duration'
    ]

    allowedFields.forEach(field => {
      if (properties[field] !== undefined) {
        sanitized[field] = properties[field]
      }
    })

    return sanitized
  }

  // Track appointment booking events
  trackAppointmentBooking(data: {
    condition: string
    location_id: string
    provider_specialty: string
    booking_method: string
    appointment_type: string
    city: string
  }): void {
    this.trackEvent('appointment_booking', {
      event_category: 'conversion',
      condition_type: data.condition,
      location_id: data.location_id,
      provider_specialty: data.provider_specialty,
      booking_method: data.booking_method,
      appointment_type: data.appointment_type,
      city: data.city
    })
  }

  // Track form interactions
  trackFormInteraction(data: {
    form_type: string
    interaction_type: 'start' | 'progress' | 'complete' | 'abandon'
    step?: number
    total_steps?: number
    location_id?: string
    city: string
  }): void {
    this.trackEvent('form_interaction', {
      event_category: 'form',
      event_action: data.interaction_type,
      form_type: data.form_type,
      step: data.step,
      total_steps: data.total_steps,
      location_id: data.location_id,
      city: data.city
    })
  }

  // Track diagnostic quiz usage
  trackDiagnosticQuiz(data: {
    quiz_type: string
    questions_answered: number
    total_questions: number
    completion_time: number
    city: string
  }): void {
    this.trackEvent('diagnostic_quiz', {
      event_category: 'engagement',
      quiz_type: data.quiz_type,
      questions_answered: data.questions_answered,
      total_questions: data.total_questions,
      completion_rate: (data.questions_answered / data.total_questions) * 100,
      completion_time: data.completion_time,
      city: data.city
    })
  }

  // Track treatment page engagement
  trackTreatmentEngagement(data: {
    treatment_type: string
    engagement_type: string
    time_on_page: number
    scroll_depth: number
    city: string
  }): void {
    this.trackEvent('treatment_engagement', {
      event_category: 'content',
      treatment_type: data.treatment_type,
      engagement_type: data.engagement_type,
      time_on_page: data.time_on_page,
      scroll_depth: data.scroll_depth,
      city: data.city
    })
  }

  // Track provider profile views
  trackProviderProfile(data: {
    provider_specialty: string
    location_id: string
    interaction_type: string
    time_on_profile: number
    city: string
  }): void {
    this.trackEvent('provider_profile', {
      event_category: 'provider',
      provider_specialty: data.provider_specialty,
      location_id: data.location_id,
      interaction_type: data.interaction_type,
      time_on_profile: data.time_on_profile,
      city: data.city
    })
  }

  // Track phone call clicks
  trackPhoneCall(data: {
    tracking_number: string
    location_id?: string
    traffic_source: string
    city: string
  }): void {
    this.trackEvent('phone_call', {
      event_category: 'conversion',
      location_id: data.location_id,
      traffic_source: data.traffic_source,
      city: data.city
    })
  }

  // Track location finder usage
  trackLocationFinder(data: {
    search_method: string
    results_count: number
    city: string
  }): void {
    this.trackEvent('location_finder', {
      event_category: 'search',
      search_method: data.search_method,
      results_count: data.results_count,
      city: data.city
    })
  }

  // Track user journey milestones
  trackJourneyMilestone(milestone: string, data?: Record<string, any>): void {
    this.trackEvent('journey_milestone', {
      event_category: 'user_journey',
      milestone: milestone,
      ...this.sanitizeProperties(data || {})
    })
  }

  // Track page performance
  trackPagePerformance(data: {
    page_type: string
    load_time: number
    first_contentful_paint: number
    largest_contentful_paint: number
    city: string
  }): void {
    this.trackEvent('page_performance', {
      event_category: 'performance',
      page_type: data.page_type,
      load_time: data.load_time,
      first_contentful_paint: data.first_contentful_paint,
      largest_contentful_paint: data.largest_contentful_paint,
      city: data.city
    })
  }

  // Identify user session (non-PII only)
  identifySession(sessionData: {
    city: string
    traffic_source?: string
    campaign_id?: string
    device_type?: string
    browser_type?: string
  }): void {
    if (!this.initialized || !window.clarity) return

    try {
      window.clarity('identify', {
        city: sessionData.city,
        traffic_source: sessionData.traffic_source,
        campaign_id: sessionData.campaign_id,
        device_type: sessionData.device_type,
        browser_type: sessionData.browser_type,
        session_start: new Date().toISOString()
      })
    } catch (error) {
      console.error('Clarity session identification error:', error)
    }
  }

  // Pause recording for sensitive pages
  pauseRecording(): void {
    if (!this.initialized || !window.clarity) return

    try {
      window.clarity('pause')
    } catch (error) {
      console.error('Clarity pause recording error:', error)
    }
  }

  // Resume recording
  resumeRecording(): void {
    if (!this.initialized || !window.clarity) return

    try {
      window.clarity('resume')
    } catch (error) {
      console.error('Clarity resume recording error:', error)
    }
  }

  // Upgrade session for important user actions
  upgradeSession(): void {
    if (!this.initialized || !window.clarity) return

    try {
      window.clarity('upgrade')
    } catch (error) {
      console.error('Clarity upgrade session error:', error)
    }
  }

  // Get current session info
  getSessionInfo(): { sessionId?: string; userId?: string } {
    if (!this.initialized || !window.clarity) return {}

    try {
      return {
        sessionId: window.clarity('sessionId'),
        userId: window.clarity('userId')
      }
    } catch (error) {
      console.error('Clarity get session info error:', error)
      return {}
    }
  }
}

export const clarityProvider = new ClarityProvider()
export default clarityProvider