import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle, ConditionCard } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'
import { TreatmentCarousel } from '@/components/ui/treatment-carousel'
import { PatientTestimonials } from '@/components/ui/patient-testimonials'
import { EducationalVideos } from '@/components/ui/educational-videos'
import { ProviderDirectory } from '@/components/ui/provider-directory'

interface ElbowPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ElbowPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas en Condiciones de Codo en DFW | Tennis Elbow, Golfer\'s Elbow, UCL'
    : 'Elbow Condition Specialists in DFW | Tennis Elbow, Golfer\'s Elbow, UCL'
    
  const description = locale === 'es'
    ? 'Especialistas ortopédicos certificados en DFW para condiciones de codo. Tennis elbow, golfer\'s elbow, lesiones UCL, bursitis. Tratamientos conservadores y quirúrgicos avanzados.'
    : 'Board-certified orthopedic specialists in DFW for elbow conditions. Tennis elbow, golfer\'s elbow, UCL injuries, bursitis. Conservative and advanced surgical treatments.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'dolor de codo, tennis elbow, golfer elbow, lesión UCL, bursitis de codo, cirugía de codo, Dallas, Fort Worth'
      : 'elbow pain, tennis elbow, golfer elbow, UCL injury, elbow bursitis, elbow surgery, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function ElbowConditionsPage({ params }: ElbowPageProps) {
  const { locale } = await params

  const elbowConditions = [
    {
      condition: locale === 'es' ? 'Tennis Elbow (Epicondilitis Lateral)' : 'Tennis Elbow (Lateral Epicondylitis)',
      icon: '🎾',
      symptoms: locale === 'es'
        ? ['Dolor lateral del codo', 'Debilidad al agarrar', 'Dolor al extender la muñeca', 'Sensibilidad']
        : ['Lateral elbow pain', 'Weakness gripping', 'Pain extending wrist', 'Tenderness'],
      treatments: locale === 'es'
        ? ['Reposo y modificación', 'Fisioterapia', 'Inyecciones', 'Liberación tendinosa']
        : ['Rest and modification', 'Physical therapy', 'Injections', 'Tendon release']
    },
    {
      condition: locale === 'es' ? 'Golfer\'s Elbow (Epicondilitis Medial)' : 'Golfer\'s Elbow (Medial Epicondylitis)',
      icon: '⛳',
      symptoms: locale === 'es'
        ? ['Dolor medial del codo', 'Dolor al flexionar la muñeca', 'Debilidad de agarre', 'Entumecimiento']
        : ['Medial elbow pain', 'Pain flexing wrist', 'Grip weakness', 'Numbness'],
      treatments: locale === 'es'
        ? ['Terapia conservadora', 'Ejercicios excéntricos', 'PRP', 'Cirugía endoscópica']
        : ['Conservative therapy', 'Eccentric exercises', 'PRP', 'Endoscopic surgery']
    },
    {
      condition: locale === 'es' ? 'Lesión UCL (Tommy John)' : 'UCL Injury (Tommy John)',
      icon: '⚾',
      symptoms: locale === 'es'
        ? ['Dolor medial al lanzar', 'Pérdida de velocidad', 'Inestabilidad', 'Entumecimiento ulnar']
        : ['Medial pain when throwing', 'Loss of velocity', 'Instability', 'Ulnar numbness'],
      treatments: locale === 'es'
        ? ['Terapia conservadora', 'Fortalecimiento', 'Reconstrucción UCL', 'Rehabilitación']
        : ['Conservative therapy', 'Strengthening', 'UCL reconstruction', 'Rehabilitation']
    },
    {
      condition: locale === 'es' ? 'Bursitis de Codo' : 'Elbow Bursitis',
      icon: '💧',
      symptoms: locale === 'es'
        ? ['Hinchazón posterior', 'Sensibilidad', 'Dolor con apoyo', 'Enrojecimiento']
        : ['Posterior swelling', 'Tenderness', 'Pain with pressure', 'Redness'],
      treatments: locale === 'es'
        ? ['Protección', 'Drenaje', 'Inyecciones', 'Bursectomía']
        : ['Protection', 'Drainage', 'Injections', 'Bursectomy']
    },
    {
      condition: locale === 'es' ? 'Síndrome del Túnel Cubital' : 'Cubital Tunnel Syndrome',
      icon: '⚡',
      symptoms: locale === 'es'
        ? ['Entumecimiento en dedos', 'Hormigueo nocturno', 'Debilidad de agarre', 'Dolor irradiado']
        : ['Finger numbness', 'Night tingling', 'Grip weakness', 'Radiating pain'],
      treatments: locale === 'es'
        ? ['Modificación de actividad', 'Férulas', 'Inyecciones', 'Descompresión']
        : ['Activity modification', 'Splinting', 'Injections', 'Decompression']
    },
    {
      condition: locale === 'es' ? 'Fractura de Codo' : 'Elbow Fracture',
      icon: '💥',
      symptoms: locale === 'es'
        ? ['Dolor severo', 'Deformidad', 'Incapacidad para mover', 'Hinchazón']
        : ['Severe pain', 'Deformity', 'Unable to move', 'Swelling'],
      treatments: locale === 'es'
        ? ['Inmovilización', 'Reducción', 'Fijación interna', 'Rehabilitación temprana']
        : ['Immobilization', 'Reduction', 'Internal fixation', 'Early rehabilitation']
    }
  ]

  const treatmentOptions = [
    {
      title: locale === 'es' ? 'Artroscopia de Codo' : 'Elbow Arthroscopy',
      description: locale === 'es'
        ? 'Cirugía mínimamente invasiva usando una pequeña cámara para diagnosticar y tratar problemas dentro de la articulación del codo.'
        : 'Minimally invasive surgery using a small camera to diagnose and treat problems inside the elbow joint.',
      duration: locale === 'es' ? '1-2 horas' : '1-2 hours',
      recovery: locale === 'es' ? '4-8 semanas' : '4-8 weeks',
      success_rate: '85-95%',
      icon: '🔬',
      indications: locale === 'es'
        ? ['Cuerpos libres', 'Artritis temprana', 'Contracturas', 'Sinovitis']
        : ['Loose bodies', 'Early arthritis', 'Contractures', 'Synovitis'],
      benefits: locale === 'es'
        ? ['Incisiones pequeñas', 'Menos cicatrices', 'Recuperación más rápida', 'Menor dolor']
        : ['Small incisions', 'Less scarring', 'Faster recovery', 'Less pain'],
      process: locale === 'es'
        ? ['Anestesia regional', 'Inserción del artroscopio', 'Limpieza articular', 'Terapia temprana']
        : ['Regional anesthesia', 'Arthroscope insertion', 'Joint cleaning', 'Early therapy']
    },
    {
      title: locale === 'es' ? 'Tratamiento de Tennis Elbow' : 'Tennis Elbow Treatment',
      description: locale === 'es'
        ? 'Tratamiento integral para epicondilitis lateral incluyendo terapias conservadoras y opciones quirúrgicas.'
        : 'Comprehensive treatment for lateral epicondylitis including conservative therapies and surgical options.',
      duration: locale === 'es' ? '30-45 minutos' : '30-45 minutes',
      recovery: locale === 'es' ? '3-4 meses' : '3-4 months',
      success_rate: '80-90%',
      icon: '🎾',
      indications: locale === 'es'
        ? ['Dolor crónico > 6 meses', 'Falla conservadora', 'Limitación funcional']
        : ['Chronic pain > 6 months', 'Conservative failure', 'Functional limitation'],
      benefits: locale === 'es'
        ? ['Alivio del dolor', 'Mejora funcional', 'Regreso a actividades']
        : ['Pain relief', 'Functional improvement', 'Return to activities'],
      process: locale === 'es'
        ? ['Evaluación completa', 'Terapia inicial', 'Inyecciones', 'Cirugía si necesario']
        : ['Complete evaluation', 'Initial therapy', 'Injections', 'Surgery if needed']
    }
  ]

  const testimonials = [
    {
      name: 'Robert Johnson',
      age: 45,
      location: 'Plano, TX',
      condition: locale === 'es' ? 'Tennis elbow crónico' : 'Chronic tennis elbow',
      treatment: locale === 'es' ? 'Liberación artroscópica' : 'Arthroscopic release',
      surgeon: 'Martinez',
      date: 'Febrero 2024',
      rating: 5,
      quote: locale === 'es'
        ? 'Después de meses de dolor, la cirugía me devolvió a jugar tenis sin limitaciones.'
        : 'After months of pain, surgery got me back to tennis without limitations.',
      outcome: locale === 'es'
        ? 'Regresó a jugar tenis competitivo'
        : 'Returned to competitive tennis',
      timeframe: locale === 'es' ? '4 meses' : '4 months'
    }
  ]

  const videos = [
    {
      id: '1',
      title: locale === 'es' ? 'Anatomía del Codo' : 'Elbow Anatomy',
      description: locale === 'es' ? 'Estructura del codo explicada' : 'Elbow structure explained',
      duration: '7:30',
      thumbnail: '/images/elbow-anatomy.jpg',
      category: 'anatomy',
      surgeon: 'Martinez',
      views: '12.5K',
      featured: true
    }
  ]

  const providers = [
    {
      id: '1',
      name: 'Carlos Martinez',
      title: locale === 'es' ? 'Especialista en Codo' : 'Elbow Specialist',
      specialty: locale === 'es' ? 'Ortopedia' : 'Orthopedics',
      sub_specialties: [
        locale === 'es' ? 'Cirugía de Codo' : 'Elbow Surgery',
        locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine'
      ],
      education: ['MD - Baylor College', 'Fellowship - Andrews Institute'],
      certifications: [locale === 'es' ? 'Certificado por la Junta' : 'Board Certified'],
      experience_years: 12,
      languages: ['English', 'Spanish'],
      locations: [{
        name: 'Dallas Sports Center',
        address: '789 Sports Drive, Dallas, TX',
        phone: '(214) 555-0103'
      }],
      bio: locale === 'es'
        ? 'Especialista en codo con 12 años de experiencia.'
        : 'Elbow specialist with 12 years of experience.',
      procedures: [locale === 'es' ? 'Artroscopia de Codo' : 'Elbow Arthroscopy'],
      rating: 4.8,
      total_reviews: 187,
      availability: 'same-week' as const,
      insurance_accepted: ['Blue Cross', 'Aetna']
    }
  ]

  const treatmentApproach = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Especializada' : 'Specialized Evaluation',
      description: locale === 'es'
        ? 'Examen físico detallado, pruebas neurológicas, y estudios de conducción nerviosa si es necesario'
        : 'Detailed physical exam, neurological testing, and nerve conduction studies if needed'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Tratamiento Conservador' : 'Conservative Treatment',
      description: locale === 'es'
        ? 'Modificación de actividad, fisioterapia especializada, férulas y braces'
        : 'Activity modification, specialized physical therapy, splinting and bracing'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Intervenciones Dirigidas' : 'Targeted Interventions', 
      description: locale === 'es'
        ? 'Inyecciones de cortisona, PRP, terapia con ondas de choque'
        : 'Cortisone injections, PRP therapy, shockwave therapy'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Cirugía Mínimamente Invasiva' : 'Minimally Invasive Surgery',
      description: locale === 'es'
        ? 'Artroscopia de codo, liberación endoscópica, reconstrucción ligamentaria'
        : 'Elbow arthroscopy, endoscopic release, ligament reconstruction'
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
                ? 'Especialistas en Condiciones de Codo'
                : 'Elbow Condition Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención experta para todas las condiciones de codo en DFW. Desde tennis elbow hasta lesiones deportivas complejas, ofrecemos tratamientos conservadores y quirúrgicos avanzados.'
                : 'Expert care for all elbow conditions across DFW. From tennis elbow to complex sports injuries, we offer conservative and advanced surgical treatments.'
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
                <span>{locale === 'es' ? 'Especialistas en Codo' : 'Elbow Specialists'}</span>
              </div>
              <div className="flex items-center">
                <Target className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine'}</span>
              </div>
              <div className="flex items-center">
                <Zap className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Artroscopia Avanzada' : 'Advanced Arthroscopy'}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-red-400 mr-2" />
                <span>{locale === 'es' ? '15 Ubicaciones DFW' : '15 DFW Locations'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elbow Conditions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Condiciones de Codo que Tratamos' : 'Elbow Conditions We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros especialistas en codo tratan una amplia gama de condiciones desde lesiones deportivas hasta síndromes de atrapamiento nervioso.'
                : 'Our elbow specialists treat a comprehensive range of conditions from sports injuries to nerve entrapment syndromes.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {elbowConditions.map((condition, index) => (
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

      {/* Treatment Options Carousel */}
      <TreatmentCarousel 
        treatments={treatmentOptions}
        locale={locale}
        specialty={locale === 'es' ? 'Codo' : 'Elbow'}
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
                ? 'Comenzamos con tratamientos conservadores y progresamos a intervenciones más especializadas según sea necesario.'
                : 'We start with conservative treatments and progress to more specialized interventions as needed.'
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
                {locale === 'es' ? '¿Cuándo Ver a un Especialista en Codo?' : 'When to See an Elbow Specialist?'}
              </h2>
              <div className="space-y-4">
                {[
                  locale === 'es' ? 'Dolor persistente por más de 2 semanas' : 'Persistent pain for more than 2 weeks',
                  locale === 'es' ? 'Dolor que interfiere con actividades diarias' : 'Pain interfering with daily activities', 
                  locale === 'es' ? 'Entumecimiento o hormigueo en la mano' : 'Numbness or tingling in hand',
                  locale === 'es' ? 'Debilidad al agarrar objetos' : 'Weakness gripping objects',
                  locale === 'es' ? 'Bloqueo o atrapamiento del codo' : 'Elbow locking or catching',
                  locale === 'es' ? 'Deformidad visible o hinchazón' : 'Visible deformity or swelling'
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
                  {locale === 'es' ? 'Evaluación Especializada' : 'Specialized Evaluation'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es'
                    ? 'Nuestros especialistas realizan evaluaciones completas utilizando pruebas específicas y estudios avanzados.'
                    : 'Our specialists perform comprehensive evaluations using specific tests and advanced studies.'
                  }
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Pruebas de provocación específicas' : 'Specific provocation tests'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Estudios de conducción nerviosa' : 'Nerve conduction studies'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Plan personalizado' : 'Personalized plan'}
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
        specialty={locale === 'es' ? 'Codo' : 'Elbow'}
      />

      {/* Educational Videos */}
      <EducationalVideos 
        videos={videos}
        locale={locale}
        specialty={locale === 'es' ? 'Codo' : 'Elbow'}
      />

      {/* Provider Directory */}
      <ProviderDirectory 
        providers={providers}
        locale={locale}
        specialty={locale === 'es' ? 'Codo' : 'Elbow'}
      />

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-6">
            {[
              {
                question: locale === 'es' 
                  ? '¿Cuál es la diferencia entre tennis elbow y golfer\'s elbow?' 
                  : 'What\'s the difference between tennis elbow and golfer\'s elbow?',
                answer: locale === 'es'
                  ? 'Tennis elbow afecta el lado externo del codo y es causado por extensión repetitiva. Golfer\'s elbow afecta el lado interno y es causado por flexión repetitiva de la muñeca.'
                  : 'Tennis elbow affects the outside of the elbow and is caused by repetitive extension. Golfer\'s elbow affects the inside and is caused by repetitive wrist flexion.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué es la cirugía Tommy John?'
                  : 'What is Tommy John surgery?',
                answer: locale === 'es'
                  ? 'Es la reconstrucción del ligamento colateral ulnar (UCL) del codo, comúnmente necesaria en atletas que lanzan debido a lesiones por uso excesivo.'
                  : 'It\'s reconstruction of the elbow\'s ulnar collateral ligament (UCL), commonly needed in throwing athletes due to overuse injuries.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuándo necesito cirugía para tennis elbow?'
                  : 'When do I need surgery for tennis elbow?',
                answer: locale === 'es'
                  ? 'La cirugía se considera después de 6-12 meses de tratamiento conservador fallido, especialmente en casos severos con limitación funcional significativa.'
                  : 'Surgery is considered after 6-12 months of failed conservative treatment, especially in severe cases with significant functional limitation.'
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Consulta' : 'Schedule Your Consultation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Tome el primer paso hacia el alivio del dolor de codo'
                : 'Take the first step toward elbow pain relief'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}