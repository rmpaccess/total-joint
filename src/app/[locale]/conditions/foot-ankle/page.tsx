import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle, ConditionCard } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface FootAnklePageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: FootAnklePageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas en Condiciones de Pie y Tobillo en DFW | Fascitis Plantar, Esguinces, Aquiles'
    : 'Foot and Ankle Condition Specialists in DFW | Plantar Fasciitis, Sprains, Achilles'
    
  const description = locale === 'es'
    ? 'Especialistas certificados en cirugía de pie y tobillo en DFW. Fascitis plantar, esguinces de tobillo, tendinitis de Aquiles, artritis. Tratamientos conservadores y quirúrgicos.'
    : 'Board-certified foot and ankle surgery specialists in DFW. Plantar fasciitis, ankle sprains, Achilles tendinitis, arthritis. Conservative and surgical treatments.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'cirugía de pie, fascitis plantar, esguince tobillo, tendinitis aquiles, artritis tobillo, Dallas, Fort Worth'
      : 'foot surgery, plantar fasciitis, ankle sprain, achilles tendinitis, ankle arthritis, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function FootAnkleConditionsPage({ params }: FootAnklePageProps) {
  const { locale } = await params

  const footAnkleConditions = [
    {
      condition: locale === 'es' ? 'Fascitis Plantar' : 'Plantar Fasciitis',
      icon: '🦶',
      symptoms: locale === 'es'
        ? ['Dolor en el talón matutino', 'Dolor después de estar de pie', 'Rigidez', 'Dolor al caminar']
        : ['Morning heel pain', 'Pain after standing', 'Stiffness', 'Pain when walking'],
      treatments: locale === 'es'
        ? ['Estiramientos', 'Plantillas ortóticas', 'Inyecciones', 'Ondas de choque']
        : ['Stretching', 'Orthotic insoles', 'Injections', 'Shockwave therapy']
    },
    {
      condition: locale === 'es' ? 'Esguince de Tobillo' : 'Ankle Sprain',
      icon: '🌪️',
      symptoms: locale === 'es'
        ? ['Dolor e hinchazón', 'Moretones', 'Inestabilidad', 'Dificultad para caminar']
        : ['Pain and swelling', 'Bruising', 'Instability', 'Difficulty walking'],
      treatments: locale === 'es'
        ? ['RICE (reposo, hielo)', 'Fisioterapia', 'Braces', 'Reconstrucción ligamentaria']
        : ['RICE protocol', 'Physical therapy', 'Bracing', 'Ligament reconstruction']
    },
    {
      condition: locale === 'es' ? 'Tendinitis de Aquiles' : 'Achilles Tendinitis',
      icon: '🏃',
      symptoms: locale === 'es'
        ? ['Dolor posterior del tobillo', 'Rigidez matutina', 'Hinchazón', 'Crepitación']
        : ['Posterior ankle pain', 'Morning stiffness', 'Swelling', 'Crepitus'],
      treatments: locale === 'es'
        ? ['Terapia excéntrica', 'Modificación de actividad', 'PRP', 'Reparación tendinosa']
        : ['Eccentric therapy', 'Activity modification', 'PRP', 'Tendon repair']
    },
    {
      condition: locale === 'es' ? 'Artritis de Tobillo' : 'Ankle Arthritis',
      icon: '🦴',
      symptoms: locale === 'es'
        ? ['Dolor y rigidez', 'Hinchazón', 'Rango limitado', 'Cojera']
        : ['Pain and stiffness', 'Swelling', 'Limited range', 'Limping'],
      treatments: locale === 'es'
        ? ['Manejo conservador', 'Inyecciones', 'Artroscopia', 'Fusión de tobillo']
        : ['Conservative management', 'Injections', 'Arthroscopy', 'Ankle fusion']
    },
    {
      condition: locale === 'es' ? 'Impingement de Tobillo' : 'Ankle Impingement',
      icon: '🎯',
      symptoms: locale === 'es'
        ? ['Dolor frontal del tobillo', 'Rigidez', 'Atrapamiento', 'Dolor con dorsiflex']
        : ['Front ankle pain', 'Stiffness', 'Catching', 'Pain with dorsiflexion'],
      treatments: locale === 'es'
        ? ['Fisioterapia', 'Inyecciones', 'Artroscopia', 'Desbridamiento']
        : ['Physical therapy', 'Injections', 'Arthroscopy', 'Debridement']
    },
    {
      condition: locale === 'es' ? 'Fracturas de Tobillo' : 'Ankle Fractures',
      icon: '💥',
      symptoms: locale === 'es'
        ? ['Dolor severo', 'Deformidad', 'Incapacidad de caminar', 'Hinchazón severa']
        : ['Severe pain', 'Deformity', 'Unable to walk', 'Severe swelling'],
      treatments: locale === 'es'
        ? ['Inmovilización', 'Reducción', 'Fijación interna', 'Rehabilitación']
        : ['Immobilization', 'Reduction', 'Internal fixation', 'Rehabilitation']
    }
  ]

  const treatmentApproach = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Biomecánica' : 'Biomechanical Evaluation',
      description: locale === 'es'
        ? 'Análisis de la marcha, examen físico detallado, estudios de imagen especializados'
        : 'Gait analysis, detailed physical exam, specialized imaging studies'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Tratamiento Conservador' : 'Conservative Treatment',
      description: locale === 'es'
        ? 'Ortóticos personalizados, fisioterapia, modificación de calzado'
        : 'Custom orthotics, physical therapy, shoe modifications'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Intervenciones Dirigidas' : 'Targeted Interventions', 
      description: locale === 'es'
        ? 'Inyecciones guiadas por ultrasonido, terapia con ondas de choque'
        : 'Ultrasound-guided injections, shockwave therapy'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Cirugía Especializada' : 'Specialized Surgery',
      description: locale === 'es'
        ? 'Artroscopia de tobillo, reconstrucción ligamentaria, fusiones'
        : 'Ankle arthroscopy, ligament reconstruction, fusion procedures'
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
                ? 'Especialistas en Pie y Tobillo'
                : 'Foot and Ankle Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención experta para todas las condiciones de pie y tobillo en DFW. Desde fascitis plantar hasta reconstrucción compleja, nuestros especialistas certificados restauran la movilidad y la función.'
                : 'Expert care for all foot and ankle conditions across DFW. From plantar fasciitis to complex reconstruction, our board-certified specialists restore mobility and function.'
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
                <span>{locale === 'es' ? 'Análisis de Marcha' : 'Gait Analysis'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Ortóticos Personalizados' : 'Custom Orthotics'}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Cirugía Artroscópica' : 'Arthroscopic Surgery'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Foot/Ankle Conditions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Condiciones de Pie y Tobillo que Tratamos' : 'Foot and Ankle Conditions We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros especialistas en pie y tobillo tratan desde condiciones comunes hasta lesiones deportivas complejas utilizando las técnicas más avanzadas.'
                : 'Our foot and ankle specialists treat everything from common conditions to complex sports injuries using the most advanced techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {footAnkleConditions.map((condition, index) => (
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
                ? 'Comenzamos con un análisis biomecánico completo y progresamos a través de tratamientos conservadores antes de considerar opciones quirúrgicas.'
                : 'We start with comprehensive biomechanical analysis and progress through conservative treatments before considering surgical options.'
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
                  ? '¿Cuándo debo ver a un especialista por fascitis plantar?' 
                  : 'When should I see a specialist for plantar fasciitis?',
                answer: locale === 'es'
                  ? 'Si el dolor en el talón persiste por más de 6 semanas a pesar del reposo, estiramientos y cambios de calzado, es tiempo de ver a un especialista.'
                  : 'If heel pain persists for more than 6 weeks despite rest, stretching, and shoe changes, it\'s time to see a specialist.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué son los ortóticos personalizados?'
                  : 'What are custom orthotics?',
                answer: locale === 'es'
                  ? 'Son plantillas especializadas hechas específicamente para sus pies basadas en un análisis biomecánico detallado para corregir problemas de alineación y distribución de peso.'
                  : 'They are specialized insoles made specifically for your feet based on detailed biomechanical analysis to correct alignment and weight distribution issues.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuándo necesito cirugía para un esguince de tobillo?'
                  : 'When do I need surgery for an ankle sprain?',
                answer: locale === 'es'
                  ? 'La cirugía se considera para esguinces de alto grado con inestabilidad persistente después de 3-6 meses de rehabilitación conservadora.'
                  : 'Surgery is considered for high-grade sprains with persistent instability after 3-6 months of conservative rehabilitation.'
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
                ? 'Tome el primer paso hacia el alivio del dolor de pie y tobillo'
                : 'Take the first step toward foot and ankle pain relief'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}