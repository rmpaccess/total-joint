/**
 * CallRail Provider
 * Dynamic number insertion and call tracking by traffic source
 */

import { analyticsConfig } from '../config'

interface CallRailConfig {
  swap: string
  target: string
  format: string
  callback?: (number: string, number_info: any) => void
}

class CallRailProvider {
  private config = analyticsConfig.callrail
  private initialized = false
  private currentTrafficSource: string = 'direct'
  private callRailScript: HTMLScriptElement | null = null

  constructor() {
    if (typeof window !== 'undefined') {
      this.detectTrafficSource()
      this.initialize()
    }
  }

  private detectTrafficSource(): void {
    if (typeof window === 'undefined') return

    const urlParams = new URLSearchParams(window.location.search)
    const referrer = document.referrer
    const hostname = window.location.hostname

    // Check UTM parameters first
    const utmSource = urlParams.get('utm_source')
    const utmMedium = urlParams.get('utm_medium')

    if (utmSource && utmMedium) {
      if (utmMedium === 'cpc' || utmMedium === 'ppc') {
        this.currentTrafficSource = 'paid'
      } else if (utmMedium === 'social') {
        this.currentTrafficSource = 'social'
      } else if (utmMedium === 'email') {
        this.currentTrafficSource = 'email'
      } else {
        this.currentTrafficSource = 'referral'
      }
      return
    }

    // Check referrer for organic vs direct
    if (!referrer || referrer === '') {
      this.currentTrafficSource = 'direct'
    } else {
      const referrerHostname = new URL(referrer).hostname
      
      if (referrerHostname === hostname) {
        this.currentTrafficSource = 'direct'
      } else if (this.isSearchEngine(referrerHostname)) {
        this.currentTrafficSource = 'organic'
      } else if (this.isSocialMedia(referrerHostname)) {
        this.currentTrafficSource = 'social'
      } else {
        this.currentTrafficSource = 'referral'
      }
    }
  }

  private isSearchEngine(hostname: string): boolean {
    const searchEngines = [
      'google.com', 'bing.com', 'yahoo.com', 'duckduckgo.com',
      'baidu.com', 'yandex.com', 'ask.com'
    ]
    return searchEngines.some(engine => hostname.includes(engine))
  }

  private isSocialMedia(hostname: string): boolean {
    const socialSites = [
      'facebook.com', 'twitter.com', 'x.com', 'linkedin.com',
      'instagram.com', 'youtube.com', 'tiktok.com', 'pinterest.com'
    ]
    return socialSites.some(site => hostname.includes(site))
  }

  private initialize(): void {
    if (!this.config.enabled || !this.config.accountId || this.initialized) {
      return
    }

    try {
      // Load CallRail script
      this.loadCallRailScript()
      this.initialized = true
      console.log('CallRail initialized for traffic source:', this.currentTrafficSource)
    } catch (error) {
      console.error('CallRail initialization failed:', error)
    }
  }

  private loadCallRailScript(): void {
    if (typeof window === 'undefined' || this.callRailScript) return

    this.callRailScript = document.createElement('script')
    this.callRailScript.type = 'text/javascript'
    this.callRailScript.async = true
    this.callRailScript.src = `https://client.callrail.com/cc.js?ver=1.0&a=${this.config.accountId}&t=auto`
    
    const firstScript = document.getElementsByTagName('script')[0]
    firstScript.parentNode?.insertBefore(this.callRailScript, firstScript)
  }

  // Get the appropriate tracking number based on traffic source
  getTrackingNumber(): string {
    if (!this.config.enabled) {
      return this.config.defaultNumber
    }

    const trackingNumber = this.config.trackingNumbers[this.currentTrafficSource]
    return trackingNumber || this.config.defaultNumber
  }

  // Get traffic source for analytics
  getTrafficSource(): string {
    return this.currentTrafficSource
  }

