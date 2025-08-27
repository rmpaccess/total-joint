/**
 * Google Analytics 4 Provider
 * HIPAA-compliant GA4 implementation with enhanced ecommerce
 */

import ReactGA from 'react-ga4'
import { analyticsConfig, sanitizeEventData } from '../config'
import { AnalyticsEvent } from '../events'

class GA4Provider {
  private initialized = false
  private config = analyticsConfig.ga4

  constructor() {
    this.initialize()
  }

  private initialize(): void {
    if (!this.config.enabled || !this.config.measurementId || this.initialized) {
      return
    }

    try {
      ReactGA.initialize(this.config.measurementId, {
        gtagOptions: {
          // HIPAA compliance settings
          anonymize_ip: true,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          restricted_data_processing: true,
          
          // Enhanced ecommerce settings
          send_page_view: false, // We'll send manually for better control
          
          // Custom settings for healthcare
          custom_map: {
            custom1: 'condition_type',
            custom2: 'location_id',
            custom3: 'provider_specialty',
            custom4: 'traffic_source',
            custom5: 'city'
          }
        },
        testMode: process.env.NODE_ENV === 'development'
      })

      this.initialized = true
      console.log('GA4 initialized with HIPAA compliance')
    } catch (error) {
      console.error('GA4 initialization failed:', error)
    }
  }

  // Track page views with healthcare context
  trackPageView(path: string, title?: string, additionalData?: Record<string, any>): void {
    if (!this.initialized) return

    const sanitizedData = sanitizeEventData({
      page_title: title,
      page_location: path,
      ...additionalData
    })

    ReactGA.send({
      hitType: 'pageview',
      page: path,
      title: title,
      ...sanitizedData
    })
  }

  // Track custom events with HIPAA compliance
  trackEvent(event: AnalyticsEvent): void {
    if (!this.initialized) return

    const sanitizedEvent = sanitizeEventData(event)
    
    ReactGA.event(sanitizedEvent.event, {
      event_category: sanitizedEvent.event_category,
      event_label: sanitizedEvent.event_label,
      value: sanitizedEvent.value,
      ...sanitizedEvent
    })
  }

  // Track healthcare-specific conversions
  trackAppointmentBooking(data: {
    location_id?: string
    condition: string
    provider_specialty?: string
    appointment_type: string
    booking_method: string
    city: string
    value?: number
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'appointment_booking',
      event_category: 'conversion',
      event_label: `${data.condition} - ${data.city}`,
      value: data.value || 150,
      currency: 'USD',
      ...data
    })

    ReactGA.event('appointment_booking', eventData)

