import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle, ConditionCard } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Heart, Zap } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'
import { TreatmentCarousel } from '@/components/ui/treatment-carousel'
import { PatientTestimonials } from '@/components/ui/patient-testimonials'
import { EducationalVideos } from '@/components/ui/educational-videos'
import { ProviderDirectory } from '@/components/ui/provider-directory'

interface HipPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HipPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas en Condiciones de Cadera en DFW | Artritis, Labrum, Reemplazo'
    : 'Hip Condition Specialists in DFW | Arthritis, Labral Tears, Replacement'
    
  const description = locale === 'es'
    ? 'Especialistas ortopédicos certificados en DFW para condiciones de cadera. Artritis, desgarros de labrum, impingement FAI, reemplazo de cadera. Enfoque anterior mínimamente invasivo.'
    : 'Board-certified orthopedic specialists in DFW for hip conditions. Arthritis, labral tears, FAI impingement, hip replacement. Minimally invasive anterior approach.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'dolor de cadera, artritis de cadera, desgarro labrum, impingement FAI, reemplazo de cadera, enfoque anterior, Dallas, Fort Worth'
      : 'hip pain, hip arthritis, labral tear, FAI impingement, hip replacement, anterior approach, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function HipConditionsPage({ params }: HipPageProps) {
  const { locale } = await params

  const hipConditions = [
    {
      condition: locale === 'es' ? 'Artritis de Cadera' : 'Hip Arthritis',
      icon: '🦴',
      symptoms: locale === 'es'
        ? ['Dolor en la ingle', 'Rigidez matutina', 'Dificultad al caminar', 'Dolor al subir escaleras']
        : ['Groin pain', 'Morning stiffness', 'Difficulty walking', 'Pain climbing stairs'],
      treatments: locale === 'es'
        ? ['Fisioterapia', 'Inyecciones', 'Control de peso', 'Reemplazo total de cadera']
        : ['Physical therapy', 'Injections', 'Weight management', 'Total hip replacement']
    },
    {
      condition: locale === 'es' ? 'Desgarro del Labrum / FAI' : 'Labral Tear / FAI',
      icon: '🎯',
      symptoms: locale === 'es'
        ? ['Dolor profundo en la ingle', 'Atrapamiento', 'Rigidez', 'Dolor con rotación']
        : ['Deep groin pain', 'Catching sensation', 'Stiffness', 'Pain with rotation'],
      treatments: locale === 'es'
        ? ['Terapia conservadora', 'Artroscopia de cadera', 'Reparación del labrum', 'Osteoplastia']
        : ['Conservative therapy', 'Hip arthroscopy', 'Labral repair', 'Osteoplasty']
    },
    {
      condition: locale === 'es' ? 'Bursitis de Cadera' : 'Hip Bursitis',
      icon: '🔥',
      symptoms: locale === 'es'
        ? ['Dolor lateral de cadera', 'Sensibilidad', 'Dolor nocturno', 'Dolor al acostarse del lado afectado']
        : ['Lateral hip pain', 'Tenderness', 'Night pain', 'Pain lying on affected side'],
      treatments: locale === 'es'
        ? ['Reposo y hielo', 'Fisioterapia', 'Inyecciones de cortisona', 'Liberación de banda IT']
        : ['Rest and ice', 'Physical therapy', 'Cortisone injections', 'IT band release']
    },
    {
      condition: locale === 'es' ? 'Tendinopatía de Cadera' : 'Hip Tendinopathy',
      icon: '🔗',
      symptoms: locale === 'es'
        ? ['Dolor con actividad', 'Rigidez', 'Debilidad', 'Dolor al estirar']
        : ['Pain with activity', 'Stiffness', 'Weakness', 'Pain when stretching'],
      treatments: locale === 'es'
        ? ['Terapia excéntrica', 'Ondas de choque', 'Inyecciones PRP', 'Modificación de actividad']
        : ['Eccentric therapy', 'Shockwave therapy', 'PRP injections', 'Activity modification']
    },
    {
      condition: locale === 'es' ? 'Necrosis Avascular' : 'Avascular Necrosis',
      icon: '⚠️',
      symptoms: locale === 'es'
        ? ['Dolor profundo en la cadera', 'Dolor que empeora', 'Rigidez', 'Cojera']
        : ['Deep hip pain', 'Worsening pain', 'Stiffness', 'Limping'],
      treatments: locale === 'es'
        ? ['Medicamentos', 'Descompresión del núcleo', 'Injerto óseo', 'Reemplazo de cadera']
        : ['Medications', 'Core decompression', 'Bone grafting', 'Hip replacement']
    },
    {
      condition: locale === 'es' ? 'Fractura de Cadera' : 'Hip Fracture',
      icon: '💥',
      symptoms: locale === 'es'
        ? ['Dolor severo', 'Incapacidad para caminar', 'Pierna acortada', 'Deformidad']
        : ['Severe pain', 'Inability to walk', 'Shortened leg', 'Deformity'],
      treatments: locale === 'es'
        ? ['Cirugía de urgencia', 'Fijación interna', 'Hemiartroplastia', 'Rehabilitación']
        : ['Emergency surgery', 'Internal fixation', 'Hemiarthroplasty', 'Rehabilitation']
    }
  ]

  const treatmentOptions = [
    {
      title: locale === 'es' ? 'Reemplazo Total de Cadera' : 'Total Hip Replacement',
      description: locale === 'es'
        ? 'Procedimiento para reemplazar la articulación completa de la cadera con implantes avanzados cuando la artritis severa causa dolor debilitante.'
        : 'Procedure to replace the entire hip joint with advanced implants when severe arthritis causes debilitating pain.',
      duration: locale === 'es' ? '1-2 horas' : '1-2 hours',
      recovery: locale === 'es' ? '3-6 meses' : '3-6 months',
      success_rate: '95-98%',
      icon: '🏥',
      indications: locale === 'es'
        ? ['Artritis severa de cadera', 'Necrosis avascular', 'Fracturas complejas', 'Dolor que limita actividades']
        : ['Severe hip arthritis', 'Avascular necrosis', 'Complex fractures', 'Pain limiting activities'],
      benefits: locale === 'es'
        ? ['Eliminación del dolor', 'Mejora del movimiento', 'Regreso a actividades', 'Implantes duraderos']
        : ['Pain elimination', 'Improved mobility', 'Return to activities', 'Durable implants'],
      process: locale === 'es'
        ? ['Evaluación preoperatoria', 'Cirugía con enfoque anterior', 'Fisioterapia inmediata', 'Seguimiento completo']
        : ['Preoperative evaluation', 'Surgery with anterior approach', 'Immediate physical therapy', 'Complete follow-up']
    },
    {
      title: locale === 'es' ? 'Artroscopia de Cadera' : 'Hip Arthroscopy',
      description: locale === 'es'
        ? 'Cirugía mínimamente invasiva para tratar problemas dentro de la articulación usando pequeñas incisiones.'
        : 'Minimally invasive surgery to treat problems inside the joint using small incisions.',
      duration: locale === 'es' ? '1-3 horas' : '1-3 hours',
      recovery: locale === 'es' ? '2-4 meses' : '2-4 months',
      success_rate: '85-95%',
      icon: '🔬',
      indications: locale === 'es'
        ? ['Impingement FAI', 'Desgarros del labrum', 'Cuerpos sueltos', 'Sinovitis']
        : ['FAI impingement', 'Labral tears', 'Loose bodies', 'Synovitis'],
      benefits: locale === 'es'
        ? ['Incisiones pequeñas', 'Menos dolor', 'Recuperación rápida', 'Menor riesgo']
        : ['Small incisions', 'Less pain', 'Faster recovery', 'Lower risk'],
      process: locale === 'es'
        ? ['Anestesia general', 'Reparación artroscópica', 'Terapia dirigida', 'Retorno gradual']
        : ['General anesthesia', 'Arthroscopic repair', 'Targeted therapy', 'Gradual return']
    }
  ]

  const testimonials = [
    {
      name: 'Maria González',
      age: 68,
      location: 'Dallas, TX',
      condition: locale === 'es' ? 'Artritis severa de cadera' : 'Severe hip arthritis',
      treatment: locale === 'es' ? 'Reemplazo total de cadera' : 'Total hip replacement',
      surgeon: 'Rodriguez',
      date: 'Marzo 2024',
      rating: 5,
      quote: locale === 'es'
        ? 'Después de años de dolor, finalmente puedo caminar sin molestias. El enfoque anterior fue increíble.'
        : 'After years of pain, I can finally walk without discomfort. The anterior approach was amazing.',
      outcome: locale === 'es'
        ? 'Regresó a caminar diariamente sin dolor'
        : 'Returned to daily walking pain-free',
      timeframe: locale === 'es' ? '4 meses' : '4 months'
    }
  ]

  const videos = [
    {
      id: '1',
      title: locale === 'es' ? 'Anatomía de la Cadera' : 'Hip Anatomy',
      description: locale === 'es' ? 'Comprenda la estructura de la cadera' : 'Understand hip structure',
      duration: '8:45',
      thumbnail: '/images/hip-anatomy.jpg',
      category: 'anatomy',
      surgeon: 'Rodriguez',
      views: '15.2K',
      featured: true
    }
  ]

  const providers = [
    {
      id: '1',
      name: 'Maria Rodriguez',
      title: locale === 'es' ? 'Cirujana Ortopédica de Cadera' : 'Hip Orthopedic Surgeon',
      specialty: locale === 'es' ? 'Ortopedia' : 'Orthopedics',
      sub_specialties: [
        locale === 'es' ? 'Cirugía de Cadera' : 'Hip Surgery',
        locale === 'es' ? 'Reemplazo Articular' : 'Joint Replacement'
      ],
      education: ['MD - UT Southwestern', 'Fellowship - Hospital for Special Surgery'],
      certifications: [locale === 'es' ? 'Certificada por la Junta' : 'Board Certified'],
      experience_years: 15,
      languages: ['English', 'Spanish'],
      locations: [{
        name: 'Dallas Medical Center',
        address: '123 Medical Drive, Dallas, TX 75201',
        phone: '(214) 555-0101'
      }],
      bio: locale === 'es'
        ? 'Especialista en cirugía de cadera con más de 15 años de experiencia.'
        : 'Hip surgery specialist with over 15 years of experience.',
      procedures: [locale === 'es' ? 'Reemplazo de Cadera' : 'Hip Replacement'],
      rating: 4.9,
      total_reviews: 234,
      availability: 'same-week' as const,
      insurance_accepted: ['Blue Cross', 'Aetna']
    }
  ]

  const treatmentApproach = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Integral' : 'Comprehensive Assessment',
      description: locale === 'es'
        ? 'Examen físico detallado, análisis de la marcha, y estudios de imagen especializados'
        : 'Detailed physical exam, gait analysis, and specialized imaging studies'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Tratamiento Conservador' : 'Conservative Treatment',
      description: locale === 'es'
        ? 'Fisioterapia especializada, control de peso, modificación de actividades'
        : 'Specialized physical therapy, weight management, activity modification'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Intervenciones Mínimas' : 'Minimally Invasive Interventions', 
      description: locale === 'es'
        ? 'Inyecciones guiadas, artroscopia de cadera, terapias regenerativas'
        : 'Guided injections, hip arthroscopy, regenerative therapies'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Cirugía Avanzada' : 'Advanced Surgery',
      description: locale === 'es'
        ? 'Reemplazo total de cadera con enfoque anterior, cirugía robótica'
        : 'Total hip replacement with anterior approach, robotic-assisted surgery'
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
                ? 'Especialistas en Condiciones de Cadera'
                : 'Hip Condition Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención experta para todas las condiciones de cadera en DFW. Desde artritis hasta lesiones complejas, ofrecemos el enfoque anterior mínimamente invasivo para una recuperación más rápida.'
                : 'Expert care for all hip conditions across DFW. From arthritis to complex injuries, we offer the minimally invasive anterior approach for faster recovery.'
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
              <HealthcareButton 
                variant="urgent"
                size="lg"
                icon={<Clock className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Clínica Urgente' : 'Urgent Clinic'}
              </HealthcareButton>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex justify-center items-center space-x-8 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Enfoque Anterior' : 'Anterior Approach'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Recuperación Rápida' : 'Rapid Recovery'}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Cirugía Robótica' : 'Robotic Surgery'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hip Conditions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Condiciones de Cadera que Tratamos' : 'Hip Conditions We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros especialistas en cadera tratan una amplia gama de condiciones utilizando las técnicas más avanzadas y menos invasivas disponibles.'
                : 'Our hip specialists treat a comprehensive range of hip conditions using the most advanced and least invasive techniques available.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hipConditions.map((condition, index) => (
              <ConditionCard
                key={index}
                condition={condition.condition}
                icon={condition.icon}
                symptoms={condition.symptoms}
                treatments={condition.treatments}
                className="cursor-pointer hover:scale-[1.02]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Anterior Approach Highlight */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Enfoque Anterior: La Diferencia DFW Joint' : 'Anterior Approach: The DFW Joint Difference'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              {locale === 'es'
                ? 'Utilizamos el enfoque anterior mínimamente invasivo para el reemplazo de cadera, ofreciendo ventajas significativas sobre las técnicas tradicionales.'
                : 'We use the minimally invasive anterior approach for hip replacement, offering significant advantages over traditional techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: locale === 'es' ? 'Sin Corte de Músculo' : 'No Muscle Cutting',
                description: locale === 'es' ? 'Preserva la fuerza muscular' : 'Preserves muscle strength',
                icon: '💪'
              },
              {
                title: locale === 'es' ? 'Recuperación Más Rápida' : 'Faster Recovery',
                description: locale === 'es' ? 'Regreso más rápido a actividades' : 'Quicker return to activities',
                icon: '⚡'
              },
              {
                title: locale === 'es' ? 'Menor Riesgo' : 'Lower Risk',
                description: locale === 'es' ? 'Menor riesgo de dislocación' : 'Lower dislocation risk',
                icon: '🛡️'
              },
              {
                title: locale === 'es' ? 'Mejor Función' : 'Better Function',
                description: locale === 'es' ? 'Marcha más natural inmediata' : 'More natural gait immediately',
                icon: '🚶'
              }
            ].map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Options Carousel */}
      <TreatmentCarousel 
        treatments={treatmentOptions}
        locale={locale}
        specialty={locale === 'es' ? 'Cadera' : 'Hip'}
      />

      {/* Treatment Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Nuestro Enfoque de Tratamiento' : 'Our Treatment Approach'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Seguimos un enfoque conservador primero, progresando a intervenciones mínimamente invasivas cuando es necesario.'
                : 'We follow a conservative-first approach, progressing to minimally invasive interventions when necessary.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {treatmentApproach.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to See a Specialist */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {locale === 'es' ? '¿Cuándo Ver a un Especialista en Cadera?' : 'When to See a Hip Specialist?'}
              </h2>
              <div className="space-y-4">
                {[
                  locale === 'es' ? 'Dolor persistente en la ingle o cadera' : 'Persistent groin or hip pain',
                  locale === 'es' ? 'Rigidez matutina que dura más de 30 minutos' : 'Morning stiffness lasting over 30 minutes', 
                  locale === 'es' ? 'Dificultad para caminar o cojear' : 'Difficulty walking or limping',
                  locale === 'es' ? 'Dolor que interfiere con el sueño' : 'Pain that interferes with sleep',
                  locale === 'es' ? 'Limitación en actividades diarias' : 'Limitation in daily activities',
                  locale === 'es' ? 'Sensación de atrapamiento o bloqueo' : 'Catching or locking sensation'
                ].map((symptom, index) => (
                  <div key={index} className="flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{symptom}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card variant="medical">
              <CardHeader>
                <CardTitle>
                  {locale === 'es' ? 'Evaluación Avanzada' : 'Advanced Evaluation'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es'
                    ? 'Utilizamos la última tecnología en diagnóstico para evaluar con precisión las condiciones de cadera.'
                    : 'We use the latest diagnostic technology to accurately assess hip conditions.'
                  }
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Análisis de la marcha' : 'Gait analysis'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Imágenes 3D avanzadas' : 'Advanced 3D imaging'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Planificación quirúrgica personalizada' : 'Personalized surgical planning'}
                    </span>
                  </div>
                </div>
                <HealthcareButton
                  className="w-full mt-4"
                  icon={<Calendar className="w-4 h-4" />}
                  priority="high"
                >
                  {locale === 'es' ? 'Programar Evaluación' : 'Schedule Evaluation'}
                </HealthcareButton>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <PatientTestimonials 
        testimonials={testimonials}
        locale={locale}
        specialty={locale === 'es' ? 'Cadera' : 'Hip'}
      />

      {/* Educational Videos */}
      <EducationalVideos 
        videos={videos}
        locale={locale}
        specialty={locale === 'es' ? 'Cadera' : 'Hip'}
      />

      {/* Provider Directory */}
      <ProviderDirectory 
        providers={providers}
        locale={locale}
        specialty={locale === 'es' ? 'Cadera' : 'Hip'}
      />

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-6">
            {[
              {
                question: locale === 'es' 
                  ? '¿Qué es el enfoque anterior para reemplazo de cadera?' 
                  : 'What is the anterior approach for hip replacement?',
                answer: locale === 'es'
                  ? 'El enfoque anterior accede a la cadera desde el frente sin cortar músculos principales, resultando en menos dolor, recuperación más rápida y menor riesgo de dislocación.'
                  : 'The anterior approach accesses the hip from the front without cutting major muscles, resulting in less pain, faster recovery, and lower dislocation risk.'
              },
              {
                question: locale === 'es'
                  ? '¿Soy candidato para cirugía robótica de cadera?'
                  : 'Am I a candidate for robotic hip surgery?',
                answer: locale === 'es'
                  ? 'La mayoría de pacientes que necesitan reemplazo de cadera son candidatos. La cirugía robótica permite mayor precisión en la colocación del implante para mejores resultados a largo plazo.'
                  : 'Most patients needing hip replacement are candidates. Robotic surgery allows greater precision in implant placement for better long-term outcomes.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuánto tiempo dura un reemplazo de cadera?'
                  : 'How long does a hip replacement last?',
                answer: locale === 'es'
                  ? 'Los reemplazos de cadera modernos duran típicamente 20-30 años o más. Los implantes más nuevos y las técnicas mejoradas han aumentado significativamente la longevidad.'
                  : 'Modern hip replacements typically last 20-30 years or more. Newer implants and improved techniques have significantly increased longevity.'
              }
            ].map((faq, index) => (
              <Card key={index} variant="interactive">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Consulta' : 'Schedule Your Consultation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Tome el primer paso hacia el alivio del dolor de cadera'
                : 'Take the first step toward hip pain relief'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}