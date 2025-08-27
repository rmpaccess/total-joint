import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Car, Stethoscope, Building, Users, Navigation } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface PlanoLocationPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PlanoLocationPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas Ortopédicos en Plano | Centro de Reemplazo Articular'
    : 'Plano Orthopedic Specialists | Joint Replacement Center'
    
  const description = locale === 'es'
    ? 'Clínica ortopédica en Plano con especialistas en reemplazo de rodilla, cadera y hombro. Cirugía robótica, imaging avanzado y fisioterapia.'
    : 'Plano orthopedic clinic with knee, hip and shoulder replacement specialists. Robotic surgery, advanced imaging and physical therapy.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'ortopedista Plano, reemplazo rodilla Plano, reemplazo cadera Plano, cirugía robótica Plano, especialista articulaciones Plano'
      : 'Plano orthopedic, knee replacement Plano, hip replacement Plano, robotic surgery Plano, joint specialist Plano',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function PlanoLocationPage({ params }: PlanoLocationPageProps) {
  const { locale } = await params

  const locationDetails = {
    name: locale === 'es' ? 'Centro Ortopédico de Plano' : 'Plano Orthopedic Center',
    address: '5680 Frisco Square Boulevard, Suite 2400',
    city: 'Plano, TX 75034',
    phone: '(469) 555-0200',
    fax: '(469) 555-0201',
    hours: {
      weekdays: '7:00 AM - 6:00 PM',
      saturday: '8:00 AM - 1:00 PM',
      sunday: locale === 'es' ? 'Cerrado' : 'Closed'
    }
  }

  const services = [
    {
      category: locale === 'es' ? 'Cirugía Robótica' : 'Robotic Surgery',
      icon: <Activity className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['MAKO SmartRobotics™', 'ROSA® Knee System', 'Reemplazo parcial de rodilla', 'Revisión robótica']
        : ['MAKO SmartRobotics™', 'ROSA® Knee System', 'Partial knee replacement', 'Robotic revision'],
      specialty: locale === 'es' ? 'Centro de Robótica' : 'Robotics Center'
    },
    {
      category: locale === 'es' ? 'Centro de Cadera' : 'Hip Center',
      icon: <Building className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['Abordaje anterior', 'Reemplazo total de cadera', 'Revisión de cadera', 'Cirugía de preservación']
        : ['Anterior approach', 'Total hip replacement', 'Hip revision', 'Hip preservation surgery'],
      specialty: locale === 'es' ? 'Abordaje Anterior Especializado' : 'Anterior Approach Specialized'
    },
    {
      category: locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine',
      icon: <Users className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['Reparación ACL', 'Cirugía de hombro', 'Inyecciones PRP', 'Rehabilitación deportiva']
        : ['ACL repair', 'Shoulder surgery', 'PRP injections', 'Sports rehabilitation'],
      specialty: locale === 'es' ? 'Centro de Atletas' : 'Athletes Center'
    },
    {
      category: locale === 'es' ? 'Cirugía Ambulatoria' : 'Outpatient Surgery',
      icon: <Stethoscope className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['Protocolos ERAS', 'Mismo día alta', 'Manejo dolor multimodal', 'Recuperación rápida']
        : ['ERAS protocols', 'Same-day discharge', 'Multimodal pain management', 'Rapid recovery'],
      specialty: locale === 'es' ? 'Centro ERAS Certificado' : 'ERAS Certified Center'
    }
  ]

  const providers = [
    {
      name: 'Dr. James Thompson, MD',
      title: locale === 'es' ? 'Director, Cirugía Robótica' : 'Director, Robotic Surgery',
      credentials: locale === 'es' ? 'Fellowship Reconstrucción Articular' : 'Joint Reconstruction Fellowship',
      specialties: locale === 'es'
        ? ['MAKO SmartRobotics', 'Reemplazo complejo', 'Cirugía de revisión']
        : ['MAKO SmartRobotics', 'Complex replacement', 'Revision surgery'],
      experience: locale === 'es' ? '18+ años experiencia' : '18+ years experience',
      languages: locale === 'es' ? 'Inglés' : 'English'
    },
    {
      name: 'Dr. Maria Gonzalez, MD',
      title: locale === 'es' ? 'Especialista en Abordaje Anterior' : 'Anterior Approach Specialist',
      credentials: locale === 'es' ? 'Cirugía Mínimamente Invasiva' : 'Minimally Invasive Surgery',
      specialties: locale === 'es'
        ? ['Abordaje anterior cadera', 'Cirugía ambulatoria', 'ERAS protocols']
        : ['Anterior hip approach', 'Outpatient surgery', 'ERAS protocols'],
      experience: locale === 'es' ? '14+ años experiencia' : '14+ years experience',
      languages: locale === 'es' ? 'Inglés, Español' : 'English, Spanish'
    },
    {
      name: 'Dr. David Park, MD',
      title: locale === 'es' ? 'Especialista en Medicina Deportiva' : 'Sports Medicine Specialist',
      credentials: locale === 'es' ? 'Fellowship Medicina Deportiva' : 'Sports Medicine Fellowship',
      specialties: locale === 'es'
        ? ['Cirugía artroscópica', 'Reparación ACL', 'Medicina regenerativa']
        : ['Arthroscopic surgery', 'ACL repair', 'Regenerative medicine'],
      experience: locale === 'es' ? '10+ años experiencia' : '10+ years experience',
      languages: locale === 'es' ? 'Inglés, Coreano' : 'English, Korean'
    }
  ]

  const facilityHighlights = [
    {
      title: locale === 'es' ? 'Centro de Robótica MAKO' : 'MAKO Robotics Center',
      description: locale === 'es'
        ? 'Uno de los pocos centros en DFW con tecnología MAKO SmartRobotics para precisión quirúrgica superior'
        : 'One of the few centers in DFW with MAKO SmartRobotics technology for superior surgical precision',
      stats: locale === 'es' ? '500+ procedimientos robóticos' : '500+ robotic procedures'
    },
    {
      title: locale === 'es' ? 'Programa ERAS Certificado' : 'Certified ERAS Program',
      description: locale === 'es'
        ? 'Protocolos de recuperación acelerada que permiten alta el mismo día para pacientes seleccionados'
        : 'Enhanced recovery protocols allowing same-day discharge for selected patients',
      stats: locale === 'es' ? '95% satisfacción del paciente' : '95% patient satisfaction'
    },
    {
      title: locale === 'es' ? 'Imaging de Vanguardia' : 'State-of-Art Imaging',
      description: locale === 'es'
        ? 'MRI 3T de alta resolución y CT scan para diagnóstico preciso y planificación quirúrgica'
        : 'High-resolution 3T MRI and CT scan for precise diagnosis and surgical planning',
      stats: locale === 'es' ? 'Resultados en <24 horas' : 'Results in <24 hours'
    }
  ]

  const communityConnections = [
    {
      organization: 'Plano ISD Athletics',
      relationship: locale === 'es' ? 'Medicina deportiva oficial' : 'Official sports medicine',
      services: locale === 'es' ? 'Cobertura eventos, evaluaciones' : 'Event coverage, evaluations'
    },
    {
      organization: 'FC Dallas',
      relationship: locale === 'es' ? 'Consultor médico' : 'Medical consultant',
      services: locale === 'es' ? 'Evaluación jugadores, cirugía' : 'Player evaluation, surgery'
    },
    {
      organization: 'Plano Senior Center',
      relationship: locale === 'es' ? 'Programas de bienestar' : 'Wellness programs',
      services: locale === 'es' ? 'Clases educativas, screening' : 'Educational classes, screening'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {locationDetails.name}
              </h1>
              <p className="text-xl text-green-100 mb-8">
                {locale === 'es'
                  ? 'Centro de excelencia en cirugía robótica y reemplazo articular en el corazón de Plano'
                  : 'Center of excellence in robotic surgery and joint replacement in the heart of Plano'
                }
              </p>
              <div className="space-y-4 text-lg">
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 mr-3 text-green-300" />
                  <div>
                    <p>{locationDetails.address}</p>
                    <p>{locationDetails.city}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-3 text-green-300" />
                  <p>{locationDetails.phone}</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <HealthcareButton 
                  size="lg"
                  icon={<Calendar className="w-5 h-5" />}
                  priority="high"
                >
                  {locale === 'es' ? 'Consulta Robótica' : 'Robotic Consultation'}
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
            
            <div className="space-y-6">
              {facilityHighlights.map((highlight, index) => (
                <Card key={index} className="bg-white/95 backdrop-blur">
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{highlight.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{highlight.description}</p>
                    <p className="text-green-600 font-medium text-sm">{highlight.stats}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Servicios Especializados' : 'Specialized Services'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Centro líder en DFW para cirugía robótica, abordaje anterior y protocolos ERAS.'
                : 'Leading DFW center for robotic surgery, anterior approach and ERAS protocols.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} variant="medical" className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4 text-green-600">
                    {service.icon}
                  </div>
                  <CardTitle level={3}>{service.category}</CardTitle>
                  <p className="text-green-600 font-medium text-sm">{service.specialty}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.offerings.map((offering, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-center">
                        <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                        {offering}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Equipo de Expertos' : 'Expert Team'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Cirujanos ortopédicos líderes con subespecialización en técnicas avanzadas.'
                : 'Leading orthopedic surgeons with subspecialization in advanced techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {providers.map((provider, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <CardTitle level={2} className="text-lg">{provider.name}</CardTitle>
                  <p className="text-green-600 font-medium">{provider.title}</p>
                  <p className="text-gray-600 text-sm">{provider.credentials}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <p className="text-sm font-medium text-blue-600">{provider.experience}</p>
                    <p className="text-sm text-gray-500">{provider.languages}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2 text-center">
                      {locale === 'es' ? 'Especialidades:' : 'Specialties:'}
                    </h4>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {provider.specialties.map((specialty, idx) => (
                        <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Connections */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Conexiones Comunitarias' : 'Community Connections'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Orgullosos de servir a la comunidad de Plano con programas y asociaciones especiales.'
                : 'Proud to serve the Plano community with special programs and partnerships.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {communityConnections.map((connection, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <CardTitle level={3}>{connection.organization}</CardTitle>
                  <p className="text-green-600 font-medium">{connection.relationship}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{connection.services}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Hours and Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {locale === 'es' ? 'Horarios y Contacto' : 'Hours & Contact'}
              </h2>
              
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Horarios de Atención' : 'Office Hours'}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-900">
                          {locale === 'es' ? 'Lunes - Viernes' : 'Monday - Friday'}
                        </span>
                        <span className="text-gray-600">{locationDetails.hours.weekdays}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-900">
                          {locale === 'es' ? 'Sábado' : 'Saturday'}
                        </span>
                        <span className="text-gray-600">{locationDetails.hours.saturday}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-900">
                          {locale === 'es' ? 'Domingo' : 'Sunday'}
                        </span>
                        <span className="text-gray-600">{locationDetails.hours.sunday}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Contacto' : 'Contact'}
                    </h3>
                    <div className="space-y-2">
                      <p className="text-gray-600">
                        <strong>{locale === 'es' ? 'Teléfono:' : 'Phone:'}</strong> {locationDetails.phone}
                      </p>
                      <p className="text-gray-600">
                        <strong>{locale === 'es' ? 'Fax:' : 'Fax:'}</strong> {locationDetails.fax}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {locale === 'es' ? 'Información de Ubicación' : 'Location Information'}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {locale === 'es' ? 'Dirección' : 'Address'}
                  </h3>
                  <p className="text-gray-600">
                    {locationDetails.address}<br />
                    {locationDetails.city}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {locale === 'es' ? 'Características' : 'Features'}
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      {locale === 'es' ? 'Estacionamiento gratuito' : 'Free parking'}
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      {locale === 'es' ? 'Accesible para discapacitados' : 'Handicap accessible'}
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      {locale === 'es' ? 'Quirófanos en el sitio' : 'On-site operating rooms'}
                    </li>
                    <li className="flex items-center text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                      {locale === 'es' ? 'Imaging de vanguardia' : 'State-of-art imaging'}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Booking */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Cita en Plano' : 'Schedule Your Plano Appointment'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Experimente la cirugía robótica de vanguardia y atención especializada'
                : 'Experience state-of-the-art robotic surgery and specialized care'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}