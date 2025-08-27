'use client'

import { useState } from 'react'
import { MapPin, Phone, Calendar, Clock, Award, GraduationCap, Stethoscope, Star, Filter, Search } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './healthcare-card'
import { HealthcareButton } from './healthcare-button'

interface Provider {
  id: string
  name: string
  title: string
  specialty: string
  sub_specialties: string[]
  education: string[]
  certifications: string[]
  experience_years: number
  languages: string[]
  locations: {
    name: string
    address: string
    phone: string
    hours?: string
  }[]
  bio: string
  procedures: string[]
  rating: number
  total_reviews: number
  image?: string
  availability: 'same-day' | 'same-week' | 'next-week' | 'limited'
  insurance_accepted: string[]
}

interface ProviderDirectoryProps {
  providers: Provider[]
  locale: string
  specialty: string
}

export function ProviderDirectory({ providers, locale, specialty }: ProviderDirectoryProps) {
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLocation, setSelectedLocation] = useState<string>('all')
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all')

  // Get unique locations and subspecialties for filters
  const locations = Array.from(new Set(providers.flatMap(p => p.locations.map(l => l.name))))
  const subspecialties = Array.from(new Set(providers.flatMap(p => p.sub_specialties)))

  // Filter providers
  const filteredProviders = providers.filter(provider => {
    const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         provider.sub_specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesLocation = selectedLocation === 'all' || 
                           provider.locations.some(loc => loc.name === selectedLocation)
    
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            provider.sub_specialties.includes(selectedSpecialty)
    
    return matchesSearch && matchesLocation && matchesSpecialty
  })

  const getAvailabilityColor = (availability: Provider['availability']) => {
    switch (availability) {
      case 'same-day': return 'bg-green-100 text-green-800'
      case 'same-week': return 'bg-blue-100 text-blue-800'
      case 'next-week': return 'bg-yellow-100 text-yellow-800'
      case 'limited': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAvailabilityText = (availability: Provider['availability']) => {
    const texts = {
      'same-day': locale === 'es' ? 'Mismo día' : 'Same day',
      'same-week': locale === 'es' ? 'Misma semana' : 'Same week',
      'next-week': locale === 'es' ? 'Próxima semana' : 'Next week',
      'limited': locale === 'es' ? 'Limitada' : 'Limited'
    }
    return texts[availability] || availability
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {locale === 'es' 
              ? `Especialistas en ${specialty}`
              : `${specialty} Specialists`
            }
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {locale === 'es'
              ? 'Nuestro equipo de especialistas ortopédicos certificados está aquí para brindarle la atención experta que necesita.'
              : 'Our team of board-certified orthopedic specialists is here to provide you with the expert care you need.'
            }
          </p>
        </div>

        {/* Search and Filters */}
        <Card variant="medical" className="mb-8">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder={locale === 'es' ? 'Buscar especialista...' : 'Search specialist...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">
                  {locale === 'es' ? 'Todas las ubicaciones' : 'All locations'}
                </option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>

              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">
                  {locale === 'es' ? 'Todas las especialidades' : 'All subspecialties'}
                </option>
                {subspecialties.map((subspecialty) => (
                  <option key={subspecialty} value={subspecialty}>{subspecialty}</option>
                ))}
              </select>

              <div className="text-sm text-gray-600 flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                {filteredProviders.length} {locale === 'es' ? 'especialistas encontrados' : 'specialists found'}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Provider Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {filteredProviders.map((provider) => (
            <Card 
              key={provider.id} 
              variant="interactive" 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedProvider(provider)}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                      {provider.image ? (
                        <img 
                          src={provider.image} 
                          alt={provider.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        provider.name.split(' ').map(n => n.charAt(0)).join('')
                      )}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 truncate">
                          Dr. {provider.name}
                        </h3>
                        <p className="text-sm text-gray-600">{provider.title}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(provider.availability)}`}>
                        {getAvailabilityText(provider.availability)}
                      </div>
                    </div>

                    <div className="flex items-center mb-3">
                      <div className="flex items-center mr-4">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < provider.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600 ml-2">
                          {provider.rating} ({provider.total_reviews} {locale === 'es' ? 'reseñas' : 'reviews'})
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Stethoscope className="w-4 h-4 mr-2 text-blue-600" />
                        <span>{provider.sub_specialties.slice(0, 2).join(', ')}</span>
                        {provider.sub_specialties.length > 2 && (
                          <span className="ml-1">+{provider.sub_specialties.length - 2}</span>
                        )}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Award className="w-4 h-4 mr-2 text-blue-600" />
                        <span>{provider.experience_years} {locale === 'es' ? 'años de experiencia' : 'years experience'}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                        <span>{provider.locations[0].name}</span>
                        {provider.locations.length > 1 && (
                          <span className="ml-1">+{provider.locations.length - 1} {locale === 'es' ? 'más' : 'more'}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <HealthcareButton
                        size="sm"
                        icon={<Calendar className="w-4 h-4" />}
                        priority="high"
                        className="flex-1"
                      >
                        {locale === 'es' ? 'Cita' : 'Appointment'}
                      </HealthcareButton>
                      <HealthcareButton
                        variant="outline"
                        size="sm"
                        icon={<Phone className="w-4 h-4" />}
                        className="flex-1"
                      >
                        {locale === 'es' ? 'Llamar' : 'Call'}
                      </HealthcareButton>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Provider Details Modal/Expanded View */}
        {selectedProvider && (
          <Card variant="medical" className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xl font-bold mr-4">
                    {selectedProvider.image ? (
                      <img 
                        src={selectedProvider.image} 
                        alt={selectedProvider.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      selectedProvider.name.split(' ').map(n => n.charAt(0)).join('')
                    )}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Dr. {selectedProvider.name}</h3>
                    <p className="text-lg text-gray-600">{selectedProvider.title}</p>
                  </div>
                </CardTitle>
                <button
                  onClick={() => setSelectedProvider(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Biografía' : 'Biography'}
                    </h4>
                    <p className="text-gray-600">{selectedProvider.bio}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Educación y Certificaciones' : 'Education & Certifications'}
                    </h4>
                    <div className="space-y-2">
                      {selectedProvider.education.map((edu, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <GraduationCap className="w-4 h-4 mr-2 text-blue-600" />
                          <span>{edu}</span>
                        </div>
                      ))}
                      {selectedProvider.certifications.map((cert, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <Award className="w-4 h-4 mr-2 text-blue-600" />
                          <span>{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Procedimientos Especializados' : 'Specialized Procedures'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProvider.procedures.map((procedure, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                        >
                          {procedure}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Ubicaciones' : 'Locations'}
                    </h4>
                    <div className="space-y-4">
                      {selectedProvider.locations.map((location, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <h5 className="font-medium text-gray-900 mb-2">{location.name}</h5>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              <span>{location.address}</span>
                            </div>
                            <div className="flex items-center">
                              <Phone className="w-4 h-4 mr-2" />
                              <span>{location.phone}</span>
                            </div>
                            {location.hours && (
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2" />
                                <span>{location.hours}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col space-y-3">
                    <HealthcareButton
                      size="lg"
                      icon={<Calendar className="w-5 h-5" />}
                      priority="high"
                    >
                      {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
                    </HealthcareButton>
                    <HealthcareButton
                      variant="outline"
                      size="lg"
                      icon={<Phone className="w-5 h-5" />}
                    >
                      {locale === 'es' ? 'Llamar Oficina' : 'Call Office'}
                    </HealthcareButton>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* No Results */}
        {filteredProviders.length === 0 && (
          <Card variant="medical" className="text-center py-12">
            <CardContent>
              <Stethoscope className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {locale === 'es' ? 'No se encontraron especialistas' : 'No specialists found'}
              </h3>
              <p className="text-gray-600 mb-6">
                {locale === 'es'
                  ? 'Intente ajustar sus filtros de búsqueda o contacte con nosotros para obtener ayuda.'
                  : 'Try adjusting your search filters or contact us for assistance.'}
              </p>
              <HealthcareButton
                icon={<Phone className="w-4 h-4" />}
              >
                {locale === 'es' ? 'Contactar' : 'Contact Us'}
              </HealthcareButton>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}