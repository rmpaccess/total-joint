'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { leadFormSchema } from '@/lib/utils'
import { formatPhoneNumber } from '@/lib/utils'
import { Phone, MapPin, Clock, CheckCircle } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useTranslations } from 'next-intl'

type FormData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  condition: string
  locationPreference?: string
  message?: string
  hipaaConsent: boolean
  marketingConsent: boolean
}

interface ContactFormProps {
  defaultCondition?: string
  className?: string
}

export default function ContactForm({ defaultCondition, className = '' }: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const t = useTranslations('forms')
  const supabase = createClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      condition: defaultCondition || '',
      hipaaConsent: false,
      marketingConsent: false,
    },
  })

  const watchedPhone = watch('phone')

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    setValue('phone', formatted)
  }

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    
    try {
      // Insert lead into Supabase
      const { error } = await supabase
        .from('leads')
        .insert([
          {
            first_name: data.firstName,
            last_name: data.lastName,
            email: data.email,
            phone: data.phone,
            condition: data.condition,
            location_preference: data.locationPreference,
            message: data.message,
            source: 'website',
            status: 'new',
          },
        ])

      if (error) {
        throw error
      }

      setIsSubmitted(true)
      
      // Track conversion event
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'conversion', {
          event_category: 'Lead Generation',
          event_label: data.condition,
          value: 1,
        })
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting your form. Please try again or call us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className={`border-green-200 bg-green-50 ${className}`}>
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-green-800">Thank You!</CardTitle>
          <CardDescription className="text-green-600">
            We've received your information and will contact you within 24 hours to schedule your consultation.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="flex items-center justify-center space-x-2">
              <Phone className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700">Call (214) 555-0100</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <Clock className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700">Same-week appointments</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <MapPin className="w-4 h-4 text-green-600" />
              <span className="text-sm text-green-700">15 DFW locations</span>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Schedule Your Consultation</CardTitle>
        <CardDescription>
          Get expert orthopedic care with same-week appointments available across DFW.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('firstName')} <span className="text-red-500">*</span>
              </label>
              <input
                {...register('firstName')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="John"
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('lastName')} <span className="text-red-500">*</span>
              </label>
              <input
                {...register('lastName')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Smith"
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('email')} <span className="text-red-500">*</span>
              </label>
              <input
                {...register('email')}
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="john.smith@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('phone')} <span className="text-red-500">*</span>
              </label>
              <input
                {...register('phone')}
                type="tel"
                onChange={handlePhoneChange}
                value={watchedPhone}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="(214) 555-0100"
                maxLength={14}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Condition & Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('condition')} <span className="text-red-500">*</span>
              </label>
              <select
                {...register('condition')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select condition...</option>
                <option value="knee-pain">Knee Pain</option>
                <option value="shoulder-pain">Shoulder Pain</option>
                <option value="hip-pain">Hip Pain</option>
                <option value="elbow-pain">Elbow Pain</option>
                <option value="hand-wrist-pain">Hand/Wrist Pain</option>
                <option value="foot-ankle-pain">Foot/Ankle Pain</option>
                <option value="sports-injury">Sports Injury</option>
                <option value="joint-replacement">Joint Replacement</option>
                <option value="other">Other</option>
              </select>
              {errors.condition && (
                <p className="text-red-500 text-xs mt-1">{errors.condition.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('location')} <span className="text-gray-500">({t('optional')})</span>
              </label>
              <select
                {...register('locationPreference')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">No preference</option>
                <option value="dallas">Dallas</option>
                <option value="plano">Plano</option>
                <option value="frisco">Frisco</option>
                <option value="fort-worth">Fort Worth</option>
                <option value="mckinney">McKinney</option>
                <option value="allen">Allen</option>
                <option value="richardson">Richardson</option>
                <option value="garland">Garland</option>
                <option value="irving">Irving/Las Colinas</option>
                <option value="addison">Addison</option>
                <option value="carrollton">Carrollton</option>
                <option value="grapevine">Grapevine/Southlake</option>
                <option value="arlington">Arlington</option>
                <option value="keller">Keller</option>
                <option value="mesquite">Mesquite</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('message')} <span className="text-gray-500">({t('optional')})</span>
            </label>
            <textarea
              {...register('message')}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Tell us about your symptoms or questions..."
            />
          </div>

          {/* Consent Checkboxes */}
          <div className="space-y-3">
            <div className="flex items-start">
              <input
                {...register('hipaaConsent')}
                type="checkbox"
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-700">
                <span className="text-red-500">*</span> {t('hipaaConsent')}
              </label>
            </div>
            {errors.hipaaConsent && (
              <p className="text-red-500 text-xs">{errors.hipaaConsent.message}</p>
            )}
            
            <div className="flex items-start">
              <input
                {...register('marketingConsent')}
                type="checkbox"
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-700">
                {t('marketingConsent')}
              </label>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
            variant="medical"
          >
            {isSubmitting ? 'Submitting...' : t('submit')}
          </Button>
          
          <div className="text-xs text-gray-500 text-center">
            <p>Most insurance plans accepted • Same-week appointments available</p>
            <p>Hablamos Español • HIPAA Compliant</p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}