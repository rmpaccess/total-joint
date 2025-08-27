'use client'

import * as React from 'react'
import { useState, useCallback } from 'react'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Form, FormField, FormLabel, Input, Select, Textarea, HIPAAConsent } from '@/components/ui/healthcare-form'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import type { Database } from '@/types/supabase'
import { useAnalytics, useFormAnalytics } from '@/hooks/useAnalytics'

type Provider = Database['public']['Tables']['providers']['Row']
type Location = Database['public']['Tables']['locations']['Row']

interface AppointmentBookingProps {
  locale?: string
  className?: string
  locationId?: string
}

interface AppointmentForm {
  firstName: string
  lastName: string
  email: string
  phone: string
  condition: string
  preferredDate: string
  preferredTime: string
  locationId: string
  providerId?: string
  message: string
  hipaaConsent: boolean
}

const conditions = [
  'knee-pain', 'shoulder-pain', 'hip-pain', 'elbow-pain', 
  'hand-wrist-pain', 'foot-ankle-pain', 'sports-injury', 
  'joint-replacement', 'arthritis', 'other'
]

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00'
]

// Enhanced availability checking
const getAvailableTimeSlots = (date: string, locationId: string): string[] => {
  // This would integrate with actual calendar/EMR system
  // For now, return filtered slots based on basic business logic
  const selectedDate = new Date(date)
  const dayOfWeek = selectedDate.getDay()
  
  // Weekend hours (Saturday)
  if (dayOfWeek === 6) {
    return ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']
  }
  
  // Sunday - closed
  if (dayOfWeek === 0) {
    return []
  }
  
  // Regular weekday hours
  return timeSlots
}