    // Also track as enhanced ecommerce purchase
    ReactGA.gtag('event', 'purchase', {
      transaction_id: `appt_${Date.now()}`,
      value: eventData.value,
      currency: 'USD',
      items: [{
        item_id: `consultation_${data.condition}`,
        item_name: `${data.condition} Consultation`,
        item_category: 'consultation',
        item_category2: data.provider_specialty,
        price: eventData.value,
        quantity: 1,
        location_id: data.location_id
      }]
    })
  }

  // Track form submissions with step tracking
  trackFormSubmission(data: {
    form_type: string
    location_id?: string
    condition?: string
    step_completed?: number
    total_steps?: number
    city: string
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'form_submission',
      event_category: 'lead_generation',
      event_label: `${data.form_type} - ${data.city}`,
      value: 50,
      ...data
    })

    ReactGA.event('form_submission', eventData)

    // Track form abandonment if not completed
    if (data.step_completed && data.total_steps && data.step_completed < data.total_steps) {
      ReactGA.event('form_abandonment', {
        event_category: 'engagement',
        form_type: data.form_type,
        step_abandoned: data.step_completed,
        total_steps: data.total_steps
      })
    }
  }

  // Track phone calls with CallRail integration
  trackPhoneCall(data: {
    call_type: string
    tracking_number: string
    location_id?: string
    traffic_source?: string
    city: string
    duration?: number
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'phone_call',
      event_category: 'conversion',
      event_label: `${data.call_type} - ${data.city}`,
      value: 75,
      ...data
    })

    ReactGA.event('phone_call', eventData)
  }

  // Track diagnostic quiz completion
  trackQuizCompletion(data: {
    quiz_type: string
    score?: number
    condition_suggested?: string
    location_suggested?: string
    city: string
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'diagnostic_quiz_completion',
      event_category: 'engagement',
      event_label: `${data.quiz_type} - ${data.city}`,
      value: 25,
      ...data
    })

    ReactGA.event('diagnostic_quiz_completion', eventData)
  }

  // Track treatment page engagement
  trackTreatmentEngagement(data: {
    treatment_type: string
    interaction_type: string
    time_on_page?: number
    scroll_depth?: number
    city: string
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'treatment_engagement',
      event_category: 'engagement',
      event_label: `${data.treatment_type} - ${data.interaction_type}`,
      value: 15,
      ...data
    })

    ReactGA.event('treatment_engagement', eventData)
  }

  // Track provider profile views
  trackProviderProfile(data: {
    provider_id: string
    provider_specialty: string
    location_id: string
    interaction_type: string
    city: string
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'provider_profile_view',
      event_category: 'engagement',
      event_label: `${data.provider_specialty} - ${data.interaction_type}`,
      value: 10,
      ...data
    })

    ReactGA.event('provider_profile_view', eventData)
  }

  // Track city selector usage
  trackCitySelector(data: {
    selected_city: string
    previous_city?: string
    selection_method: string
  }): void {
    if (!this.initialized) return

    const eventData = sanitizeEventData({
      event: 'city_selector_use',
      event_category: 'navigation',
      event_label: `${data.previous_city || 'none'} -> ${data.selected_city}`,
      ...data
    })

    ReactGA.event('city_selector_use', eventData)
  }

  // Track errors for debugging
  trackError(error: string, fatal: boolean = false): void {
    if (!this.initialized) return

    ReactGA.event('exception', {
      description: error,
      fatal: fatal
    })
  }

  // Track performance metrics
  trackTiming(name: string, value: number, category: string = 'performance'): void {
    if (!this.initialized) return

    ReactGA.event('timing_complete', {
      name: name,
      value: value,
      event_category: category
    })
  }

  // Enhanced ecommerce for healthcare services
  trackServiceView(service: {
    id: string
    name: string
    category: string
    price: number
    location_id?: string
    provider_id?: string
  }): void {
    if (!this.initialized) return

    ReactGA.gtag('event', 'view_item', {
      currency: 'USD',
      value: service.price,
      items: [{
        item_id: service.id,
        item_name: service.name,
        item_category: service.category,
        price: service.price,
        quantity: 1,
        location_id: service.location_id,
        provider_id: service.provider_id
      }]
    })
  }

  // Track consultation begins (similar to begin_checkout)
  trackConsultationBegin(items: Array<{
    id: string
    name: string
    category: string
    price: number
    location_id?: string
    provider_id?: string
  }>): void {
    if (!this.initialized) return

    const totalValue = items.reduce((sum, item) => sum + item.price, 0)

    ReactGA.gtag('event', 'begin_checkout', {
      currency: 'USD',
      value: totalValue,
      items: items.map(item => ({
        item_id: item.id,
        item_name: item.name,
        item_category: item.category,
        price: item.price,
        quantity: 1,
        location_id: item.location_id,
        provider_id: item.provider_id
      }))
    })
  }

  // Set user properties (HIPAA compliant only)
  setUserProperties(properties: Record<string, any>): void {
    if (!this.initialized) return

    const allowedProperties = sanitizeEventData(properties)
    ReactGA.set(allowedProperties)
  }
}

export const ga4Provider = new GA4Provider()
export default ga4Provider