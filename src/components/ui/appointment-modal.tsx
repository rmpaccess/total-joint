'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, User, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { HealthcareButton } from '@/components/ui/healthcare-button'

interface AppointmentModalProps {
  isOpen: boolean
  onClose: () => void
  locale?: string
}

export default function AppointmentModal({ isOpen, onClose, locale = 'en' }: AppointmentModalProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    preferredDate: '',
    preferredTime: '',
    location: '',
    provider: '',
    reason: '',
    insurance: '',
    notes: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setIsSubmitted(false)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        preferredDate: '',
        preferredTime: '',
        location: '',
        provider: '',
        reason: '',
        insurance: '',
        notes: ''
      })
    }
  }, [isOpen])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitted(true)
    
    // Auto close after 3 seconds
    setTimeout(() => {
      onClose()
    }, 3000)
  }

  const providers = [
    { id: 'dr-rodriguez', name: locale === 'es' ? 'Dr. Michael Rodriguez - Reemplazo Articular' : 'Dr. Michael Rodriguez - Joint Replacement' },
    { id: 'dr-kim', name: locale === 'es' ? 'Dr. Sarah Kim - Medicina Deportiva' : 'Dr. Sarah Kim - Sports Medicine' },
    { id: 'dr-thompson', name: locale === 'es' ? 'Dr. James Thompson - Cirugía Robótica' : 'Dr. James Thompson - Robotic Surgery' },
    { id: 'any', name: locale === 'es' ? 'Cualquier especialista disponible' : 'Any available specialist' }
  ]

  const locations = [
    { id: 'dallas', name: 'Dallas - Medical City' },
    { id: 'plano', name: 'Plano - Legacy West' },
    { id: 'frisco', name: 'Frisco - Main Street' },
    { id: 'mckinney', name: 'McKinney - Louisiana Street' },
    { id: 'allen', name: 'Allen - Watters Creek' }
  ]

  const timeSlots = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
  ]

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-2xl">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
              </h2>
              <p className="text-sm text-gray-600">
                {locale === 'es' ? 'Paso' : 'Step'} {step} {locale === 'es' ? 'de' : 'of'} 3
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="px-6 py-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {isSubmitted ? (
              // Success State
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {locale === 'es' ? '¡Cita Programada!' : 'Appointment Scheduled!'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' 
                    ? 'Recibirá una confirmación por correo electrónico en breve.'
                    : 'You will receive a confirmation email shortly.'
                  }
                </p>
                <p className="text-sm text-gray-500">
                  {locale === 'es' ? 'Esta ventana se cerrará automáticamente...' : 'This window will close automatically...'}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                {/* Step 1: Personal Information */}
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <User className="w-5 h-5 mr-2 text-blue-600" />
                        {locale === 'es' ? 'Información Personal' : 'Personal Information'}
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Nombre' : 'First Name'} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Apellido' : 'Last Name'} *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Correo Electrónico' : 'Email'} *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Teléfono' : 'Phone'} *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder="(555) 123-4567"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Fecha de Nacimiento' : 'Date of Birth'} *
                          </label>
                          <input
                            type="date"
                            required
                            value={formData.dateOfBirth}
                            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Appointment Details */}
                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                        {locale === 'es' ? 'Detalles de la Cita' : 'Appointment Details'}
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Fecha Preferida' : 'Preferred Date'} *
                          </label>
                          <input
                            type="date"
                            required
                            value={formData.preferredDate}
                            onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Hora Preferida' : 'Preferred Time'} *
                          </label>
                          <select
                            required
                            value={formData.preferredTime}
                            onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="">{locale === 'es' ? 'Seleccionar hora' : 'Select time'}</option>
                            {timeSlots.map(time => (
                              <option key={time} value={time}>{time}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Ubicación' : 'Location'} *
                          </label>
                          <select
                            required
                            value={formData.location}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="">{locale === 'es' ? 'Seleccionar ubicación' : 'Select location'}</option>
                            {locations.map(location => (
                              <option key={location.id} value={location.id}>{location.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Especialista Preferido' : 'Preferred Provider'}
                          </label>
                          <select
                            value={formData.provider}
                            onChange={(e) => handleInputChange('provider', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="">{locale === 'es' ? 'Seleccionar especialista' : 'Select provider'}</option>
                            {providers.map(provider => (
                              <option key={provider.id} value={provider.id}>{provider.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Additional Information */}
                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Mail className="w-5 h-5 mr-2 text-blue-600" />
                        {locale === 'es' ? 'Información Adicional' : 'Additional Information'}
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Motivo de la Cita' : 'Reason for Visit'} *
                          </label>
                          <textarea
                            required
                            rows={3}
                            value={formData.reason}
                            onChange={(e) => handleInputChange('reason', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder={locale === 'es' ? 'Describa brevemente sus síntomas o el motivo de la cita...' : 'Please describe your symptoms or reason for the appointment...'}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Seguro Médico' : 'Insurance Provider'}
                          </label>
                          <input
                            type="text"
                            value={formData.insurance}
                            onChange={(e) => handleInputChange('insurance', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder={locale === 'es' ? 'ej. Blue Cross Blue Shield' : 'e.g. Blue Cross Blue Shield'}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {locale === 'es' ? 'Notas Adicionales' : 'Additional Notes'}
                          </label>
                          <textarea
                            rows={2}
                            value={formData.notes}
                            onChange={(e) => handleInputChange('notes', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                            placeholder={locale === 'es' ? 'Cualquier información adicional que desee compartir...' : 'Any additional information you would like to share...'}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <HealthcareButton
                    type="button"
                    variant="outline"
                    onClick={step === 1 ? onClose : handlePrevious}
                    disabled={isSubmitted}
                  >
                    {step === 1 ? (locale === 'es' ? 'Cancelar' : 'Cancel') : (locale === 'es' ? 'Anterior' : 'Previous')}
                  </HealthcareButton>

                  {step < 3 ? (
                    <HealthcareButton
                      type="button"
                      onClick={handleNext}
                      disabled={isSubmitted}
                      className="!text-white !important"
                    >
                      {locale === 'es' ? 'Siguiente' : 'Next'}
                    </HealthcareButton>
                  ) : (
                    <HealthcareButton
                      type="submit"
                      disabled={isSubmitted}
                      className="!text-white !important"
                    >
                      {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
                    </HealthcareButton>
                  )}
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}