export default function AppointmentBooking({ locale = 'en', className, locationId }: AppointmentBookingProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<AppointmentForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    condition: '',
    preferredDate: '',
    preferredTime: '',
    locationId: locationId || '',
    providerId: '',
    message: '',
    hipaaConsent: false,
  })
  const [providers, setProviders] = useState<Provider[]>([])
  const [locations, setLocations] = useState<Location[]>([])
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [availableTimeSlots, setAvailableTimeSlots] = useState<string[]>(timeSlots)

  const supabase = createClient()
  const { trackAppointmentBooking } = useAnalytics()
  const { trackFormStart, trackFormStep, trackFormComplete } = useFormAnalytics('appointment', 'appointment-booking-form')

  // Load providers and locations
  React.useEffect(() => {
    const loadData = async () => {
      const [providersResponse, locationsResponse] = await Promise.all([
        supabase.from('providers').select('*').order('full_name'),
        supabase.from('locations').select('*').order('name')
      ])
      
      if (providersResponse.data) setProviders(providersResponse.data)
      if (locationsResponse.data) setLocations(locationsResponse.data)
    }
    
    loadData()
  }, [supabase])

  const updateFormData = useCallback((field: keyof AppointmentForm, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Update available time slots when date or location changes
    if (field === 'preferredDate' && typeof value === 'string') {
      const slots = getAvailableTimeSlots(value, formData.locationId)
      setAvailableTimeSlots(slots)
      // Clear selected time if it's no longer available
      if (formData.preferredTime && !slots.includes(formData.preferredTime)) {
        setFormData(prev => ({ ...prev, preferredTime: '' }))
      }
    }
    
    if (field === 'locationId' && typeof value === 'string') {
      const location = locations.find(l => l.id === value)
      
      if (formData.preferredDate) {
        const slots = getAvailableTimeSlots(formData.preferredDate, value)
        setAvailableTimeSlots(slots)
      }
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }, [errors, formData.locationId, formData.preferredTime, formData.preferredDate, locations])

  const validateStep = useCallback((step: number): boolean => {
    const newErrors: Record<string, string> = {}
    
    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = locale === 'es' ? 'Nombre es requerido' : 'First name is required'
      if (!formData.lastName.trim()) newErrors.lastName = locale === 'es' ? 'Apellido es requerido' : 'Last name is required'
      if (!formData.email.trim()) newErrors.email = locale === 'es' ? 'Email es requerido' : 'Email is required'
      if (!formData.phone.trim()) newErrors.phone = locale === 'es' ? 'Teléfono es requerido' : 'Phone is required'
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (formData.email && !emailRegex.test(formData.email)) {
        newErrors.email = locale === 'es' ? 'Email inválido' : 'Invalid email format'
      }
    }
    
    if (step === 2) {
      if (!formData.condition) newErrors.condition = locale === 'es' ? 'Condición es requerida' : 'Condition is required'
      if (!formData.locationId) newErrors.locationId = locale === 'es' ? 'Ubicación es requerida' : 'Location is required'
    }
    
    if (step === 3) {
      if (!formData.preferredDate) newErrors.preferredDate = locale === 'es' ? 'Fecha es requerida' : 'Preferred date is required'
      if (!formData.preferredTime) newErrors.preferredTime = locale === 'es' ? 'Hora es requerida' : 'Preferred time is required'
      if (!formData.hipaaConsent) newErrors.hipaaConsent = locale === 'es' ? 'Consentimiento HIPAA es requerido' : 'HIPAA consent is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [formData, locale])

  const handleNext = useCallback(() => {
    if (validateStep(currentStep)) {
      const nextStep = Math.min(currentStep + 1, 3)
      trackFormStep(currentStep, 3)
      setCurrentStep(nextStep)
      
      // Track form start on first step completion
      if (currentStep === 1) {
        trackFormStart()
      }
    }
  }, [currentStep, validateStep, trackFormStep, trackFormStart])

  const handlePrevious = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateStep(3)) return
    
    setLoading(true)
    setSubmitStatus('idle')
    
    try {
      // Create lead in database
      const { error } = await supabase
        .from('leads')
        .insert({
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          condition: formData.condition,
          location_preference: formData.locationId,
          message: `Preferred Date: ${formData.preferredDate}, Preferred Time: ${formData.preferredTime}${formData.providerId ? `, Preferred Provider: ${formData.providerId}` : ''}${formData.message ? `, Additional Message: ${formData.message}` : ''}`,
          source: 'appointment_booking'
        })
      
      if (error) throw error
      
      // Track successful appointment booking
      trackAppointmentBooking({
        appointmentId: `appt_${Date.now()}`,
        condition: formData.condition,
        locationId: formData.locationId,
        providerId: formData.providerId,
        appointmentType: 'initial',
        bookingMethod: 'online',
        value: 150
      })
      
      // Track form completion
      trackFormComplete({
        condition: formData.condition,
        locationId: formData.locationId
      })
      
      setSubmitStatus('success')
    } catch (error) {
      console.error('Error submitting appointment request:', error)
      setSubmitStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const getStepTitle = (step: number) => {
    const titles = {
      en: ['Personal Information', 'Condition & Location', 'Schedule & Consent'],
      es: ['Información Personal', 'Condición y Ubicación', 'Horario y Consentimiento']
    }
    return titles[locale as keyof typeof titles][step - 1]
  }

  const getConditionLabel = (condition: string) => {
    const labels = {
      en: {
        'knee-pain': 'Knee Pain',
        'shoulder-pain': 'Shoulder Pain',
        'hip-pain': 'Hip Pain',
        'elbow-pain': 'Elbow Pain',
        'hand-wrist-pain': 'Hand/Wrist Pain',
        'foot-ankle-pain': 'Foot/Ankle Pain',
        'sports-injury': 'Sports Injury',
        'joint-replacement': 'Joint Replacement',
        'arthritis': 'Arthritis',
        'other': 'Other'
      },
      es: {
        'knee-pain': 'Dolor de Rodilla',
        'shoulder-pain': 'Dolor de Hombro',
        'hip-pain': 'Dolor de Cadera',
        'elbow-pain': 'Dolor de Codo',
        'hand-wrist-pain': 'Dolor de Mano/Muñeca',
        'foot-ankle-pain': 'Dolor de Pie/Tobillo',
        'sports-injury': 'Lesión Deportiva',
        'joint-replacement': 'Reemplazo Articular',
        'arthritis': 'Artritis',
        'other': 'Otro'
      }
    }
    return labels[locale as keyof typeof labels][condition as keyof typeof labels.en] || condition
  }

  if (submitStatus === 'success') {
    return (
      <Card className={cn('max-w-2xl mx-auto', className)} variant="medical">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">
            {locale === 'es' ? 'Solicitud Enviada' : 'Request Submitted'}
          </h2>
          <p className="text-slate-600 mb-6">
            {locale === 'es' 
              ? 'Gracias por su solicitud de cita. Nuestro equipo se pondrá en contacto con usted dentro de 2 horas hábiles para confirmar su cita.'
              : 'Thank you for your appointment request. Our team will contact you within 2 business hours to confirm your appointment.'
            }
          </p>
          <HealthcareButton
            onClick={() => window.location.reload()}
            variant="secondary"
          >
            {locale === 'es' ? 'Programar Otra Cita' : 'Schedule Another Appointment'}
          </HealthcareButton>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className={cn('max-w-4xl mx-auto', className)}>
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div className={cn(
                'w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm',
                step < currentStep ? 'bg-green-600 text-white' :
                step === currentStep ? 'bg-blue-600 text-white' :
                'bg-slate-200 text-slate-500'
              )}>
                {step < currentStep ? '✓' : step}
              </div>
              {step < 3 && (
                <div className={cn(
                  'w-16 h-0.5 mx-2',
                  step < currentStep ? 'bg-green-600' : 'bg-slate-200'
                )} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <h2 className="text-xl font-semibold text-slate-900">
            {getStepTitle(currentStep)}
          </h2>
        </div>
      </div>

      <Card variant="medical">
        <CardHeader>
          <CardTitle level={2}>
            {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField error={errors.firstName}>
                    <FormLabel required>
                      {locale === 'es' ? 'Nombre' : 'First Name'}
                    </FormLabel>
                    <Input
                      value={formData.firstName}
                      onChange={(e) => updateFormData('firstName', e.target.value)}
                      error={!!errors.firstName}
                      autoComplete="given-name"
                    />
                  </FormField>
                  
                  <FormField error={errors.lastName}>
                    <FormLabel required>
                      {locale === 'es' ? 'Apellido' : 'Last Name'}
                    </FormLabel>
                    <Input
                      value={formData.lastName}
                      onChange={(e) => updateFormData('lastName', e.target.value)}
                      error={!!errors.lastName}
                      autoComplete="family-name"
                    />
                  </FormField>
                </div>
                
                <FormField error={errors.email}>
                  <FormLabel required>
                    {locale === 'es' ? 'Email' : 'Email Address'}
                  </FormLabel>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    error={!!errors.email}
                    autoComplete="email"
                  />
                </FormField>
                
                <FormField error={errors.phone}>
                  <FormLabel required>
                    {locale === 'es' ? 'Teléfono' : 'Phone Number'}
                  </FormLabel>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    error={!!errors.phone}
                    placeholder="(214) 555-0100"
                    autoComplete="tel"
                  />
                </FormField>
              </div>
            )}

            {/* Step 2: Condition & Location */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <FormField error={errors.condition}>
                  <FormLabel required>
                    {locale === 'es' ? 'Condición' : 'Condition'}
                  </FormLabel>
                  <Select
                    value={formData.condition}
                    onChange={(e) => updateFormData('condition', e.target.value)}
                    error={!!errors.condition}
                  >
                    <option value="">
                      {locale === 'es' ? 'Seleccionar condición' : 'Select condition'}
                    </option>
                    {conditions.map(condition => (
                      <option key={condition} value={condition}>
                        {getConditionLabel(condition)}
                      </option>
                    ))}
                  </Select>
                </FormField>
                
                <FormField error={errors.locationId}>
                  <FormLabel required>
                    {locale === 'es' ? 'Ubicación Preferida' : 'Preferred Location'}
                  </FormLabel>
                  <Select
                    value={formData.locationId}
                    onChange={(e) => updateFormData('locationId', e.target.value)}
                    error={!!errors.locationId}
                  >
                    <option value="">
                      {locale === 'es' ? 'Seleccionar ubicación' : 'Select location'}
                    </option>
                    {locations.map(location => (
                      <option key={location.id} value={location.id}>
                        {location.name} - {location.city}
                      </option>
                    ))}
                  </Select>
                </FormField>
                
                <FormField>
                  <FormLabel>
                    {locale === 'es' ? 'Proveedor Preferido (Opcional)' : 'Preferred Provider (Optional)'}
                  </FormLabel>
                  <Select
                    value={formData.providerId}
                    onChange={(e) => updateFormData('providerId', e.target.value)}
                  >
                    <option value="">
                      {locale === 'es' ? 'Cualquier proveedor disponible' : 'Any available provider'}
                    </option>
                    {providers.map(provider => (
                      <option key={provider.id} value={provider.id}>
                        Dr. {provider.full_name} - {provider.title}
                      </option>
                    ))}
                  </Select>
                </FormField>
              </div>
            )}

            {/* Step 3: Schedule & Consent */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField error={errors.preferredDate}>
                    <FormLabel required>
                      {locale === 'es' ? 'Fecha Preferida' : 'Preferred Date'}
                    </FormLabel>
                    <Input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => updateFormData('preferredDate', e.target.value)}
                      error={!!errors.preferredDate}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </FormField>
                  
                  <FormField error={errors.preferredTime}>
                    <FormLabel required>
                      {locale === 'es' ? 'Hora Preferida' : 'Preferred Time'}
                    </FormLabel>
                    <Select
                      value={formData.preferredTime}
                      onChange={(e) => updateFormData('preferredTime', e.target.value)}
                      error={!!errors.preferredTime}
                    >
                      <option value="">
                        {locale === 'es' ? 'Seleccionar hora' : 'Select time'}
                      </option>
                      {availableTimeSlots.map(time => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                      {availableTimeSlots.length === 0 && formData.preferredDate && (
                        <option disabled>
                          {locale === 'es' ? 'No hay horarios disponibles' : 'No time slots available'}
                        </option>
                      )}
                    </Select>
                  </FormField>
                </div>
                
                <FormField>
                  <FormLabel>
                    {locale === 'es' ? 'Mensaje Adicional (Opcional)' : 'Additional Message (Optional)'}
                  </FormLabel>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => updateFormData('message', e.target.value)}
                    placeholder={locale === 'es' 
                      ? 'Compártanos cualquier información adicional sobre su condición o preferencias...'
                      : 'Tell us any additional information about your condition or preferences...'}
                    rows={4}
                  />
                </FormField>
                
                <div className="space-y-4">
                  <FormField error={errors.hipaaConsent}>
                    <HIPAAConsent
                      checked={formData.hipaaConsent}
                      onChange={(e) => updateFormData('hipaaConsent', e.target.checked)}
                      required
                      locale={locale}
                    />
                  </FormField>
                  
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-slate-200">
              <HealthcareButton
                type="button"
                variant="secondary"
                onClick={handlePrevious}
                disabled={currentStep === 1}
              >
                {locale === 'es' ? 'Anterior' : 'Previous'}
              </HealthcareButton>
              
              {currentStep < 3 ? (
                <HealthcareButton
                  type="button"
                  onClick={handleNext}
                  icon={<Calendar className="w-4 h-4" />}
                >
                  {locale === 'es' ? 'Siguiente' : 'Next'}
                </HealthcareButton>
              ) : (
                <HealthcareButton
                  type="submit"
                  loading={loading}
                  icon={<Calendar className="w-4 h-4" />}
                  priority="high"
                >
                  {loading 
                    ? (locale === 'es' ? 'Enviando...' : 'Submitting...') 
                    : (locale === 'es' ? 'Enviar Solicitud' : 'Submit Request')
                  }
                </HealthcareButton>
              )}
            </div>
            
            {submitStatus === 'error' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">
                  {locale === 'es' 
                    ? 'Ocurrió un error al enviar su solicitud. Por favor, inténtelo de nuevo o llame al (214) 555-0100.'
                    : 'An error occurred while submitting your request. Please try again or call (214) 555-0100.'}
                </p>
              </div>
            )}
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}