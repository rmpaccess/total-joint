import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, Car, Accessibility } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

interface LocationsPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: LocationsPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Ubicaciones DFW | 15 Clínicas Ortopédicas en Dallas-Fort Worth'
    : '15 DFW Locations | Orthopedic Clinics Across Dallas-Fort Worth'
    
  const description = locale === 'es'
    ? '15 ubicaciones convenientes en DFW para atención ortopédica experta. Especialistas certificados, citas la misma semana, todos los seguros aceptados.'
    : '15 convenient DFW locations for expert orthopedic care. Board-certified specialists, same-week appointments, all insurance accepted.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'clínicas ortopédicas DFW, ubicaciones Dallas, Fort Worth, Plano, Frisco, McKinney, Allen, Richardson, Garland, Irving, Arlington'
      : 'DFW orthopedic clinics, Dallas locations, Fort Worth, Plano, Frisco, McKinney, Allen, Richardson, Garland, Irving, Arlington',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function LocationsPage({ params }: LocationsPageProps) {
  const { locale } = await params
  const t = await getTranslations()
  const supabase = createClient()

  // Fetch all locations
  const { data: locations, error } = await supabase
    .from('locations')
    .select('*')
    .order('city')

  if (error) {
    console.error('Error fetching locations:', error)
  }

  const locationGroups = [
    {
      region: locale === 'es' ? 'Dallas Norte' : 'North Dallas',
      cities: ['Dallas', 'Plano', 'Frisco', 'McKinney', 'Allen', 'Richardson']
    },
    {
      region: locale === 'es' ? 'Dallas Este' : 'East Dallas',
      cities: ['Garland', 'Mesquite']
    },
    {
      region: locale === 'es' ? 'Dallas Oeste' : 'West Dallas',
      cities: ['Irving', 'Addison', 'Carrollton']
    },
    {
      region: locale === 'es' ? 'Condado de Tarrant' : 'Tarrant County',
      cities: ['Fort Worth', 'Arlington', 'Grapevine', 'Keller']
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? '15 Ubicaciones Convenientes en DFW'
                : '15 Convenient DFW Locations'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención ortopédica experta cerca de usted. Especialistas certificados, citas la misma semana y todos los principales seguros aceptados.'
                : 'Expert orthopedic care close to you. Board-certified specialists, same-week appointments, and all major insurance accepted.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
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
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">15</div>
                <div className="text-blue-100">{locale === 'es' ? 'Ubicaciones' : 'Locations'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">25+</div>
                <div className="text-blue-100">{locale === 'es' ? 'Especialistas' : 'Specialists'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">50K+</div>
                <div className="text-blue-100">{locale === 'es' ? 'Pacientes' : 'Patients'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400">4.9</div>
                <div className="text-blue-100">{locale === 'es' ? 'Calificación' : 'Rating'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations by Region */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {locationGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                {group.region}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {locations?.filter(location => group.cities.includes(location.city)).map((location) => (
                  <Link 
                    key={location.id}
                    href={`/${locale}/locations/${location.city.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Card variant="interactive" className="h-full hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <CardTitle className="flex items-center text-lg">
                          <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                          {location.name.replace('DFW Joint Brand - ', '')}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <p className="text-gray-600 text-sm">
                            {location.address}, {location.city}, {location.state} {location.zip_code}
                          </p>
                          
                          <div className="flex items-center text-sm text-gray-600">
                            <Phone className="w-4 h-4 mr-2" />
                            {location.phone}
                          </div>

                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="w-4 h-4 mr-2" />
                            {locale === 'es' ? 'L-V 8:00-17:00' : 'Mon-Fri 8:00-17:00'}
                          </div>

                          {/* Services */}
                          <div className="pt-2">
                            <p className="text-xs text-gray-500 mb-2">
                              {locale === 'es' ? 'Servicios:' : 'Services:'}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {location.services?.slice(0, 3).map((service, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                  {service}
                                </span>
                              ))}
                              {location.services?.length > 3 && (
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                                  +{location.services.length - 3} {locale === 'es' ? 'más' : 'more'}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Features */}
                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex items-center text-xs text-gray-500">
                              <Car className="w-3 h-3 mr-1" />
                              {locale === 'es' ? 'Estacionamiento' : 'Parking'}
                            </div>
                            <div className="flex items-center text-xs text-gray-500">
                              <Accessibility className="w-3 h-3 mr-1" />
                              {locale === 'es' ? 'Accesible' : 'Accessible'}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Servicios Disponibles' : 'Available Services'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Cada ubicación ofrece una gama completa de servicios ortopédicos adaptados a las necesidades de la comunidad.'
                : 'Each location offers a comprehensive range of orthopedic services tailored to the community\'s needs.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '🦴',
                title: locale === 'es' ? 'Reemplazo Articular' : 'Joint Replacement',
                description: locale === 'es' ? 'Rodilla, cadera, hombro' : 'Knee, hip, shoulder'
              },
              {
                icon: '🏃',
                title: locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine',
                description: locale === 'es' ? 'Lesiones deportivas' : 'Athletic injuries'
              },
              {
                icon: '📡',
                title: locale === 'es' ? 'Imagenología' : 'Imaging',
                description: locale === 'es' ? 'Rayos X, MRI, ultrasonido' : 'X-ray, MRI, ultrasound'
              },
              {
                icon: '🔧',
                title: locale === 'es' ? 'Fisioterapia' : 'Physical Therapy',
                description: locale === 'es' ? 'Rehabilitación' : 'Rehabilitation'
              }
            ].map((service, index) => (
              <Card key={index} variant="medical">
                <CardContent className="text-center p-6">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {locale === 'es' 
              ? '¿Listo para Comenzar su Recuperación?'
              : 'Ready to Start Your Recovery?'
            }
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            {locale === 'es'
              ? 'Encuentre la ubicación más conveniente y programe su consulta hoy mismo.'
              : 'Find your most convenient location and schedule your consultation today.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <HealthcareButton 
              size="lg"
              priority="high"
              icon={<Calendar className="w-5 h-5" />}
            >
              {locale === 'es' ? 'Programar en Línea' : 'Schedule Online'}
            </HealthcareButton>
            <HealthcareButton 
              variant="outline"
              size="lg"
              icon={<Phone className="w-5 h-5" />}
            >
              {locale === 'es' ? 'Llamar Ahora' : 'Call Now'}
            </HealthcareButton>
          </div>
        </div>
      </section>
    </div>
  )
}