import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Car, Stethoscope, Building, Users, Navigation } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface DallasLocationPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: DallasLocationPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas Ortopédicos en Dallas | Reemplazo Articular y Cirugía'
    : 'Dallas Orthopedic Specialists | Joint Replacement & Surgery'
    
  const description = locale === 'es'
    ? 'Clínica ortopédica en Dallas con especialistas certificados. Reemplazo de rodilla, cadera, hombro. Imaging avanzado, fisioterapia y cirugía el mismo día.'
    : 'Dallas orthopedic clinic with board-certified specialists. Knee, hip, shoulder replacement. Advanced imaging, physical therapy and same-day surgery.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'ortopedista Dallas, reemplazo rodilla Dallas, reemplazo cadera Dallas, cirugía hombro Dallas, especialista articulaciones Dallas'
      : 'Dallas orthopedic, knee replacement Dallas, hip replacement Dallas, shoulder surgery Dallas, joint specialist Dallas',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function DallasLocationPage({ params }: DallasLocationPageProps) {
  const { locale } = await params

  const locationDetails = {
    name: locale === 'es' ? 'Centro Ortopédico de Dallas' : 'Dallas Orthopedic Center',
    address: '3500 Live Oak Street, Suite 300',
    city: 'Dallas, TX 75204',
    phone: '(214) 555-0100',
    fax: '(214) 555-0101',
    hours: {
      weekdays: '7:00 AM - 6:00 PM',
      saturday: '8:00 AM - 2:00 PM',
      sunday: locale === 'es' ? 'Cerrado' : 'Closed'
    },
    coordinates: {
      lat: 32.7767,
      lng: -96.7970
    }
  }

  const services = [
    {
      category: locale === 'es' ? 'Cirugía Articular' : 'Joint Surgery',
      icon: <Activity className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['Reemplazo total de rodilla', 'Reemplazo total de cadera', 'Cirugía de hombro', 'Artroscopia avanzada']
        : ['Total knee replacement', 'Total hip replacement', 'Shoulder surgery', 'Advanced arthroscopy'],
      specialty: locale === 'es' ? 'Centro de Excelencia' : 'Center of Excellence'
    },
    {
      category: locale === 'es' ? 'Imaging Avanzado' : 'Advanced Imaging',
      icon: <Building className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['MRI de 3 Tesla', 'CT scan de alta resolución', 'Radiografías digitales', 'Ultrasonido musculoesquelético']
        : ['3 Tesla MRI', 'High-resolution CT scan', 'Digital X-rays', 'Musculoskeletal ultrasound'],
      specialty: locale === 'es' ? 'Resultados mismo día' : 'Same-day results'
    },
    {
      category: locale === 'es' ? 'Fisioterapia' : 'Physical Therapy',
      icon: <Users className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['Rehabilitación postoperatoria', 'Terapia deportiva', 'Tratamiento del dolor', 'Programas de acondicionamiento']
        : ['Post-operative rehabilitation', 'Sports therapy', 'Pain management', 'Conditioning programs'],
      specialty: locale === 'es' ? 'Terapeutas certificados' : 'Certified therapists'
    },
    {
      category: locale === 'es' ? 'Clínica de Urgencias' : 'Urgent Care Clinic',
      icon: <Stethoscope className="w-8 h-8" />,
      offerings: locale === 'es'
        ? ['Lesiones agudas', 'Evaluación mismo día', 'Inyecciones de urgencia', 'Manejo del dolor']
        : ['Acute injuries', 'Same-day evaluation', 'Urgent injections', 'Pain management'],
      specialty: locale === 'es' ? 'Sin cita necesaria' : 'No appointment needed'
    }
  ]

  const providers = [
    {
      name: 'Dr. Michael Rodriguez, MD',
      title: locale === 'es' ? 'Especialista en Rodilla y Cadera' : 'Knee & Hip Specialist',
      credentials: locale === 'es' ? 'Certificado por la Junta Americana' : 'American Board Certified',
      specialties: locale === 'es'
        ? ['Reemplazo robótico', 'Abordaje anterior', 'Cirugía de revisión']
        : ['Robotic replacement', 'Anterior approach', 'Revision surgery'],
      experience: locale === 'es' ? '15+ años experiencia' : '15+ years experience',
      languages: locale === 'es' ? 'Inglés, Español' : 'English, Spanish'
    },
    {
      name: 'Dr. Sarah Kim, MD',
      title: locale === 'es' ? 'Especialista en Hombro' : 'Shoulder Specialist',
      credentials: locale === 'es' ? 'Fellowship en Medicina Deportiva' : 'Sports Medicine Fellowship',
      specialties: locale === 'es'
        ? ['Cirugía artroscópica', 'Medicina deportiva', 'Reparación de manguito rotador']
        : ['Arthroscopic surgery', 'Sports medicine', 'Rotator cuff repair'],
      experience: locale === 'es' ? '12+ años experiencia' : '12+ years experience',
      languages: locale === 'es' ? 'Inglés, Coreano' : 'English, Korean'
    }
  ]

  const facilityFeatures = [
    {
      feature: locale === 'es' ? 'Estacionamiento Gratuito' : 'Free Parking',
      description: locale === 'es'
        ? 'Estacionamiento amplio y gratuito con espacios para discapacitados'
        : 'Ample free parking with handicap accessible spaces',
      icon: <Car className="w-6 h-6" />
    },
    {
      feature: locale === 'es' ? 'Accesible para Discapacitados' : 'Handicap Accessible',
      description: locale === 'es'
        ? 'Instalaciones completamente accesibles con elevadores y rampas'
        : 'Fully accessible facility with elevators and ramps',
      icon: <Building className="w-6 h-6" />
    },
    {
      feature: locale === 'es' ? 'Transporte Público' : 'Public Transportation',
      description: locale === 'es'
        ? 'Acceso conveniente al transporte público DART'
        : 'Convenient access to DART public transportation',
      icon: <Navigation className="w-6 h-6" />
    },
    {
      feature: locale === 'es' ? 'Centro Quirúrgico' : 'Surgical Center',
      description: locale === 'es'
        ? 'Quirófanos en el sitio para procedimientos ambulatorios'
        : 'On-site operating rooms for outpatient procedures',
      icon: <Activity className="w-6 h-6" />
    }
  ]

  const nearbyLandmarks = [
    { name: 'Baylor University Medical Center', distance: '0.5 millas' },
    { name: 'Deep Ellum', distance: '1.2 millas' },
    { name: 'Dallas Farmer\'s Market', distance: '0.8 millas' },
    { name: 'Downtown Dallas', distance: '2.1 millas' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                {locationDetails.name}
              </h1>
              <div className="space-y-4 text-lg">
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 mr-3 text-blue-300" />
                  <div>
                    <p>{locationDetails.address}</p>
                    <p>{locationDetails.city}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 mr-3 text-blue-300" />
                  <p>{locationDetails.phone}</p>
                </div>
                <div className="flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-blue-300" />
                  <div>
                    <p>{locale === 'es' ? 'Lun-Vie:' : 'Mon-Fri:'} {locationDetails.hours.weekdays}</p>
                    <p>{locale === 'es' ? 'Sábado:' : 'Saturday:'} {locationDetails.hours.saturday}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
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
                  {locale === 'es' ? 'Llamar Ahora' : 'Call Now'}
                </HealthcareButton>
              </div>
            </div>
            
            {/* Map Placeholder */}
            <div className="bg-white rounded-lg p-4 shadow-lg">
              <div className="bg-gray-200 h-80 rounded flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-12 h-12 mx-auto mb-4" />
                  <p className="font-medium">
                    {locale === 'es' ? 'Mapa Interactivo' : 'Interactive Map'}
                  </p>
                  <p className="text-sm">
                    {locale === 'es' ? 'Ubicación en el corazón de Dallas' : 'Location in the heart of Dallas'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Servicios Disponibles' : 'Available Services'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Centro integral de ortopedia con todos los servicios bajo un mismo techo.'
                : 'Comprehensive orthopedic center with all services under one roof.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} variant="medical" className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-center mb-4 text-blue-600">
                    {service.icon}
                  </div>
                  <CardTitle level={3}>{service.category}</CardTitle>
                  <p className="text-blue-600 font-medium text-sm">{service.specialty}</p>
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

      {/* Providers Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Nuestros Especialistas' : 'Our Specialists'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Cirujanos ortopédicos certificados con experiencia extensa en cirugía articular.'
                : 'Board-certified orthopedic surgeons with extensive experience in joint surgery.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {providers.map((provider, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle level={2}>{provider.name}</CardTitle>
                      <p className="text-blue-600 font-medium">{provider.title}</p>
                      <p className="text-gray-600 text-sm">{provider.credentials}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-600">{provider.experience}</p>
                      <p className="text-sm text-gray-500">{provider.languages}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">
                      {locale === 'es' ? 'Especialidades:' : 'Specialties:'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {provider.specialties.map((specialty, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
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

      {/* Facility Features */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Características de la Instalación' : 'Facility Features'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Instalaciones modernas diseñadas para su comodidad y conveniencia.'
                : 'Modern facilities designed for your comfort and convenience.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilityFeatures.map((feature, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6">
                <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg text-blue-600">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.feature}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Directions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {locale === 'es' ? 'Ubicación y Direcciones' : 'Location & Directions'}
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {locale === 'es' ? 'Dirección Completa' : 'Full Address'}
                  </h3>
                  <p className="text-gray-600">
                    {locationDetails.address}<br />
                    {locationDetails.city}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {locale === 'es' ? 'Puntos de Referencia Cercanos' : 'Nearby Landmarks'}
                  </h3>
                  <ul className="space-y-2">
                    {nearbyLandmarks.map((landmark, index) => (
                      <li key={index} className="flex justify-between text-gray-600">
                        <span>{landmark.name}</span>
                        <span>{landmark.distance}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {locale === 'es' ? 'Instrucciones de Estacionamiento' : 'Parking Instructions'}
                  </h3>
                  <p className="text-gray-600">
                    {locale === 'es'
                      ? 'Estacionamiento gratuito disponible en el edificio. Entrada principal en Live Oak Street con espacios dedicados para pacientes.'
                      : 'Free parking available in building. Main entrance on Live Oak Street with dedicated patient spaces.'
                    }
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {locale === 'es' ? 'Horarios de Atención' : 'Office Hours'}
              </h2>
              
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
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
                  
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-gray-500 mb-4">
                      {locale === 'es'
                        ? 'Para urgencias fuera del horario, llame al número principal y será dirigido al médico de guardia.'
                        : 'For after-hours emergencies, call our main number and you will be directed to the on-call physician.'
                      }
                    </p>
                    <HealthcareButton 
                      size="sm" 
                      className="w-full"
                      icon={<Phone className="w-4 h-4" />}
                    >
                      {locationDetails.phone}
                    </HealthcareButton>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Cita en Dallas' : 'Schedule Your Dallas Appointment'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Reserve su consulta con nuestros especialistas ortopédicos en Dallas'
                : 'Book your consultation with our Dallas orthopedic specialists'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}