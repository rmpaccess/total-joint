'use client'

import * as React from 'react'
import { useState, useEffect, useCallback } from 'react'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Calendar, Phone, MessageSquare, Clock, X, ChevronUp, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StickyCTAProps {
  locale?: string
  className?: string
  showPhone?: boolean
  showText?: boolean
  showUrgentCare?: boolean
  showSchedule?: boolean
  position?: 'bottom' | 'side'
  autoHide?: boolean
}

export default function StickyCTA({
  locale = 'en',
  className,
  showPhone = true,
  showText = true,
  showUrgentCare = true,
  showSchedule = true,
  position = 'bottom',
  autoHide = true
}: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [isExpanded, setIsExpanded] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      
      if (autoHide) {
        // Hide when near bottom of page
        const windowHeight = window.innerHeight
        const documentHeight = document.documentElement.scrollHeight
        const isNearBottom = scrollY + windowHeight > documentHeight - 200
        setIsVisible(!isNearBottom)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [autoHide, scrollY])

  const handleSchedule = useCallback(() => {
    // Scroll to appointment booking section or open booking modal
    const bookingSection = document.querySelector('#appointment-booking')
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      // Fallback: navigate to booking page
      window.location.href = `/${locale}/booking`
    }
  }, [locale])

  const handlePhone = useCallback(() => {
    window.location.href = 'tel:+14695551234'
  }, [])

  const handleText = useCallback(() => {
    window.location.href = 'sms:+14695551234'
  }, [])

  const handleUrgentCare = useCallback(() => {
    window.location.href = `/${locale}/urgent-care`
  }, [locale])

  if (!isVisible) return null

  if (position === 'side') {
    return (
      <div className={cn(
        'fixed right-4 top-1/2 transform -translate-y-1/2 z-50',
        'hidden lg:flex flex-col gap-3',
        className
      )}>
        {showSchedule && (
          <div className="group">
            <HealthcareButton
              onClick={handleSchedule}
              size="lg"
              priority="high"
              icon={<Calendar className="w-5 h-5" />}
              className="rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <span className="sr-only">
                {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
              </span>
            </HealthcareButton>
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
            </div>
          </div>
        )}

        {showPhone && (
          <div className="group">
            <HealthcareButton
              onClick={handlePhone}
              variant="secondary"
              size="lg"
              icon={<Phone className="w-5 h-5" />}
              className="rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <span className="sr-only">
                {locale === 'es' ? 'Llamar Ahora' : 'Call Now'}
              </span>
            </HealthcareButton>
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              (214) 555-0100
            </div>
          </div>
        )}

        {showText && (
          <div className="group">
            <HealthcareButton
              onClick={handleText}
              variant="outline"
              size="lg"
              icon={<MessageSquare className="w-5 h-5" />}
              className="rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <span className="sr-only">
                {locale === 'es' ? 'Enviar Texto' : 'Send Text'}
              </span>
            </HealthcareButton>
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              {locale === 'es' ? 'Enviar Texto' : 'Send Text'}
            </div>
          </div>
        )}

        {showUrgentCare && (
          <div className="group">
            <HealthcareButton
              onClick={handleUrgentCare}
              variant="urgent"
              size="lg"
              icon={<Clock className="w-5 h-5" />}
              className="rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <span className="sr-only">
                {locale === 'es' ? 'Atención Urgente' : 'Urgent Care'}
              </span>
            </HealthcareButton>
            <div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-red-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              {locale === 'es' ? 'Atención Urgente' : 'Urgent Care'}
            </div>
          </div>
        )}
      </div>
    )
  }

  // Bottom position (mobile-friendly)
  return (
    <div className={cn(
      'fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg',
      className
    )}>
      {/* Mobile Toggle Button */}
      <div className="lg:hidden flex justify-center">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          {isExpanded ? (
            <ChevronDown className="w-5 h-5" />
          ) : (
            <ChevronUp className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* CTA Buttons */}
      <div className={cn(
        'px-4 pb-safe-bottom transition-all duration-300',
        isExpanded || window.innerWidth >= 1024 ? 'max-h-96 pb-4' : 'max-h-0 overflow-hidden lg:max-h-96 lg:pb-4'
      )}>
        <div className="max-w-7xl mx-auto">
          {/* Desktop Layout */}
          <div className="hidden lg:flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <div className="text-lg font-semibold text-gray-900">
                {locale === 'es' ? 'Necesita Ayuda?' : 'Need Help?'}
              </div>
              <div className="text-sm text-gray-600">
                {locale === 'es' 
                  ? 'Nuestros especialistas están aquí para ayudarle'
                  : 'Our specialists are here to help you'
                }
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {showSchedule && (
                <HealthcareButton
                  onClick={handleSchedule}
                  priority="high"
                  icon={<Calendar className="w-4 h-4" />}
                  className="shadow-md"
                >
                  {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
                </HealthcareButton>
              )}
              
              {showPhone && (
                <HealthcareButton
                  onClick={handlePhone}
                  variant="secondary"
                  icon={<Phone className="w-4 h-4" />}
                  className="shadow-md"
                >
                  (469) 555-1234
                </HealthcareButton>
              )}
              
              {showText && (
                <HealthcareButton
                  onClick={handleText}
                  variant="outline"
                  icon={<MessageSquare className="w-4 h-4" />}
                  className="shadow-md"
                >
                  {locale === 'es' ? 'Texto' : 'Text'}
                </HealthcareButton>
              )}
              
              {showUrgentCare && (
                <HealthcareButton
                  onClick={handleUrgentCare}
                  variant="urgent"
                  icon={<Clock className="w-4 h-4" />}
                  className="shadow-md"
                >
                  {locale === 'es' ? 'Urgente' : 'Urgent'}
                </HealthcareButton>
              )}
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="lg:hidden py-4">
            <div className="text-center mb-4">
              <div className="text-lg font-semibold text-gray-900">
                {locale === 'es' ? 'Contacte Nuestros Especialistas' : 'Contact Our Specialists'}
              </div>
              <div className="text-sm text-gray-600">
                {locale === 'es' 
                  ? 'Atención el mismo día disponible'
                  : 'Same-day care available'
                }
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {showSchedule && (
                <HealthcareButton
                  onClick={handleSchedule}
                  priority="high"
                  icon={<Calendar className="w-4 h-4" />}
                  className="shadow-md justify-center"
                  size="lg"
                >
                  {locale === 'es' ? 'Programar' : 'Schedule'}
                </HealthcareButton>
              )}
              
              {showPhone && (
                <HealthcareButton
                  onClick={handlePhone}
                  variant="secondary"
                  icon={<Phone className="w-4 h-4" />}
                  className="shadow-md justify-center"
                  size="lg"
                >
                  {locale === 'es' ? 'Llamar' : 'Call'}
                </HealthcareButton>
              )}
              
              {showText && (
                <HealthcareButton
                  onClick={handleText}
                  variant="outline"
                  icon={<MessageSquare className="w-4 h-4" />}
                  className="shadow-md justify-center"
                  size="lg"
                >
                  {locale === 'es' ? 'Texto' : 'Text'}
                </HealthcareButton>
              )}
              
              {showUrgentCare && (
                <HealthcareButton
                  onClick={handleUrgentCare}
                  variant="urgent"
                  icon={<Clock className="w-4 h-4" />}
                  className="shadow-md justify-center"
                  size="lg"
                >
                  {locale === 'es' ? 'Urgente' : 'Urgent'}
                </HealthcareButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Hook to add padding to body when sticky CTA is visible
export function useStickyCTA(isVisible: boolean = true) {
  useEffect(() => {
    if (isVisible) {
      document.body.style.paddingBottom = '120px'
    } else {
      document.body.style.paddingBottom = '0px'
    }

    return () => {
      document.body.style.paddingBottom = '0px'
    }
  }, [isVisible])
}