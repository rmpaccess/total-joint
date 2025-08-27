/**
 * Analytics Hook
 * React hook for easy analytics integration
 */

import { useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { analytics } from '@/lib/analytics'

export interface UseAnalyticsProps {
  city?: string
  locale?: string
  userId?: string
}

export const useAnalytics = (props?: UseAnalyticsProps) => {
  const router = useRouter()

  // Set analytics context
  useEffect(() => {
    if (props) {
      analytics.setContext(props)
    }
  }, [props])

  // Track page views on route changes
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      analytics.trackPageView({
        path: url,
        title: document.title,
        pageType: getPageTypeFromPath(url)
      })
    }

    // Track initial page view
    handleRouteChange(window.location.pathname)

    // Note: Next.js App Router doesn't have router events
    // We'll handle this differently in the layout component
  }, [])

  // Analytics tracking methods
  const trackAppointmentBooking = useCallback((data: {
    appointmentId?: string
    condition: string
    locationId?: string
    providerId?: string
    appointmentType: 'initial' | 'follow_up' | 'urgent_care'
    bookingMethod: 'online' | 'phone' | 'walk_in'
    value?: number
  }) => {
    analytics.trackAppointmentBooking(data)
  }, [])

  const trackFormSubmission = useCallback((data: {
    formType: 'contact' | 'appointment' | 'quiz' | 'consultation'
    formId?: string
    locationId?: string
    condition?: string
    stepCompleted?: number
    totalSteps?: number
  }) => {
    analytics.trackFormSubmission(data)
  }, [])

  const trackPhoneCall = useCallback((data: {
    callType: 'appointment' | 'information' | 'urgent'
    trackingNumber?: string
    locationId?: string
    duration?: number
  }) => {
    analytics.trackPhoneCall(data)
  }, [])

  const trackQuizCompletion = useCallback((data: {
    quizType: string
    score?: number
    conditionSuggested?: string
    locationSuggested?: string
    completionTime?: number
  }) => {
    analytics.trackQuizCompletion(data)
  }, [])

  const trackTreatmentEngagement = useCallback((data: {
    treatmentType: string
    interactionType: 'view_details' | 'view_providers' | 'view_locations' | 'book_appointment'
    timeOnPage?: number
    scrollDepth?: number
  }) => {
    analytics.trackTreatmentEngagement(data)
  }, [])

  const trackProviderProfile = useCallback((data: {
    providerId: string
    providerSpecialty: string
    locationId: string
    interactionType: 'view_profile' | 'view_availability' | 'book_appointment'
  }) => {
    analytics.trackProviderProfile(data)
  }, [])

  const trackCitySelector = useCallback((data: {
    selectedCity: string
    previousCity?: string
    selectionMethod: 'dropdown' | 'map' | 'auto_detect'
  }) => {
    analytics.trackCitySelector(data)
  }, [])

  const trackError = useCallback((error: string, fatal: boolean = false, context?: string) => {
    analytics.trackError(error, fatal, context)
  }, [])

  // Utility methods
  const getTrackingNumber = useCallback(() => {
    return analytics.getTrackingNumber()
  }, [])

  const getTrafficSource = useCallback(() => {
    return analytics.getTrafficSource()
  }, [])

  return {
    trackAppointmentBooking,
    trackFormSubmission,
    trackPhoneCall,
    trackQuizCompletion,
    trackTreatmentEngagement,
    trackProviderProfile,
    trackCitySelector,
    trackError,
    getTrackingNumber,
    getTrafficSource
  }
}

// Helper function to determine page type from URL path
function getPageTypeFromPath(path: string): string {
  if (path === '/' || path.includes('/es')) return 'home'
  if (path.includes('/conditions/')) return 'condition'
  if (path.includes('/treatments/')) return 'treatment'
  if (path.includes('/providers/')) return 'provider'
  if (path.includes('/locations/')) return 'location'
  if (path.includes('/about')) return 'about'
  if (path.includes('/contact')) return 'contact'
  return 'other'
}

// Hook for tracking form interactions
export const useFormAnalytics = (formType: string, formId?: string) => {
  const { trackFormSubmission } = useAnalytics()

  const trackFormStart = useCallback(() => {
    // Track when user starts filling out form
    analytics.trackFormSubmission({
      formType: formType as any,
      formId,
      stepCompleted: 0,
      totalSteps: 1
    })
  }, [formType, formId, trackFormSubmission])

  const trackFormStep = useCallback((step: number, totalSteps: number) => {
    trackFormSubmission({
      formType: formType as any,
      formId,
      stepCompleted: step,
      totalSteps
    })
  }, [formType, formId, trackFormSubmission])

  const trackFormComplete = useCallback((data?: {
    condition?: string
    locationId?: string
  }) => {
    trackFormSubmission({
      formType: formType as any,
      formId,
      ...data
    })
  }, [formType, formId, trackFormSubmission])

  return {
    trackFormStart,
    trackFormStep,
    trackFormComplete
  }
}

// Hook for tracking scroll depth and time on page
export const usePageEngagement = (pageType: string, additionalData?: Record<string, any>) => {
  useEffect(() => {
    let startTime = Date.now()
    let maxScroll = 0

    const trackScroll = () => {
      const scrollPercent = Math.round(
        ((window.scrollY + window.innerHeight) / document.body.offsetHeight) * 100
      )
      maxScroll = Math.max(maxScroll, scrollPercent)
    }

    const trackExit = () => {
      const timeOnPage = Date.now() - startTime
      
      if (timeOnPage > 5000) { // Only track if user spent more than 5 seconds
        analytics.trackTiming('time_on_page', timeOnPage, pageType)
        
        if (maxScroll > 25) { // Only track if user scrolled significantly
          analytics.trackTiming('scroll_depth', maxScroll, pageType)
        }
      }
    }

    // Set up scroll tracking
    window.addEventListener('scroll', trackScroll, { passive: true })
    
    // Track when user leaves page
    window.addEventListener('beforeunload', trackExit)

    return () => {
      trackExit()
      window.removeEventListener('scroll', trackScroll)
      window.removeEventListener('beforeunload', trackExit)
    }
  }, [pageType, additionalData])
}

// Hook for tracking button clicks
export const useButtonTracking = () => {
  const trackButtonClick = useCallback((buttonType: string, context?: Record<string, any>) => {
    analytics.trackTreatmentEngagement({
      treatmentType: context?.treatmentType || 'general',
      interactionType: buttonType as any,
      ...context
    })
  }, [])

  return { trackButtonClick }
}