  // Track call events
  trackCall(data: {
    number: string
    callType: 'appointment' | 'information' | 'urgent'
    locationId?: string
    duration?: number
  }): void {
    if (!this.initialized || typeof window === 'undefined') return

    // CallRail automatically tracks calls, but we can add custom data
    if (window.CallRail) {
      window.CallRail('track', 'call', {
        number: data.number,
        call_type: data.callType,
        location_id: data.locationId,
        traffic_source: this.currentTrafficSource,
        duration: data.duration
      })
    }

    // Also track in GA4 if available
    if (window.gtag) {
      window.gtag('event', 'phone_call', {
        event_category: 'conversion',
        event_label: `${data.callType} - ${this.currentTrafficSource}`,
        call_type: data.callType,
        tracking_number: data.number,
        location_id: data.locationId,
        traffic_source: this.currentTrafficSource,
        value: 75
      })
    }
  }

  // Setup dynamic number insertion
  setupDynamicInsertion(selector: string = 'tel'): void {
    if (!this.initialized || typeof window === 'undefined') return

    const elements = document.querySelectorAll(`[href^="${selector}:"], .phone-number, .tracking-number`)
    const trackingNumber = this.getTrackingNumber()

    elements.forEach(element => {
      if (element.tagName === 'A') {
        // Update href attribute for tel: links
        element.setAttribute('href', `tel:${trackingNumber.replace(/[^0-9]/g, '')}`)
      }
      
      // Update displayed text
      if (element.textContent && element.textContent.includes('(214)')) {
        element.textContent = trackingNumber
      }
    })
  }

  // Setup call event listeners
  setupCallTracking(): void {
    if (!this.initialized || typeof window === 'undefined') return

    // Track clicks on phone links
    document.addEventListener('click', (event) => {
      const target = event.target as HTMLElement
      
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('tel:')) {
        const phoneNumber = target.getAttribute('href')?.replace('tel:', '') || ''
        
        this.trackCall({
          number: phoneNumber,
          callType: 'appointment', // Default, could be enhanced with data attributes
          locationId: target.dataset.locationId
        })
      }
    })

    // Listen for CallRail events
    if (window.CallRail) {
      window.CallRail('on', 'call_complete', (call: any) => {
        // Track completed calls
        if (window.gtag) {
          window.gtag('event', 'call_complete', {
            event_category: 'conversion',
            call_duration: call.duration,
            call_outcome: call.outcome,
            tracking_number: call.tracking_number,
            traffic_source: this.currentTrafficSource,
            value: call.duration > 60 ? 150 : 75 // Higher value for longer calls
          })
        }
      })

      window.CallRail('on', 'form_submission', (form: any) => {
        // Track web forms that include CallRail data
        if (window.gtag) {
          window.gtag('event', 'callrail_form_submission', {
            event_category: 'lead_generation',
            form_id: form.form_id,
            traffic_source: this.currentTrafficSource,
            value: 50
          })
        }
      })
    }
  }

  // Get call analytics data
  getCallAnalytics(): Promise<any> {
    if (!this.config.enabled) {
      return Promise.resolve(null)
    }

    // This would integrate with CallRail API for server-side analytics
    // For now, return basic client-side data
    return Promise.resolve({
      traffic_source: this.currentTrafficSource,
      tracking_number: this.getTrackingNumber(),
      calls_today: 0, // Would come from API
      conversion_rate: 0 // Would come from API
    })
  }

  // Update traffic source dynamically (for SPA navigation)
  updateTrafficSource(source: string): void {
    this.currentTrafficSource = source
    this.setupDynamicInsertion()
  }

  // Cleanup
  destroy(): void {
    if (this.callRailScript && this.callRailScript.parentNode) {
      this.callRailScript.parentNode.removeChild(this.callRailScript)
      this.callRailScript = null
    }
    this.initialized = false
  }
}

// Global CallRail interface
declare global {
  interface Window {
    CallRail: any
  }
}

export const callRailProvider = new CallRailProvider()
export default callRailProvider