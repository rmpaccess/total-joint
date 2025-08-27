'use client'

import { MapPin, Phone, Clock, Car } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DFWLocation } from '@/data/dfw-locations'
import { useAppointmentModal } from '@/contexts/AppointmentModalContext'

interface LocationPageProps {
  location: DFWLocation
  locale?: string
}

export default function LocationPage({ location, locale = 'en' }: LocationPageProps) {
  const { openModal } = useAppointmentModal()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {location.name}
          </h1>
          <p className="text-xl text-gray-200">
            {locale === 'es' ? 'Su centro de confianza para el cuidado ortopédico' : 'Your Trusted Center for Orthopedic Care'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Location Details */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{locale === 'es' ? 'Información de la Ubicación' : 'Location Information'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium">{locale === 'es' ? 'Dirección' : 'Address'}</p>
                    <p className="text-gray-600">{location.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium">{locale === 'es' ? 'Teléfono' : 'Phone'}</p>
                    <a href={`tel:${location.phone}`} className="text-blue-600 hover:underline">
                      {location.phone}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-medium mb-2">{locale === 'es' ? 'Horario' : 'Hours'}</p>
                    <div className="space-y-1 text-gray-600">
                      <p>{locale === 'es' ? 'Lunes - Viernes' : 'Monday - Friday'}: {location.hours.weekdays}</p>
                      <p>{locale === 'es' ? 'Sábado' : 'Saturday'}: {location.hours.saturday}</p>
                      <p>{locale === 'es' ? 'Domingo' : 'Sunday'}: {location.hours.sunday}</p>
                    </div>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex items-start space-x-3">
                  <div className="space-y-2">
                    {location.parkingAvailable && (
                      <div className="flex items-center space-x-2">
                        <Car className="w-5 h-5 text-green-600" />
                        <span>{locale === 'es' ? 'Estacionamiento disponible' : 'Parking available'}</span>
                      </div>
                    )}
                    {location.wheelchairAccessible && (
                      <div className="flex items-center space-x-2">
                        <Car className="w-5 h-5 text-green-600" />
                        <span>{locale === 'es' ? 'Accesible para sillas de ruedas' : 'Wheelchair accessible'}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Specialties */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>{locale === 'es' ? 'Especialidades' : 'Specialties'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {location.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>{locale === 'es' ? 'Mapa' : 'Map'}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">
                    {locale === 'es' ? 'Mapa interactivo próximamente' : 'Interactive map coming soon'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Appointment CTA */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">
                  {locale === 'es' ? 'Reserve su cita' : 'Book Your Appointment'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' 
                    ? 'Nuestro equipo está listo para ayudarle con sus necesidades ortopédicas.'
                    : 'Our team is ready to help with your orthopedic needs.'
                  }
                </p>
                <Button onClick={openModal} size="lg" className="w-full">
                  {locale === 'es' ? 'Programar cita' : 'Schedule Appointment'}
                </Button>
              </CardContent>
            </Card>

            {/* Provider Count */}
            <Card className="mt-4">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{location.providers}</div>
                  <p className="text-gray-600">
                    {locale === 'es' ? 'Proveedores especializados' : 'Specialized Providers'}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">
                  {locale === 'es' ? '¿Necesita ayuda?' : 'Need Help?'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  {locale === 'es' 
                    ? 'Llámenos para cualquier pregunta o para programar una cita por teléfono.'
                    : 'Call us for any questions or to schedule an appointment by phone.'
                  }
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <a href={`tel:${location.phone}`}>
                    <Phone className="w-4 h-4 mr-2" />
                    {location.phone}
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}