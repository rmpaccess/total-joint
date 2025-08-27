/**
 * Main Analytics Manager
 * Centralized analytics tracking for DFW Joint Brand
 */

import ga4Provider from './providers/ga4'
import gtmProvider from './providers/gtm'
import callRailProvider from './providers/callrail'
import { analyticsConfig } from './config'
import { AnalyticsEvent, getEventValue, getEventPriority } from './events'

class AnalyticsManager {
  private providers = {
    ga4: ga4Provider,
    gtm: gtmProvider,
    callrail: callRailProvider
  }

  private initialized = false
  private currentCity = 'Dallas'
  private currentLocale = 'en'

  constructor() {
    if (typeof window !== 'undefined') {
      this.initialize()
    }
  }

  private initialize(): void {
    if (this.initialized) return

    // Set up CallRail dynamic number insertion
    if (this.providers.callrail) {
      this.providers.callrail.setupDynamicInsertion()
      this.providers.callrail.setupCallTracking()
    }

    // Track initial session
    this.trackSessionStart()

    this.initialized = true
    console.log('Analytics Manager initialized with providers:', 
      Object.keys(this.providers).filter(key => 
        this.providers[key as keyof typeof this.providers]
      )
    )
  }

  // Set context for analytics
  setContext(context: {
    city?: string
    locale?: string
    userId?: string
  }): void {
    if (context.city) this.currentCity = context.city
    if (context.locale) this.currentLocale = context.locale

    // Update providers with context
    if (this.providers.ga4) {
      this.providers.ga4.setUserProperties({
        city: this.currentCity,
        locale: this.currentLocale
      })
    }
  }

