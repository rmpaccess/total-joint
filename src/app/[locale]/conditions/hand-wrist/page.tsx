import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle, ConditionCard } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface HandWristPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: HandWristPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas en Condiciones de Mano y Muñeca en DFW | Carpal Tunnel, TFCC, Trigger Finger'
    : 'Hand and Wrist Condition Specialists in DFW | Carpal Tunnel, TFCC, Trigger Finger'
    
  const description = locale === 'es'
    ? 'Especialistas certificados en cirugía de mano y muñeca en DFW. Síndrome del túnel carpiano, lesiones TFCC, dedo en gatillo, fracturas. Microcirugía especializada.'
    : 'Board-certified hand and wrist surgery specialists in DFW. Carpal tunnel syndrome, TFCC injuries, trigger finger, fractures. Specialized microsurgery.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'cirugía de mano, túnel carpiano, dedo en gatillo, TFCC, fractura de muñeca, microcirugía, Dallas, Fort Worth'
      : 'hand surgery, carpal tunnel, trigger finger, TFCC, wrist fracture, microsurgery, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function HandWristConditionsPage({ params }: HandWristPageProps) {
  const { locale } = await params

  const handWristConditions = [
    {
      condition: locale === 'es' ? 'Síndrome del Túnel Carpiano' : 'Carpal Tunnel Syndrome',
      icon: '🤏',
      symptoms: locale === 'es'
        ? ['Entumecimiento nocturno', 'Hormigueo en dedos', 'Debilidad de agarre', 'Dolor que sube al brazo']
        : ['Night numbness', 'Finger tingling', 'Grip weakness', 'Pain radiating up arm'],
      treatments: locale === 'es'
        ? ['Férulas nocturnas', 'Inyecciones de cortisona', 'Liberación endoscópica', 'Liberación abierta']
        : ['Night splints', 'Cortisone injections', 'Endoscopic release', 'Open release']
    },
    {
      condition: locale === 'es' ? 'Dedo en Gatillo' : 'Trigger Finger',
      icon: '👆',
      symptoms: locale === 'es'
        ? ['Atascamiento del dedo', 'Dolor en la palma', 'Rigidez matutina', 'Nódulo palpable']
        : ['Finger catching', 'Palm pain', 'Morning stiffness', 'Palpable nodule'],
      treatments: locale === 'es'
        ? ['Férulas', 'Inyecciones', 'Ejercicios de deslizamiento', 'Liberación percutánea']
        : ['Splinting', 'Injections', 'Gliding exercises', 'Percutaneous release']
    },
    {
      condition: locale === 'es' ? 'Lesión TFCC' : 'TFCC Injury',
      icon: '🤲',
      symptoms: locale === 'es'
        ? ['Dolor ulnar de muñeca', 'Dolor con rotación', 'Clic o atrapamiento', 'Debilidad']
        : ['Ulnar wrist pain', 'Pain with rotation', 'Clicking or catching', 'Weakness'],
      treatments: locale === 'es'
        ? ['Inmovilización', 'Fisioterapia', 'Reparación artroscópica', 'Desbridamiento']
        : ['Immobilization', 'Physical therapy', 'Arthroscopic repair', 'Debridement']
    },
    {
      condition: locale === 'es' ? 'Enfermedad de De Quervain' : 'De Quervain\'s Disease',
      icon: '👍',
      symptoms: locale === 'es'
        ? ['Dolor al lado del pulgar', 'Dolor al agarrar', 'Hinchazón', 'Prueba de Finkelstein positiva']
        : ['Thumb-side pain', 'Pain when gripping', 'Swelling', 'Positive Finkelstein test'],
      treatments: locale === 'es'
        ? ['Férulas', 'Modificación de actividad', 'Inyecciones', 'Liberación quirúrgica']
        : ['Splinting', 'Activity modification', 'Injections', 'Surgical release']
    },
    {
      condition: locale === 'es' ? 'Fracturas de Muñeca' : 'Wrist Fractures',
      icon: '💥',
      symptoms: locale === 'es'
        ? ['Dolor severo', 'Deformidad', 'Hinchazón', 'Incapacidad para usar la mano']
        : ['Severe pain', 'Deformity', 'Swelling', 'Unable to use hand'],
      treatments: locale === 'es'
        ? ['Reducción cerrada', 'Fijación interna', 'Fijación externa', 'Injerto óseo']
        : ['Closed reduction', 'Internal fixation', 'External fixation', 'Bone grafting']
    },
    {
      condition: locale === 'es' ? 'Artritis de Mano' : 'Hand Arthritis',
      icon: '🦴',
      symptoms: locale === 'es'
        ? ['Dolor y rigidez', 'Nódulos', 'Deformidad', 'Pérdida de función']
        : ['Pain and stiffness', 'Nodules', 'Deformity', 'Loss of function'],
      treatments: locale === 'es'
        ? ['Manejo conservador', 'Férulas', 'Inyecciones', 'Artroplastia']
        : ['Conservative management', 'Splinting', 'Injections', 'Arthroplasty']
    }
  ]

  const treatmentApproach = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Especializada' : 'Specialized Evaluation',
      description: locale === 'es'
        ? 'Examen detallado de la mano, pruebas neurológicas, estudios de conducción nerviosa'
        : 'Detailed hand examination, neurological tests, nerve conduction studies'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Tratamiento Conservador' : 'Conservative Treatment',
      description: locale === 'es'
        ? 'Férulas especializadas, terapia de mano, modificación de actividades'
        : 'Specialized splinting, hand therapy, activity modification'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Intervenciones Mínimas' : 'Minimally Invasive Interventions', 
      description: locale === 'es'
        ? 'Inyecciones guiadas, liberaciones percutáneas, artroscopia'
        : 'Guided injections, percutaneous releases, arthroscopy'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Microcirugía Avanzada' : 'Advanced Microsurgery',
      description: locale === 'es'
        ? 'Reconstrucción microquirúrgica, transferencias tendinosas, artroplastias'
        : 'Microsurgical reconstruction, tendon transfers, arthroplasty'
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
                ? 'Especialistas en Mano y Muñeca'
                : 'Hand and Wrist Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención experta para todas las condiciones de mano y muñeca en DFW. Desde síndrome del túnel carpiano hasta reconstrucción compleja, nuestros cirujanos certificados ofrecen microcirugía avanzada.'
                : 'Expert care for all hand and wrist conditions across DFW. From carpal tunnel syndrome to complex reconstruction, our board-certified surgeons offer advanced microsurgery.'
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
                <span>{locale === 'es' ? 'Cirujanos de Mano' : 'Hand Surgeons'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Microcirugía' : 'Microsurgery'}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Terapia Especializada' : 'Specialized Therapy'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hand/Wrist Conditions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Condiciones de Mano y Muñeca que Tratamos' : 'Hand and Wrist Conditions We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros cirujanos especializados en mano tratan desde condiciones menores hasta reconstrucciones complejas utilizando las técnicas más avanzadas.'
                : 'Our specialized hand surgeons treat everything from minor conditions to complex reconstructions using the most advanced techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {handWristConditions.map((condition, index) => (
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

      {/* Treatment Approach */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Nuestro Enfoque de Tratamiento' : 'Our Treatment Approach'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Utilizamos un enfoque progresivo desde tratamientos conservadores hasta microcirugía avanzada para restaurar la función de la mano.'
                : 'We use a progressive approach from conservative treatments to advanced microsurgery to restore hand function.'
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
                  ? '¿Cuándo necesito cirugía para túnel carpiano?' 
                  : 'When do I need carpal tunnel surgery?',
                answer: locale === 'es'
                  ? 'La cirugía se recomienda cuando hay entumecimiento severo, debilidad de la mano, o cuando el tratamiento conservador no proporciona alivio después de 3-6 meses.'
                  : 'Surgery is recommended when there is severe numbness, hand weakness, or when conservative treatment doesn\'t provide relief after 3-6 months.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué es la liberación endoscópica del túnel carpiano?'
                  : 'What is endoscopic carpal tunnel release?',
                answer: locale === 'es'
                  ? 'Es una técnica mínimamente invasiva que utiliza una pequeña cámara para liberar el ligamento carpiano, resultando en menos dolor y recuperación más rápida.'
                  : 'It\'s a minimally invasive technique using a small camera to release the carpal ligament, resulting in less pain and faster recovery.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuánto tiempo toma la recuperación de cirugía de mano?'
                  : 'How long does hand surgery recovery take?',
                answer: locale === 'es'
                  ? 'Varía según el procedimiento: túnel carpiano (2-6 semanas), dedo en gatillo (1-2 semanas), fracturas complejas (2-3 meses).'
                  : 'Varies by procedure: carpal tunnel (2-6 weeks), trigger finger (1-2 weeks), complex fractures (2-3 months).'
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
                ? 'Tome el primer paso hacia el alivio del dolor de mano y muñeca'
                : 'Take the first step toward hand and wrist pain relief'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}