/**
 * Google Tag Manager Provider
 * Centralized tag management for healthcare analytics
 */

import TagManager from 'react-gtm-module'
import { analyticsConfig, sanitizeEventData } from '../config'
import { AnalyticsEvent } from '../events'

class GTMProvider {
  private config = analyticsConfig.gtm
  private initialized = false

  constructor() {
    this.initialize()
  }

  private initialize(): void {
    if (!this.config.enabled || !this.config.containerId || this.initialized) {
      return
    }

    try {
      TagManager.initialize({
        gtmId: this.config.containerId,
        dataLayer: {
          // Initial data layer with HIPAA-compliant defaults
          hipaa_compliant: true,
          healthcare_site: true,
          site_type: 'orthopedic_practice',
          privacy_mode: true
        }
      })

      this.initialized = true
      console.log('GTM initialized with container:', this.config.containerId)
    } catch (error) {
      console.error('GTM initialization failed:', error)
    }
  }

  // Push data to data layer with HIPAA compliance
  pushDataLayer(data: Record<string, any>): void {
    if (!this.initialized || typeof window === 'undefined') return

    const sanitizedData = sanitizeEventData(data)
    
    TagManager.dataLayer({
      dataLayer: {
        ...sanitizedData,
        timestamp: Date.now()
      }
    })
  }

  // Track events through GTM
  trackEvent(event: AnalyticsEvent): void {
    if (!this.initialized) return

    const sanitizedEvent = sanitizeEventData(event)
    
    this.pushDataLayer({
      event: sanitizedEvent.event,
      event_category: sanitizedEvent.event_category,
      event_action: sanitizedEvent.event_label,
      event_label: sanitizedEvent.event_label,
      value: sanitizedEvent.value,
      ...sanitizedEvent
    })
  }

  // Healthcare-specific tracking methods
  trackAppointmentBooking(data: {
    appointmentId?: string
    condition: string
    locationId?: string
    providerId?: string
    appointmentType: string
    bookingMethod: string
    city: string
    value: number
  }): void {
    this.pushDataLayer({
      event: 'appointment_booking',
      appointment_id: data.appointmentId,
      condition: data.condition,
      location_id: data.locationId,
      provider_id: data.providerId,
      appointment_type: data.appointmentType,
      booking_method: data.bookingMethod,
      city: data.city,
      conversion_value: data.value,
      conversion_type: 'appointment'
    })
  }

  trackFormSubmission(data: {
    formType: string
    formId?: string
    locationId?: string
    condition?: string
    stepCompleted?: number
    totalSteps?: number
    city: string
  }): void {
    this.pushDataLayer({
      event: 'form_submission',
      form_type: data.formType,
      form_id: data.formId,
      location_id: data.locationId,
      condition: data.condition,
      step_completed: data.stepCompleted,
      total_steps: data.totalSteps,
      city: data.city,
      conversion_value: 50,
      conversion_type: 'lead'
    })
  }

  trackPhoneCall(data: {
    callType: string
    trackingNumber: string
    locationId?: string
    trafficSource?: string
    city: string
    duration?: number
  }): void {
    this.pushDataLayer({
      event: 'phone_call',
      call_type: data.callType,
      tracking_number: data.trackingNumber,
      location_id: data.locationId,
      traffic_source: data.trafficSource,
      city: data.city,
      call_duration: data.duration,
      conversion_value: 75,
      conversion_type: 'call'
    })
  }

  trackQuizCompletion(data: {
    quizType: string
    score?: number
    conditionSuggested?: string
    locationSuggested?: string
    city: string
    completionTime?: number
  }): void {
    this.pushDataLayer({
      event: 'diagnostic_quiz_completion',
      quiz_type: data.quizType,
      quiz_score: data.score,
      condition_suggested: data.conditionSuggested,
      location_suggested: data.locationSuggested,
      city: data.city,
      completion_time: data.completionTime,
      engagement_value: 25
    })
  }

  trackTreatmentEngagement(data: {
    treatmentType: string
    interactionType: string
    timeOnPage?: number
    scrollDepth?: number
    city: string
  }): void {
    this.pushDataLayer({
      event: 'treatment_engagement',
      treatment_type: data.treatmentType,
      interaction_type: data.interactionType,
      time_on_page: data.timeOnPage,
      scroll_depth: data.scrollDepth,
      city: data.city,
      engagement_value: 15
    })
  }

