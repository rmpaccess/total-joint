/**
 * Tracking Phone Component
 * Dynamic phone number component with CallRail integration
 */

'use client'

import React from 'react'
import { Phone } from 'lucide-react'
import { useAnalyticsContext } from './AnalyticsProvider'
import { useAnalytics } from '@/hooks/useAnalytics'
import { cn } from '@/lib/utils'

interface TrackingPhoneProps {
  callType?: 'appointment' | 'information' | 'urgent'
  locationId?: string
  className?: string
  showIcon?: boolean
  variant?: 'link' | 'button' | 'text'
  size?: 'sm' | 'md' | 'lg'
  children?: React.ReactNode
}

export const TrackingPhone: React.FC<TrackingPhoneProps> = ({
  callType = 'appointment',
  locationId,
  className,
  showIcon = false,
  variant = 'link',
  size = 'md',
  children
}) => {
  const { trackingNumber, isLoading } = useAnalyticsContext()
  const { trackPhoneCall } = useAnalytics()

  const handleClick = () => {
    trackPhoneCall({
      callType,
      trackingNumber,
      locationId
    })
  }

  const formatPhoneNumber = (phone: string) => {
    const digits = phone.replace(/\D/g, '')
    if (digits.length === 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
    }
    return phone
  }

  const phoneNumber = formatPhoneNumber(trackingNumber)
  const telHref = `tel:${trackingNumber.replace(/\D/g, '')}`

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  }

  const variantClasses = {
    link: 'text-blue-600 hover:text-blue-800 underline',
    button: 'bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors',
    text: 'text-current'
  }

  if (isLoading) {
    return (
      <div className={cn('animate-pulse bg-gray-200 h-6 w-32 rounded', className)}>
        <span className="sr-only">Loading phone number...</span>
      </div>
    )
  }

  const baseClasses = cn(
    'inline-flex items-center gap-2 font-semibold transition-colors',
    sizeClasses[size],
    variantClasses[variant],
    className
  )

  return (
    <a
      href={telHref}
      onClick={handleClick}
      className={baseClasses}
      aria-label={`Call ${phoneNumber} for ${callType}`}
    >
      {showIcon && <Phone className="w-4 h-4" />}
      <span>{children || phoneNumber}</span>
    </a>
  )
}

// SMS tracking component
interface TrackingSMSProps {
  message?: string
  locationId?: string
  className?: string
  children?: React.ReactNode
}

export const TrackingSMS: React.FC<TrackingSMSProps> = ({
  message = 'I would like to schedule an appointment',
  locationId,
  className,
  children
}) => {
  const { trackingNumber } = useAnalyticsContext()
  const { trackPhoneCall } = useAnalytics()

  const handleClick = () => {
    trackPhoneCall({
      callType: 'appointment',
      trackingNumber,
      locationId
    })
  }

  const smsHref = `sms:${trackingNumber.replace(/\D/g, '')}?body=${encodeURIComponent(message)}`

  return (
    <a
      href={smsHref}
      onClick={handleClick}
      className={cn(
        'inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors',
        className
      )}
      aria-label={`Send SMS to ${trackingNumber}`}
    >
      {children || 'Text Us'}
    </a>
  )
}

// Emergency phone component (doesn't use tracking numbers)
interface EmergencyPhoneProps {
  className?: string
  children?: React.ReactNode
}

export const EmergencyPhone: React.FC<EmergencyPhoneProps> = ({
  className,
  children
}) => {
  const { trackPhoneCall } = useAnalytics()

  const handleClick = () => {
    trackPhoneCall({
      callType: 'urgent',
      trackingNumber: '(214) 555-0100' // Direct line for emergencies
    })
  }

  return (
    <a
      href="tel:2145550100"
      onClick={handleClick}
      className={cn(
        'inline-flex items-center gap-2 text-red-600 hover:text-red-800 font-semibold transition-colors',
        className
      )}
      aria-label="Call emergency line"
    >
      <Phone className="w-4 h-4" />
      <span>{children || '(214) 555-0100'}</span>
    </a>
  )
}