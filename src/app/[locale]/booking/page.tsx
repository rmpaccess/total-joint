'use client'

import { useState } from 'react'
import { Calendar, Clock, MapPin, Phone, User, Mail, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'

interface BookingPageProps {
  params: {
    locale: string
  }
}

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  appointmentType: string
  preferredDate: string
  preferredTime: string
  location: string
  provider: string
  chiefComplaint: string
  insuranceProvider: string
  insuranceMemberNumber: string
  emergencyContact: string
  emergencyContactPhone: string
}

export default function BookingPage({ params }: BookingPageProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    appointmentType: '',
    preferredDate: '',
    preferredTime: '',
    location: '',
    provider: '',
    chiefComplaint: '',
    insuranceProvider: '',
    insuranceMemberNumber: '',
    emergencyContact: '',
    emergencyContactPhone: ''
  })

  const totalSteps = 4
  const locale = params.locale

  const appointmentTypes = [
    { value: 'consultation', label: locale === 'es' ? 'Consulta General' : 'General Consultation' },
    { value: 'followup', label: locale === 'es' ? 'Seguimiento' : 'Follow-up' },
    { value: 'injection', label: locale === 'es' ? 'Inyección' : 'Injection' },
    { value: 'physical-therapy', label: locale === 'es' ? 'Terapia Física' : 'Physical Therapy' },
    { value: 'surgery-consult', label: locale === 'es' ? 'Consulta de Cirugía' : 'Surgery Consultation' },
    { value: 'urgent-care', label: locale === 'es' ? 'Atención Urgente' : 'Urgent Care' }
  ]

  const locations = [
    { value: 'dallas', label: 'Dallas' },
    { value: 'plano', label: 'Plano' },
    { value: 'frisco', label: 'Frisco' },
    { value: 'allen', label: 'Allen' },
    { value: 'mckinney', label: 'McKinney' }
  ]

  const timeSlots = [
    '8:00 AM', '8:30 AM', '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
  ]

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      // TODO: Implement actual booking submission
      console.log('Booking submission:', formData)
      alert(locale === 'es' ? 'Cita programada exitosamente!' : 'Appointment scheduled successfully!')
      
      // Redirect to confirmation page or home
      window.location.href = `/${locale}/`
    } catch (error) {
      console.error('Error submitting booking:', error)
      alert(locale === 'es' ? 'Error al programar la cita. Por favor intente de nuevo.' : 'Error scheduling appointment. Please try again.')
    }
  }

  const renderProgressBar = () => (
    <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
      <div 
        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
        style={{ width: `${(currentStep / totalSteps) * 100}%` }}
      />
    </div>
  )

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        {locale === 'es' ? 'Información Personal' : 'Personal Information'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Nombre' : 'First Name'} *
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Apellido' : 'Last Name'} *
          </label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Correo Electrónico' : 'Email'} *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Teléfono' : 'Phone'} *
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Fecha de Nacimiento' : 'Date of Birth'} *
          </label>
          <input
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        {locale === 'es' ? 'Tipo de Cita' : 'Appointment Type'}
      </h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {locale === 'es' ? 'Seleccione el tipo de cita' : 'Select appointment type'} *
        </label>
        <select
          value={formData.appointmentType}
          onChange={(e) => handleInputChange('appointmentType', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        >
          <option value="">
            {locale === 'es' ? 'Seleccione una opción' : 'Select an option'}
          </option>
          {appointmentTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {locale === 'es' ? 'Ubicación' : 'Location'} *
        </label>
        <select
          value={formData.location}
          onChange={(e) => handleInputChange('location', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          required
        >
          <option value="">
            {locale === 'es' ? 'Seleccione una ubicación' : 'Select a location'}
          </option>
          {locations.map((location) => (
            <option key={location.value} value={location.value}>
              {location.label}
            </option>
          ))}
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {locale === 'es' ? 'Motivo de la consulta' : 'Chief Complaint'}
        </label>
        <textarea
          value={formData.chiefComplaint}
          onChange={(e) => handleInputChange('chiefComplaint', e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder={locale === 'es' ? 'Describa brevemente el motivo de su visita...' : 'Briefly describe the reason for your visit...'}
        />
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        {locale === 'es' ? 'Fecha y Hora' : 'Date & Time'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Fecha Preferida' : 'Preferred Date'} *
          </label>
          <input
            type="date"
            value={formData.preferredDate}
            onChange={(e) => handleInputChange('preferredDate', e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Hora Preferida' : 'Preferred Time'} *
          </label>
          <select
            value={formData.preferredTime}
            onChange={(e) => handleInputChange('preferredTime', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="">
              {locale === 'es' ? 'Seleccione una hora' : 'Select a time'}
            </option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )

  const renderStep4 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900 mb-6">
        {locale === 'es' ? 'Información de Seguro' : 'Insurance Information'}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Proveedor de Seguro' : 'Insurance Provider'}
          </label>
          <input
            type="text"
            value={formData.insuranceProvider}
            onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder={locale === 'es' ? 'Ej: Blue Cross Blue Shield' : 'e.g. Blue Cross Blue Shield'}
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Número de Miembro' : 'Member Number'}
          </label>
          <input
            type="text"
            value={formData.insuranceMemberNumber}
            onChange={(e) => handleInputChange('insuranceMemberNumber', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Contacto de Emergencia' : 'Emergency Contact'}
          </label>
          <input
            type="text"
            value={formData.emergencyContact}
            onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {locale === 'es' ? 'Teléfono de Emergencia' : 'Emergency Contact Phone'}
          </label>
          <input
            type="tel"
            value={formData.emergencyContactPhone}
            onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  )

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1()
      case 2:
        return renderStep2()
      case 3:
        return renderStep3()
      case 4:
        return renderStep4()
      default:
        return renderStep1()
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {locale === 'es' ? 'Programar Cita' : 'Book Appointment'}
          </h1>
          <p className="text-xl text-gray-600">
            {locale === 'es' 
              ? 'Complete el formulario para programar su cita con nuestros especialistas'
              : 'Complete the form to schedule your appointment with our specialists'
            }
          </p>
        </div>

        {/* Progress Bar */}
        {renderProgressBar()}

        {/* Main Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {renderCurrentStep()}
          
          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              {locale === 'es' ? 'Paso' : 'Step'} {currentStep} {locale === 'es' ? 'de' : 'of'} {totalSteps}
            </div>
            
            <div className="flex space-x-4">
              {currentStep > 1 && (
                <Button
                  onClick={handlePrevious}
                  variant="outline"
                  className="px-6"
                >
                  {locale === 'es' ? 'Anterior' : 'Previous'}
                </Button>
              )}
              
              {currentStep < totalSteps ? (
                <Button
                  onClick={handleNext}
                  className="px-6 bg-blue-600 hover:bg-blue-700"
                >
                  {locale === 'es' ? 'Siguiente' : 'Next'}
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="px-6 bg-green-600 hover:bg-green-700"
                >
                  {locale === 'es' ? 'Confirmar Cita' : 'Confirm Appointment'}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 text-center">
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {locale === 'es' ? '¿Necesita ayuda?' : 'Need Help?'}
            </h3>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <a
                href="tel:+14695551234"
                className="flex items-center text-blue-600 hover:text-blue-700 font-medium"
              >
                <Phone className="w-5 h-5 mr-2" />
                (469) 555-1234
              </a>
              <span className="hidden sm:inline text-gray-300">|</span>
              <span className="text-gray-600">
                {locale === 'es' 
                  ? 'Lunes - Viernes: 8:00 AM - 5:00 PM'
                  : 'Monday - Friday: 8:00 AM - 5:00 PM'
                }
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}