  // Track page views across all providers
  trackPageView(data: {
    path: string
    title?: string
    pageType: string
    condition?: string
    treatment?: string
    providerId?: string
    locationId?: string
  }): void {
    const pageData = {
      ...data,
      city: this.currentCity,
      locale: this.currentLocale
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackPageView(data.path, data.title, pageData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackPageView({
        pageTitle: data.title || '',
        pageLocation: data.path,
        pageType: data.pageType,
        condition: data.condition,
        treatment: data.treatment,
        providerId: data.providerId,
        locationId: data.locationId,
        city: this.currentCity,
        locale: this.currentLocale
      })
    }
  }

  // Track appointment bookings (primary conversion)
  trackAppointmentBooking(data: {
    appointmentId?: string
    condition: string
    locationId?: string
    providerId?: string
    appointmentType: 'initial' | 'follow_up' | 'urgent_care'
    bookingMethod: 'online' | 'phone' | 'walk_in'
    value?: number
  }): void {
    const bookingData = {
      ...data,
      city: this.currentCity,
      value: data.value || getEventValue('appointment_booking')
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackAppointmentBooking(bookingData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackAppointmentBooking(bookingData)
    }

    console.log('Appointment booking tracked:', bookingData)
  }

  // Track form submissions
  trackFormSubmission(data: {
    formType: 'contact' | 'appointment' | 'quiz' | 'consultation'
    formId?: string
    locationId?: string
    condition?: string
    stepCompleted?: number
    totalSteps?: number
  }): void {
    const formData = {
      ...data,
      city: this.currentCity
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackFormSubmission(formData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackFormSubmission(formData)
    }

    console.log('Form submission tracked:', formData)
  }

  // Track phone calls
  trackPhoneCall(data: {
    callType: 'appointment' | 'information' | 'urgent'
    trackingNumber?: string
    locationId?: string
    duration?: number
  }): void {
    const callData = {
      ...data,
      trackingNumber: data.trackingNumber || this.providers.callrail.getTrackingNumber(),
      trafficSource: this.providers.callrail.getTrafficSource(),
      city: this.currentCity
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackPhoneCall(callData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackPhoneCall(callData)
    }

    if (this.providers.callrail) {
      this.providers.callrail.trackCall({
        number: callData.trackingNumber,
        callType: data.callType,
        locationId: data.locationId,
        duration: data.duration
      })
    }

    console.log('Phone call tracked:', callData)
  }

  // Track diagnostic quiz completion
  trackQuizCompletion(data: {
    quizType: string
    score?: number
    conditionSuggested?: string
    locationSuggested?: string
    completionTime?: number
  }): void {
    const quizData = {
      ...data,
      city: this.currentCity
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackQuizCompletion(quizData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackQuizCompletion(quizData)
    }

    console.log('Quiz completion tracked:', quizData)
  }

  // Track treatment page engagement
  trackTreatmentEngagement(data: {
    treatmentType: string
    interactionType: 'view_details' | 'view_providers' | 'view_locations' | 'book_appointment'
    timeOnPage?: number
    scrollDepth?: number
  }): void {
    const engagementData = {
      ...data,
      city: this.currentCity
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackTreatmentEngagement(engagementData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackTreatmentEngagement(engagementData)
    }

    console.log('Treatment engagement tracked:', engagementData)
  }

  // Track provider profile views
  trackProviderProfile(data: {
    providerId: string
    providerSpecialty: string
    locationId: string
    interactionType: 'view_profile' | 'view_availability' | 'book_appointment'
  }): void {
    const profileData = {
      ...data,
      city: this.currentCity
    }

    if (this.providers.ga4) {
      this.providers.ga4.trackProviderProfile(profileData)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackProviderProfile(profileData)
    }

    console.log('Provider profile tracked:', profileData)
  }

  // Track city selector usage
  trackCitySelector(data: {
    selectedCity: string
    previousCity?: string
    selectionMethod: 'dropdown' | 'map' | 'auto_detect'
  }): void {
    if (this.providers.ga4) {
      this.providers.ga4.trackCitySelector(data)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackCitySelector(data)
    }

    // Update current city context
    this.setContext({ city: data.selectedCity })

    console.log('City selector tracked:', data)
  }

  // Track errors
  trackError(error: string, fatal: boolean = false, context?: string): void {
    if (this.providers.ga4) {
      this.providers.ga4.trackError(error, fatal)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackError(error, fatal, context)
    }

    console.error('Analytics error tracked:', { error, fatal, context })
  }

  // Track performance metrics
  trackTiming(name: string, value: number, category: string = 'performance'): void {
    if (this.providers.ga4) {
      this.providers.ga4.trackTiming(name, value, category)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackTiming(name, value, category)
    }
  }

  // Track session start with traffic source detection
  trackSessionStart(): void {
    const urlParams = new URLSearchParams(window.location.search)
    const referrer = document.referrer

    const sessionData = {
      trafficSource: this.providers.callrail.getTrafficSource(),
      utmSource: urlParams.get('utm_source') || undefined,
      utmMedium: urlParams.get('utm_medium') || undefined,
      utmCampaign: urlParams.get('utm_campaign') || undefined,
      utmTerm: urlParams.get('utm_term') || undefined,
      utmContent: urlParams.get('utm_content') || undefined,
      referrer: referrer || undefined,
      city: this.currentCity
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackSessionStart(sessionData)
    }

    console.log('Session tracked:', sessionData)
  }

  // Enhanced ecommerce tracking
  trackServiceView(service: {
    id: string
    name: string
    category: string
    price: number
    locationId?: string
    providerId?: string
  }): void {
    if (this.providers.ga4) {
      this.providers.ga4.trackServiceView(service)
    }
  }

  trackConsultationBegin(items: Array<{
    id: string
    name: string
    category: string
    price: number
    locationId?: string
    providerId?: string
  }>): void {
    if (this.providers.ga4) {
      this.providers.ga4.trackConsultationBegin(items)
    }

    if (this.providers.gtm) {
      this.providers.gtm.trackBeginCheckout(items)
    }
  }

  // Get current tracking number for display
  getTrackingNumber(): string {
    return this.providers.callrail.getTrackingNumber()
  }

  // Get current traffic source
  getTrafficSource(): string {
    return this.providers.callrail.getTrafficSource()
  }

  // Get analytics data for dashboard
  async getAnalyticsData(): Promise<{
    callAnalytics: any
    trafficSource: string
    currentCity: string
  }> {
    const callAnalytics = await this.providers.callrail.getCallAnalytics()

    return {
      callAnalytics,
      trafficSource: this.getTrafficSource(),
      currentCity: this.currentCity
    }
  }

  // Cleanup
  destroy(): void {
    if (this.providers.callrail) {
      this.providers.callrail.destroy()
    }
    this.initialized = false
  }
}

// Create singleton instance
export const analytics = new AnalyticsManager()
export default analytics

// Export types and utilities
export * from './events'
export * from './config'