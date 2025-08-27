/**
 * Analytics Provider Component
 * Provides analytics context and handles global tracking setup
 */

'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { analytics } from '@/lib/analytics'

interface AnalyticsContextType {
  trackingNumber: string
  trafficSource: string
  city: string
  locale: string
  isLoading: boolean
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined)

interface AnalyticsProviderProps {
  children: React.ReactNode
  city?: string
  locale?: string
  userId?: string
}

export const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({
  children,
  city = 'Dallas',
  locale = 'en',
  userId
}) => {
  const [contextData, setContextData] = useState<AnalyticsContextType>({
    trackingNumber: '(214) 555-0100',
    trafficSource: 'direct',
    city,
    locale,
    isLoading: true
  })

  useEffect(() => {
    // Set analytics context
    analytics.setContext({ city, locale, userId })

    // Get initial tracking data
    const updateTrackingData = async () => {
      try {
        const trackingNumber = analytics.getTrackingNumber()
        const trafficSource = analytics.getTrafficSource()
        const analyticsData = await analytics.getAnalyticsData()

        setContextData({
          trackingNumber,
          trafficSource,
          city: analyticsData.currentCity,
          locale,
          isLoading: false
        })
      } catch (error) {
        console.error('Error loading analytics data:', error)
        setContextData(prev => ({ ...prev, isLoading: false }))
      }
    }

    updateTrackingData()
  }, [city, locale, userId])

  // Track page visibility changes for engagement
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // User switched away from tab
        analytics.trackTiming('session_engagement', Date.now(), 'engagement')
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  // Global error boundary for analytics
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      analytics.trackError(event.error?.message || event.message, false, 'global_error')
    }

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      analytics.trackError(event.reason?.message || 'Unhandled promise rejection', false, 'promise_rejection')
    }

    window.addEventListener('error', handleError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)

    return () => {
      window.removeEventListener('error', handleError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
    }
  }, [])

  return (
    <AnalyticsContext.Provider value={contextData}>
      {children}
    </AnalyticsContext.Provider>
  )
}

export const useAnalyticsContext = () => {
  const context = useContext(AnalyticsContext)
  if (context === undefined) {
    throw new Error('useAnalyticsContext must be used within an AnalyticsProvider')
  }
  return context
}