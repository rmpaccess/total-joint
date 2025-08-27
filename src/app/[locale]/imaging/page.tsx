import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, Eye, FileImage, Scan, Timer } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface ImagingPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ImagingPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Imaging Ortopédico Avanzado DFW | MRI, CT, Rayos-X'
    : 'Advanced Orthopedic Imaging DFW | MRI, CT, X-Ray'
    
  const description = locale === 'es'
    ? 'Servicios de imaging ortopédico avanzado en DFW. MRI 3T de alta resolución, CT scan, rayos-X digitales y ultrasonido musculoesquelético. Resultados rápidos.'
    : 'Advanced orthopedic imaging services in DFW. High-resolution 3T MRI, CT scans, digital X-rays and musculoskeletal ultrasound. Fast results.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'MRI Dallas, CT scan ortopédico, rayos-X digitales, ultrasonido musculoesquelético, imaging diagnóstico Dallas'
      : 'MRI Dallas, orthopedic CT scan, digital X-rays, musculoskeletal ultrasound, diagnostic imaging Dallas',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function ImagingPage({ params }: ImagingPageProps) {
  const { locale } = await params

  const imagingServices = [
    {
      service: locale === 'es' ? 'Resonancia Magnética (MRI) 3T' : 'Magnetic Resonance Imaging (MRI) 3T',
      icon: <Scan className="w-8 h-8" />,
      description: locale === 'es'
        ? 'MRI de 3 Tesla de alta resolución para imágenes detalladas de tejidos blandos'
        : 'High-resolution 3 Tesla MRI for detailed soft tissue imaging',
      capabilities: locale === 'es'
        ? ['Articulaciones completas', 'Ligamentos y tendones', 'Cartílago articular', 'Médula espinal', 'Tumores de tejidos blandos']
        : ['Complete joints', 'Ligaments and tendons', 'Articular cartilage', 'Spinal cord', 'Soft tissue tumors'],
      advantages: locale === 'es'
        ? ['Resolución superior', 'Imágenes más rápidas', 'Menos claustrofobia', 'Sin radiación']
        : ['Superior resolution', 'Faster imaging', 'Less claustrophobic', 'No radiation'],
      duration: locale === 'es' ? '30-45 minutos' : '30-45 minutes',
      results: locale === 'es' ? '24-48 horas' : '24-48 hours',
      cost: '$800-1,200'
    },
    {
      service: locale === 'es' ? 'Tomografía Computarizada (CT)' : 'Computed Tomography (CT)',
      icon: <Eye className="w-8 h-8" />,
      description: locale === 'es'
        ? 'CT scan de alta resolución para imágenes detalladas de estructuras óseas'
        : 'High-resolution CT scan for detailed bone structure imaging',
      capabilities: locale === 'es'
        ? ['Fracturas complejas', 'Planificación quirúrgica', 'Artritis degenerativa', 'Tumores óseos', 'Anomalías espinales']
        : ['Complex fractures', 'Surgical planning', 'Degenerative arthritis', 'Bone tumors', 'Spinal abnormalities'],
      advantages: locale === 'es'
        ? ['Excelente detalle óseo', 'Rápido (5-10 min)', 'Reconstrucción 3D', 'Planificación robótica']
        : ['Excellent bone detail', 'Fast (5-10 min)', '3D reconstruction', 'Robotic planning'],
      duration: locale === 'es' ? '5-10 minutos' : '5-10 minutes',
      results: locale === 'es' ? '2-4 horas' : '2-4 hours',
      cost: '$400-600'
    },
    {
      service: locale === 'es' ? 'Rayos-X Digitales' : 'Digital X-Rays',
      icon: <FileImage className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Radiografías digitales de alta calidad con resultados inmediatos'
        : 'High-quality digital radiographs with immediate results',
      capabilities: locale === 'es'
        ? ['Fracturas agudas', 'Artritis', 'Deformidades', 'Seguimiento postoperatorio', 'Screening general']
        : ['Acute fractures', 'Arthritis', 'Deformities', 'Post-operative follow-up', 'General screening'],
      advantages: locale === 'es'
        ? ['Resultados inmediatos', 'Menor radiación', 'Imágenes digitales', 'Costo efectivo']
        : ['Immediate results', 'Lower radiation', 'Digital images', 'Cost effective'],
      duration: locale === 'es' ? '5-10 minutos' : '5-10 minutes',
      results: locale === 'es' ? 'Inmediato' : 'Immediate',
      cost: '$150-250'
    },
    {
      service: locale === 'es' ? 'Ultrasonido Musculoesquelético' : 'Musculoskeletal Ultrasound',
      icon: <Activity className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Ultrasonido especializado para evaluación dinámica de tejidos blandos'
        : 'Specialized ultrasound for dynamic soft tissue evaluation',
      capabilities: locale === 'es'
        ? ['Tendones y ligamentos', 'Bursas inflamadas', 'Quistes', 'Guía para inyecciones', 'Evaluación dinámica']
        : ['Tendons and ligaments', 'Inflamed bursae', 'Cysts', 'Injection guidance', 'Dynamic evaluation'],
      advantages: locale === 'es'
        ? ['Tiempo real', 'Sin radiación', 'Evaluación dinámica', 'Guía de procedimientos']
        : ['Real-time', 'No radiation', 'Dynamic evaluation', 'Procedure guidance'],
      duration: locale === 'es' ? '15-20 minutos' : '15-20 minutes',
      results: locale === 'es' ? 'Inmediato' : 'Immediate',
      cost: '$200-300'
    }
  ]

  const diagnosticCapabilities = [
    {
      category: locale === 'es' ? 'Lesiones Deportivas' : 'Sports Injuries',
      icon: '🏃‍♂️',
      conditions: locale === 'es'
        ? ['Desgarros de ACL/MCL', 'Lesiones de manguito rotador', 'Desgarros de menisco', 'Lesiones de labrum']
        : ['ACL/MCL tears', 'Rotator cuff injuries', 'Meniscus tears', 'Labral injuries'],
      bestImaging: 'MRI',
      accuracy: '95-98%'
    },
    {
      category: locale === 'es' ? 'Fracturas y Trauma' : 'Fractures & Trauma',
      icon: '🦴',
      conditions: locale === 'es'
        ? ['Fracturas agudas', 'Fracturas por estrés', 'Fracturas complejas', 'No unión']
        : ['Acute fractures', 'Stress fractures', 'Complex fractures', 'Non-union'],
      bestImaging: 'CT/X-Ray',
      accuracy: '99%+'
    },
    {
      category: locale === 'es' ? 'Artritis y Degeneración' : 'Arthritis & Degeneration',
      icon: '🔥',
      conditions: locale === 'es'
        ? ['Osteoartritis', 'Artritis reumatoide', 'Degeneración discal', 'Estenosis espinal']
        : ['Osteoarthritis', 'Rheumatoid arthritis', 'Disc degeneration', 'Spinal stenosis'],
      bestImaging: 'MRI/CT',
      accuracy: '90-95%'
    },
    {
      category: locale === 'es' ? 'Tumores y Masas' : 'Tumors & Masses',
      icon: '🔬',
      conditions: locale === 'es'
        ? ['Tumores óseos', 'Masas de tejido blando', 'Quistes', 'Lipomas']
        : ['Bone tumors', 'Soft tissue masses', 'Cysts', 'Lipomas'],
      bestImaging: 'MRI',
      accuracy: '85-90%'
    }
  ]

  const imagingWorkflow = [
    {
      step: '1',
      title: locale === 'es' ? 'Programación' : 'Scheduling',
      description: locale === 'es'
        ? 'Programe en línea o por teléfono. Mismo día disponible para urgencias.'
        : 'Schedule online or by phone. Same-day available for emergencies.',
      duration: locale === 'es' ? '2-5 minutos' : '2-5 minutes'
    },
    {
      step: '2',
      title: locale === 'es' ? 'Pre-autorización' : 'Pre-authorization',
      description: locale === 'es'
        ? 'Verificamos beneficios de seguro y obtenemos autorizaciones necesarias.'
        : 'We verify insurance benefits and obtain necessary authorizations.',
      duration: locale === 'es' ? '24-48 horas' : '24-48 hours'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Preparación' : 'Preparation',
      description: locale === 'es'
        ? 'Instrucciones de preparación específicas enviadas antes de la cita.'
        : 'Specific preparation instructions sent before appointment.',
      duration: locale === 'es' ? 'Según estudio' : 'Study dependent'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Estudio' : 'Study',
      description: locale === 'es'
        ? 'Estudio de imaging realizado por tecnólogos certificados en ambiente cómodo.'
        : 'Imaging study performed by certified technologists in comfortable environment.',
      duration: locale === 'es' ? 'Variable' : 'Variable'
    },
    {
      step: '5',
      title: locale === 'es' ? 'Interpretación' : 'Interpretation',
      description: locale === 'es'
        ? 'Radiólogos especializados en musculoesquelético interpretan estudios.'
        : 'Musculoskeletal specialized radiologists interpret studies.',
      duration: locale === 'es' ? '2-24 horas' : '2-24 hours'
    },
    {
      step: '6',
      title: locale === 'es' ? 'Resultados' : 'Results',
      description: locale === 'es'
        ? 'Resultados entregados directamente a su médico con copias disponibles.'
        : 'Results delivered directly to your physician with copies available.',
      duration: locale === 'es' ? 'Inmediato' : 'Immediate'
    }
  ]

  const locationServices = [
    {
      location: 'Dallas Center',
      address: '3500 Live Oak Street',
      services: ['MRI 3T', 'CT', 'X-Ray', 'Ultrasound'],
      hours: locale === 'es' ? 'Lun-Vie: 7AM-7PM, Sáb: 8AM-4PM' : 'Mon-Fri: 7AM-7PM, Sat: 8AM-4PM',
      phone: '(214) 555-0200'
    },
    {
      location: 'Plano Center',
      address: '5680 Frisco Square Blvd',
      services: ['MRI 3T', 'CT', 'X-Ray'],
      hours: locale === 'es' ? 'Lun-Vie: 7AM-6PM, Sáb: 8AM-2PM' : 'Mon-Fri: 7AM-6PM, Sat: 8AM-2PM',
      phone: '(469) 555-0200'
    },
    {
      location: 'Fort Worth Center',
      address: '4500 Alliance Gateway Fwy',
      services: ['MRI', 'X-Ray', 'Ultrasound'],
      hours: locale === 'es' ? 'Lun-Vie: 8AM-6PM' : 'Mon-Fri: 8AM-6PM',
      phone: '(817) 555-0200'
    }
  ]

  const preparationGuidelines = [
    {
      study: 'MRI',
      preparation: locale === 'es'
        ? ['Remover todos los objetos metálicos', 'Informar sobre implantes', 'Ayuno no requerido (excepto con contraste)', 'Ropa cómoda sin metal']
        : ['Remove all metal objects', 'Report implants', 'No fasting required (except with contrast)', 'Comfortable clothing without metal'],
      contraindications: locale === 'es'
        ? ['Marcapasos', 'Clips aneurisma', 'Implantes cocleares', 'Fragmentos metálicos oculares']
        : ['Pacemakers', 'Aneurysm clips', 'Cochlear implants', 'Ocular metal fragments']
    },
    {
      study: 'CT',
      preparation: locale === 'es'
        ? ['Informar sobre alergias', 'Ayuno 4 horas si contraste', 'Medicamentos normales', 'Llegar 15 min antes']
        : ['Report allergies', '4 hour fast if contrast', 'Normal medications', 'Arrive 15 min early'],
      contraindications: locale === 'es'
        ? ['Alergia severa al contraste', 'Embarazo (relativo)', 'Función renal comprometida']
        : ['Severe contrast allergy', 'Pregnancy (relative)', 'Compromised kidney function']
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
                ? 'Imaging Ortopédico Avanzado'
                : 'Advanced Orthopedic Imaging'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Diagnóstico preciso con tecnología de imagen de vanguardia. MRI 3T, CT de alta resolución, rayos-X digitales y ultrasonido especializado para diagnósticos ortopédicos exactos.'
                : 'Precise diagnosis with state-of-the-art imaging technology. 3T MRI, high-resolution CT, digital X-rays and specialized ultrasound for accurate orthopedic diagnosis.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Programar Imaging' : 'Schedule Imaging'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0200' : 'Call (214) 555-0200'}
              </HealthcareButton>
            </div>
            
            {/* Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <Timer className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Resultados Rápidos' : 'Fast Results'}</p>
                <p className="text-sm text-blue-200">{locale === 'es' ? 'En horas, no días' : 'Hours, not days'}</p>
              </div>
              <div className="text-center">
                <Scan className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Tecnología 3T' : '3T Technology'}</p>
                <p className="text-sm text-blue-200">{locale === 'es' ? 'Máxima resolución' : 'Maximum resolution'}</p>
              </div>
              <div className="text-center">
                <Eye className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Radiólogos Expertos' : 'Expert Radiologists'}</p>
                <p className="text-sm text-blue-200">{locale === 'es' ? 'Especializados MSK' : 'MSK Specialized'}</p>
              </div>
              <div className="text-center">
                <MapPin className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Múltiples Ubicaciones' : 'Multiple Locations'}</p>
                <p className="text-sm text-blue-200">{locale === 'es' ? 'Conveniente para usted' : 'Convenient for you'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Imaging Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Servicios de Imaging Disponibles' : 'Available Imaging Services'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Tecnología de imagen completa para diagnóstico ortopédico preciso y planificación quirúrgica.'
                : 'Complete imaging technology for precise orthopedic diagnosis and surgical planning.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {imagingServices.map((service, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg text-blue-600 mr-4">
                      {service.icon}
                    </div>
                    <div>
                      <CardTitle level={2}>{service.service}</CardTitle>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-blue-600 font-medium">{service.duration}</span>
                        <span className="text-green-600 font-medium">{service.results}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600">{service.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Capacidades:' : 'Capabilities:'}
                    </h4>
                    <div className="grid grid-cols-1 gap-1">
                      {service.capabilities.map((capability, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-blue-600 mr-2 flex-shrink-0" />
                          {capability}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Ventajas:' : 'Advantages:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-1">
                      {service.advantages.map((advantage, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <Zap className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          {advantage}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t text-center">
                    <div className="text-2xl font-bold text-blue-600">{service.cost}</div>
                    <div className="text-sm text-gray-500">
                      {locale === 'es' ? 'Costo promedio (sin seguro)' : 'Average cost (without insurance)'}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Diagnostic Capabilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Capacidades Diagnósticas' : 'Diagnostic Capabilities'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Diagnóstico experto de una amplia gama de condiciones ortopédicas con alta precisión.'
                : 'Expert diagnosis of a wide range of orthopedic conditions with high accuracy.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {diagnosticCapabilities.map((capability, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-4">{capability.icon}</div>
                  <CardTitle level={3}>{capability.category}</CardTitle>
                  <div className="flex justify-center space-x-4 mt-2">
                    <span className="text-blue-600 font-medium text-sm">{capability.bestImaging}</span>
                    <span className="text-green-600 font-medium text-sm">{capability.accuracy}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {capability.conditions.map((condition, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                        <Target className="w-3 h-3 text-blue-500 mr-2" />
                        {condition}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Imaging Workflow */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Proceso de Imaging' : 'Imaging Process'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Un proceso eficiente diseñado para su conveniencia y resultados rápidos.'
                : 'An efficient process designed for your convenience and fast results.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {imagingWorkflow.map((step, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    {step.step}
                  </div>
                  <CardTitle level={3} className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  <div className="text-blue-600 font-medium text-sm">{step.duration}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ubicaciones de Imaging' : 'Imaging Locations'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Centros de imaging convenientemente ubicados en todo DFW.'
                : 'Conveniently located imaging centers throughout DFW.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {locationServices.map((location, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle level={2} className="flex items-center">
                    <MapPin className="w-6 h-6 mr-3 text-blue-600" />
                    {location.location}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {locale === 'es' ? 'Dirección:' : 'Address:'}
                    </h4>
                    <p className="text-gray-600">{location.address}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {locale === 'es' ? 'Servicios:' : 'Services:'}
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {location.services.map((service, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {locale === 'es' ? 'Horarios:' : 'Hours:'}
                    </h4>
                    <p className="text-gray-600 text-sm">{location.hours}</p>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <HealthcareButton 
                      size="sm"
                      className="w-full"
                      icon={<Phone className="w-4 h-4" />}
                    >
                      {location.phone}
                    </HealthcareButton>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Preparation Guidelines */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Preparación para Estudios' : 'Study Preparation'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Instrucciones importantes para prepararse para su estudio de imaging.'
                : 'Important instructions to prepare for your imaging study.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {preparationGuidelines.map((guide, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={2} className="flex items-center">
                    <FileImage className="w-6 h-6 mr-3 text-blue-600" />
                    {guide.study} - {locale === 'es' ? 'Preparación' : 'Preparation'}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Instrucciones de Preparación:' : 'Preparation Instructions:'}
                    </h4>
                    <ul className="space-y-2">
                      {guide.preparation.map((instruction, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                          {instruction}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Contraindicaciones:' : 'Contraindications:'}
                    </h4>
                    <ul className="space-y-2">
                      {guide.contraindications.map((contraindication, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <AlertCircle className="w-4 h-4 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                          {contraindication}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'es' ? 'Información Importante' : 'Important Information'}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    {locale === 'es'
                      ? '• Las instrucciones específicas se enviarán por email/SMS antes de su cita'
                      : '• Specific instructions will be sent by email/SMS before your appointment'}
                  </p>
                  <p>
                    {locale === 'es'
                      ? '• Llame si tiene preguntas sobre la preparación'
                      : '• Call if you have questions about preparation'}
                  </p>
                  <p>
                    {locale === 'es'
                      ? '• Traiga una lista de medicamentos actuales'
                      : '• Bring a list of current medications'}
                  </p>
                  <p>
                    {locale === 'es'
                      ? '• Llegue 15 minutos antes para registro'
                      : '• Arrive 15 minutes early for registration'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Scheduling Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Estudio de Imaging' : 'Schedule Your Imaging Study'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Obtenga el diagnóstico preciso que necesita con nuestra tecnología de imaging avanzada'
                : 'Get the precise diagnosis you need with our advanced imaging technology'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}