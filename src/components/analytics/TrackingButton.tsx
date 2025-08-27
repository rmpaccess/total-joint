/**
 * Tracking Button Component
 * Button component with built-in analytics tracking
 */

'use client'

import React from 'react'
import { useAnalytics } from '@/hooks/useAnalytics'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import type { HealthcareButtonProps } from '@/components/ui/healthcare-button'

interface TrackingButtonProps extends Omit<HealthcareButtonProps, 'onClick'> {
  trackingEvent: {
    eventType: 'appointment_booking' | 'form_submission' | 'treatment_engagement' | 'provider_profile'
    eventData?: Record<string, any>
  }
  onClick?: () => void
}

export const TrackingButton: React.FC<TrackingButtonProps> = ({
  trackingEvent,
  onClick,
  children,
  ...buttonProps
}) => {
  const {
    trackAppointmentBooking,
    trackFormSubmission,
    trackTreatmentEngagement,
    trackProviderProfile
  } = useAnalytics()

  const handleClick = () => {
    // Track the analytics event first
    switch (trackingEvent.eventType) {
      case 'appointment_booking':
        trackAppointmentBooking({
          condition: 'general',
          appointmentType: 'initial',
          bookingMethod: 'online',
          ...trackingEvent.eventData
        })
        break

      case 'form_submission':
        trackFormSubmission({
          formType: 'contact',
          ...trackingEvent.eventData
        })
        break

      case 'treatment_engagement':
        trackTreatmentEngagement({
          treatmentType: 'general',
          interactionType: 'view_details',
          ...trackingEvent.eventData
        })
        break

      case 'provider_profile':
        trackProviderProfile({
          providerId: 'unknown',
          providerSpecialty: 'orthopedic',
          locationId: 'unknown',
          interactionType: 'view_profile',
          ...trackingEvent.eventData
        })
        break
    }

    // Then call the original onClick handler
    onClick?.()
  }

  return (
    <HealthcareButton {...buttonProps} onClick={handleClick}>
      {children}
    </HealthcareButton>
  )
}

// Specialized tracking buttons for common actions
interface BookAppointmentButtonProps extends Omit<HealthcareButtonProps, 'onClick'> {
  condition?: string
  locationId?: string
  providerId?: string
  appointmentType?: 'initial' | 'follow_up' | 'urgent_care'
  onClick?: () => void
}

export const BookAppointmentButton: React.FC<BookAppointmentButtonProps> = ({
  condition = 'general',
  locationId,
  providerId,
  appointmentType = 'initial',
  onClick,
  children,
  ...buttonProps
}) => {
  return (
    <TrackingButton
      trackingEvent={{
        eventType: 'appointment_booking',
        eventData: {
          condition,
          locationId,
          providerId,
          appointmentType,
          bookingMethod: 'online'
        }
      }}
      onClick={onClick}
      priority="high"
      {...buttonProps}
    >
      {children || 'Book Appointment'}
    </TrackingButton>
  )
}

interface ViewTreatmentButtonProps extends Omit<HealthcareButtonProps, 'onClick'> {
  treatmentType: string
  interactionType?: 'view_details' | 'view_providers' | 'view_locations' | 'book_appointment'
  onClick?: () => void
}

export const ViewTreatmentButton: React.FC<ViewTreatmentButtonProps> = ({
  treatmentType,
  interactionType = 'view_details',
  onClick,
  children,
  ...buttonProps
}) => {
  return (
    <TrackingButton
      trackingEvent={{
        eventType: 'treatment_engagement',
        eventData: {
          treatmentType,
          interactionType
        }
      }}
      onClick={onClick}
      {...buttonProps}
    >
      {children || 'Learn More'}
    </TrackingButton>
  )
}

interface ViewProviderButtonProps extends Omit<HealthcareButtonProps, 'onClick'> {
  providerId: string
  providerSpecialty: string
  locationId: string
  interactionType?: 'view_profile' | 'view_availability' | 'book_appointment'
  onClick?: () => void
}

export const ViewProviderButton: React.FC<ViewProviderButtonProps> = ({
  providerId,
  providerSpecialty,
  locationId,
  interactionType = 'view_profile',
  onClick,
  children,
  ...buttonProps
}) => {
  return (
    <TrackingButton
      trackingEvent={{
        eventType: 'provider_profile',
        eventData: {
          providerId,
          providerSpecialty,
          locationId,
          interactionType
        }
      }}
      onClick={onClick}
      {...buttonProps}
    >
      {children || 'View Profile'}
    </TrackingButton>
  )
}

// Quiz completion button
interface QuizButtonProps extends Omit<HealthcareButtonProps, 'onClick'> {
  quizType: string
  score?: number
  conditionSuggested?: string
  locationSuggested?: string
  onClick?: () => void
}

export const QuizButton: React.FC<QuizButtonProps> = ({
  quizType,
  score,
  conditionSuggested,
  locationSuggested,
  onClick,
  children,
  ...buttonProps
}) => {
  const { trackQuizCompletion } = useAnalytics()

  const handleClick = () => {
    trackQuizCompletion({
      quizType,
      score,
      conditionSuggested,
      locationSuggested
    })
    onClick?.()
  }

  return (
    <HealthcareButton {...buttonProps} onClick={handleClick}>
      {children || 'Complete Quiz'}
    </HealthcareButton>
  )
}