  trackProviderProfile(data: {
    providerId: string
    providerSpecialty: string
    locationId: string
    interactionType: string
    city: string
  }): void {
    this.pushDataLayer({
      event: 'provider_profile_view',
      provider_id: data.providerId,
      provider_specialty: data.providerSpecialty,
      location_id: data.locationId,
      interaction_type: data.interactionType,
      city: data.city,
      engagement_value: 10
    })
  }

  trackCitySelector(data: {
    selectedCity: string
    previousCity?: string
    selectionMethod: string
  }): void {
    this.pushDataLayer({
      event: 'city_selector_use',
      selected_city: data.selectedCity,
      previous_city: data.previousCity,
      selection_method: data.selectionMethod
    })
  }

  // Enhanced ecommerce events for healthcare
  trackPurchase(data: {
    transactionId: string
    value: number
    items: Array<{
      itemId: string
      itemName: string
      itemCategory: string
      price: number
      quantity: number
      locationId?: string
      providerId?: string
    }>
    coupon?: string
  }): void {
    this.pushDataLayer({
      event: 'purchase',
      transaction_id: data.transactionId,
      value: data.value,
      currency: 'USD',
      items: data.items.map(item => ({
        item_id: item.itemId,
        item_name: item.itemName,
        item_category: item.itemCategory,
        price: item.price,
        quantity: item.quantity,
        location_id: item.locationId,
        provider_id: item.providerId
      })),
      coupon: data.coupon
    })
  }

  trackBeginCheckout(items: Array<{
    itemId: string
    itemName: string
    itemCategory: string
    price: number
    quantity: number
  }>): void {
    const totalValue = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    
    this.pushDataLayer({
      event: 'begin_checkout',
      currency: 'USD',
      value: totalValue,
      items: items
    })
  }

  // Page view tracking with healthcare context
  trackPageView(data: {
    pageTitle: string
    pageLocation: string
    pageType: string
    condition?: string
    treatment?: string
    providerId?: string
    locationId?: string
    city?: string
    locale: string
  }): void {
    this.pushDataLayer({
      event: 'page_view',
      page_title: data.pageTitle,
      page_location: data.pageLocation,
      page_type: data.pageType,
      condition: data.condition,
      treatment: data.treatment,
      provider_id: data.providerId,
      location_id: data.locationId,
      city: data.city,
      locale: data.locale
    })
  }

  // User engagement tracking
  trackUserEngagement(data: {
    engagementType: string
    engagementTime: number
    scrollDepth?: number
    interactionCount?: number
  }): void {
    this.pushDataLayer({
      event: 'user_engagement',
      engagement_type: data.engagementType,
      engagement_time_msec: data.engagementTime,
      scroll_depth: data.scrollDepth,
      interaction_count: data.interactionCount
    })
  }

  // Error tracking
  trackError(error: string, fatal: boolean = false, context?: string): void {
    this.pushDataLayer({
      event: 'exception',
      description: error,
      fatal: fatal,
      context: context
    })
  }

  // Performance tracking
  trackTiming(name: string, value: number, category: string = 'performance'): void {
    this.pushDataLayer({
      event: 'timing_complete',
      name: name,
      value: value,
      event_category: category
    })
  }

  // Session tracking with healthcare context
  trackSessionStart(data: {
    trafficSource: string
    utmSource?: string
    utmMedium?: string
    utmCampaign?: string
    utmTerm?: string
    utmContent?: string
    referrer?: string
    city?: string
  }): void {
    this.pushDataLayer({
      event: 'session_start',
      traffic_source: data.trafficSource,
      utm_source: data.utmSource,
      utm_medium: data.utmMedium,
      utm_campaign: data.utmCampaign,
      utm_term: data.utmTerm,
      utm_content: data.utmContent,
      referrer: data.referrer,
      city: data.city,
      session_id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    })
  }

  // Custom dimensions for healthcare
  setCustomDimensions(dimensions: {
    patientType?: 'new' | 'returning'
    appointmentHistory?: 'none' | 'previous' | 'multiple'
    engagementLevel?: 'low' | 'medium' | 'high'
    locationPreference?: string
    conditionInterest?: string[]
  }): void {
    this.pushDataLayer({
      event: 'set_custom_dimensions',
      patient_type: dimensions.patientType,
      appointment_history: dimensions.appointmentHistory,
      engagement_level: dimensions.engagementLevel,
      location_preference: dimensions.locationPreference,
      condition_interest: dimensions.conditionInterest?.join(',')
    })
  }
}

export const gtmProvider = new GTMProvider()
export default gtmProvider