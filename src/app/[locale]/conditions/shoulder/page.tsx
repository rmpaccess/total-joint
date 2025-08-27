import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle, ConditionCard } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface ShoulderPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ShoulderPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas en Condiciones de Hombro en DFW | Manguito Rotador, Labrum, Impingement'
    : 'Shoulder Condition Specialists in DFW | Rotator Cuff, Labrum, Impingement'
    
  const description = locale === 'es'
    ? 'Especialistas ortopédicos certificados en DFW para condiciones de hombro. Desgarros de manguito rotador, lesiones de labrum, síndrome de impingement. Citas la misma semana.'
    : 'Board-certified orthopedic specialists in DFW for shoulder conditions. Rotator cuff tears, labral injuries, impingement syndrome. Same-week appointments.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'dolor de hombro, desgarro manguito rotador, lesión labrum, impingement, cirugía de hombro, Dallas, Fort Worth, Plano, Frisco'
      : 'shoulder pain, rotator cuff tear, labral injury, impingement, shoulder surgery, Dallas, Fort Worth, Plano, Frisco',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function ShoulderConditionsPage({ params }: ShoulderPageProps) {
  const { locale } = await params

  const shoulderConditions = [
    {
      condition: locale === 'es' ? 'Desgarro del Manguito Rotador' : 'Rotator Cuff Tear',
      icon: '🔄',
      symptoms: locale === 'es'
        ? ['Dolor nocturno', 'Debilidad al levantar', 'Dolor al alcanzar hacia atrás', 'Crepitación']
        : ['Night pain', 'Weakness when lifting', 'Pain reaching behind back', 'Grinding sensation'],
      treatments: locale === 'es'
        ? ['Fisioterapia', 'Inyecciones PRP', 'Reparación artroscópica', 'Reparación abierta']
        : ['Physical therapy', 'PRP injections', 'Arthroscopic repair', 'Open repair']
    },
    {
      condition: locale === 'es' ? 'Lesión del Labrum' : 'Labral Injury',
      icon: '🎯',
      symptoms: locale === 'es'
        ? ['Dolor profundo', 'Sensación de atrapamiento', 'Inestabilidad', 'Pérdida de fuerza']
        : ['Deep aching pain', 'Catching sensation', 'Instability', 'Loss of strength'],
      treatments: locale === 'es'
        ? ['Terapia conservadora', 'Reparación artroscópica', 'Descompresión', 'Rehabilitación']
        : ['Conservative therapy', 'Arthroscopic repair', 'Decompression', 'Rehabilitation']
    },
    {
      condition: locale === 'es' ? 'Síndrome de Impingement' : 'Impingement Syndrome',
      icon: '⚡',
      symptoms: locale === 'es'
        ? ['Dolor con movimientos por encima de la cabeza', 'Debilidad progresiva', 'Rigidez', 'Dolor nocturno']
        : ['Pain with overhead motions', 'Progressive weakness', 'Stiffness', 'Night pain'],
      treatments: locale === 'es'
        ? ['Modificación de actividad', 'Fisioterapia', 'Inyecciones', 'Descompresión subacromial']
        : ['Activity modification', 'Physical therapy', 'Injections', 'Subacromial decompression']
    },
    {
      condition: locale === 'es' ? 'Hombro Congelado' : 'Frozen Shoulder',
      icon: '🧊',
      symptoms: locale === 'es'
        ? ['Rigidez severa', 'Pérdida de rango de movimiento', 'Dolor gradual', 'Dificultad para dormir']
        : ['Severe stiffness', 'Loss of range of motion', 'Gradual pain', 'Difficulty sleeping'],
      treatments: locale === 'es'
        ? ['Fisioterapia agresiva', 'Inyecciones de cortisona', 'Distensión capsular', 'Manipulación']
        : ['Aggressive PT', 'Cortisone injections', 'Capsular distension', 'Manipulation']
    },
    {
      condition: locale === 'es' ? 'Inestabilidad de Hombro' : 'Shoulder Instability',
      icon: '🔄',
      symptoms: locale === 'es'
        ? ['Dislocaciones recurrentes', 'Sensación de "salida"', 'Aprensión', 'Dolor con actividad']
        : ['Recurrent dislocations', 'Feeling of "slipping"', 'Apprehension', 'Pain with activity'],
      treatments: locale === 'es'
        ? ['Fortalecimiento', 'Reparación Bankart', 'Estabilización capsular', 'Regreso al deporte']
        : ['Strengthening', 'Bankart repair', 'Capsular stabilization', 'Return to sport']
    },
    {
      condition: locale === 'es' ? 'Artritis de Hombro' : 'Shoulder Arthritis',
      icon: '🦴',
      symptoms: locale === 'es'
        ? ['Dolor y rigidez', 'Pérdida de rango de movimiento', 'Crepitación', 'Dolor nocturno']
        : ['Pain and stiffness', 'Loss of range of motion', 'Grinding', 'Night pain'],
      treatments: locale === 'es'
        ? ['Manejo conservador', 'Inyecciones', 'Reemplazo total de hombro', 'Reemplazo inverso']
        : ['Conservative management', 'Injections', 'Total shoulder replacement', 'Reverse replacement']
    }
  ]

  const treatmentApproach = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Especializada' : 'Specialized Evaluation',
      description: locale === 'es'
        ? 'Examen físico detallado del hombro, pruebas de provocación específicas e imágenes avanzadas'
        : 'Detailed shoulder physical exam, specific provocative tests, and advanced imaging'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Terapia Conservadora' : 'Conservative Therapy',
      description: locale === 'es'
        ? 'Fisioterapia especializada, ejercicios específicos, modificación de actividades'
        : 'Specialized physical therapy, targeted exercises, activity modification'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Intervenciones Dirigidas' : 'Targeted Interventions', 
      description: locale === 'es'
        ? 'Inyecciones guiadas por ultrasonido, PRP, terapia con ondas de choque'
        : 'Ultrasound-guided injections, PRP therapy, shockwave therapy'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Cirugía Mínimamente Invasiva' : 'Minimally Invasive Surgery',
      description: locale === 'es'
        ? 'Artroscopia de hombro, reparación de manguito rotador, estabilización'
        : 'Shoulder arthroscopy, rotator cuff repair, stabilization procedures'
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
                ? 'Especialistas en Condiciones de Hombro'
                : 'Shoulder Condition Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención experta para todas las condiciones de hombro en DFW. Desde desgarros del manguito rotador hasta lesiones deportivas complejas, nuestros especialistas certificados ofrecen tratamientos avanzados.'
                : 'Expert care for all shoulder conditions across DFW. From rotator cuff tears to complex sports injuries, our board-certified specialists offer advanced treatments.'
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
                <span>{locale === 'es' ? 'Especialistas en Hombro' : 'Shoulder Specialists'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Cirugía Artroscópica' : 'Arthroscopic Surgery'}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Atención el Mismo Día' : 'Same-Day Care'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shoulder Conditions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Condiciones de Hombro que Tratamos' : 'Shoulder Conditions We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros especialistas en hombro tratan una amplia gama de condiciones utilizando las técnicas más avanzadas disponibles.'
                : 'Our shoulder specialists treat a comprehensive range of shoulder conditions using the most advanced techniques available.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {shoulderConditions.map((condition, index) => (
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
                ? 'Utilizamos un enfoque conservador primero, combinado con las últimas técnicas artroscópicas para resultados óptimos.'
                : 'We use a conservative-first approach, combined with the latest arthroscopic techniques for optimal results.'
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
                {locale === 'es' ? '¿Cuándo Ver a un Especialista en Hombro?' : 'When to See a Shoulder Specialist?'}
              </h2>
              <div className="space-y-4">
                {[
                  locale === 'es' ? 'Dolor persistente por más de 2 semanas' : 'Persistent pain for more than 2 weeks',
                  locale === 'es' ? 'Dolor nocturno que interrumpe el sueño' : 'Night pain that disrupts sleep', 
                  locale === 'es' ? 'Debilidad al levantar objetos por encima de la cabeza' : 'Weakness lifting objects overhead',
                  locale === 'es' ? 'Pérdida significativa del rango de movimiento' : 'Significant loss of range of motion',
                  locale === 'es' ? 'Dislocaciones o sensación de inestabilidad' : 'Dislocations or feeling of instability',
                  locale === 'es' ? 'Lesiones deportivas o traumáticas' : 'Sports or traumatic injuries'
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
                    ? 'Nuestros especialistas en hombro realizan evaluaciones integrales utilizando las últimas técnicas de diagnóstico.'
                    : 'Our shoulder specialists perform comprehensive evaluations using the latest diagnostic techniques.'
                  }
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Examen físico especializado' : 'Specialized physical exam'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Imágenes avanzadas' : 'Advanced imaging'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Plan de tratamiento personalizado' : 'Personalized treatment plan'}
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
                  ? '¿Cuándo necesito cirugía de manguito rotador?' 
                  : 'When do I need rotator cuff surgery?',
                answer: locale === 'es'
                  ? 'La cirugía se considera para desgarros completos, especialmente en pacientes activos, o cuando el tratamiento conservador no proporciona alivio después de 3-6 meses.'
                  : 'Surgery is considered for full-thickness tears, especially in active patients, or when conservative treatment doesn\'t provide relief after 3-6 months.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué es la artroscopia de hombro?'
                  : 'What is shoulder arthroscopy?',
                answer: locale === 'es'
                  ? 'La artroscopia es una cirugía mínimamente invasiva usando una pequeña cámara para reparar estructuras dentro del hombro a través de incisiones pequeñas.'
                  : 'Arthroscopy is minimally invasive surgery using a small camera to repair structures inside the shoulder through small incisions.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuánto tiempo toma la recuperación?'
                  : 'How long does recovery take?',
                answer: locale === 'es'
                  ? 'El tiempo varía: artroscopia simple (4-6 semanas), reparación del manguito rotador (4-6 meses), reemplazo de hombro (6-12 meses).'
                  : 'Time varies: simple arthroscopy (4-6 weeks), rotator cuff repair (4-6 months), shoulder replacement (6-12 months).'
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
                ? 'Tome el primer paso hacia el alivio del dolor de hombro'
                : 'Take the first step toward shoulder pain relief'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}