import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle, ConditionCard } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface KneePageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: KneePageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas en Condiciones de Rodilla en DFW | Dolor, Artritis, Lesiones'
    : 'Knee Condition Specialists in DFW | Pain, Arthritis, Injuries'
    
  const description = locale === 'es'
    ? 'Especialistas ortopédicos certificados en DFW para dolor de rodilla, artritis, desgarros de menisco, lesiones ACL. Citas la misma semana. 15 ubicaciones en Dallas-Fort Worth.'
    : 'Board-certified orthopedic specialists in DFW for knee pain, arthritis, meniscus tears, ACL injuries. Same-week appointments. 15 Dallas-Fort Worth locations.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'dolor de rodilla, artritis de rodilla, desgarro menisco, lesión ACL, cirugía de rodilla, Dallas, Fort Worth, Plano, Frisco'
      : 'knee pain, knee arthritis, meniscus tear, ACL injury, knee surgery, Dallas, Fort Worth, Plano, Frisco',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function KneeConditionsPage({ params }: KneePageProps) {
  const { locale } = await params
  const t = await getTranslations()

  const kneeConditions = [
    {
      condition: locale === 'es' ? 'Artritis de Rodilla' : 'Knee Arthritis',
      icon: '🦴',
      symptoms: locale === 'es'
        ? ['Dolor y rigidez', 'Hinchazón', 'Rango de movimiento limitado', 'Crepitación']
        : ['Pain and stiffness', 'Swelling', 'Limited range of motion', 'Crepitus'],
      treatments: locale === 'es'
        ? ['Fisioterapia', 'Inyecciones', 'Medicamentos', 'Reemplazo articular']
        : ['Physical therapy', 'Injections', 'Medication', 'Joint replacement']
    },
    {
      condition: locale === 'es' ? 'Desgarro de Menisco' : 'Meniscus Tear',
      icon: '⚠️',
      symptoms: locale === 'es'
        ? ['Dolor al girar', 'Bloqueo de rodilla', 'Hinchazón', 'Sensación de clic']
        : ['Pain when twisting', 'Knee locking', 'Swelling', 'Catching sensation'],
      treatments: locale === 'es'
        ? ['Terapia conservadora', 'Artroscopia', 'Reparación', 'Meniscectomía']
        : ['Conservative therapy', 'Arthroscopy', 'Repair', 'Meniscectomy']
    },
    {
      condition: locale === 'es' ? 'Lesión ACL/PCL' : 'ACL/PCL Injury',
      icon: '🏃',
      symptoms: locale === 'es'
        ? ['Sonido de "pop"', 'Inestabilidad', 'Hinchazón rápida', 'Dolor severo']
        : ['Popping sound', 'Instability', 'Rapid swelling', 'Severe pain'],
      treatments: locale === 'es'
        ? ['Reconstrucción ACL', 'Fisioterapia', 'Refuerzo', 'Regreso al deporte']
        : ['ACL reconstruction', 'Physical therapy', 'Bracing', 'Return to sport']
    },
    {
      condition: locale === 'es' ? 'Dolor Patelofemoral' : 'Patellofemoral Pain',
      icon: '🎯',
      symptoms: locale === 'es'
        ? ['Dolor frontal de rodilla', 'Dolor al subir escaleras', 'Rigidez', 'Crepitación']
        : ['Front knee pain', 'Pain climbing stairs', 'Stiffness', 'Grinding'],
      treatments: locale === 'es'
        ? ['Fisioterapia', 'Ejercicios', 'Cintas de kinesiología', 'Modificación actividad']
        : ['Physical therapy', 'Exercises', 'Kinesio taping', 'Activity modification']
    },
    {
      condition: locale === 'es' ? 'Tendinopatía Rotuliana' : 'Patellar Tendinopathy',
      icon: '🏐',
      symptoms: locale === 'es'
        ? ['Dolor bajo la rótula', 'Rigidez matutina', 'Dolor al saltar', 'Sensibilidad']
        : ['Pain below kneecap', 'Morning stiffness', 'Jumping pain', 'Tenderness'],
      treatments: locale === 'es'
        ? ['Terapia excéntrica', 'Ondas de choque', 'Inyecciones PRP', 'Cirugía']
        : ['Eccentric therapy', 'Shockwave therapy', 'PRP injections', 'Surgery']
    },
    {
      condition: locale === 'es' ? 'Bursitis de Rodilla' : 'Knee Bursitis',
      icon: '💧',
      symptoms: locale === 'es'
        ? ['Hinchazón localizada', 'Calor', 'Sensibilidad', 'Enrojecimiento']
        : ['Localized swelling', 'Warmth', 'Tenderness', 'Redness'],
      treatments: locale === 'es'
        ? ['Reposo', 'Hielo', 'Antiinflamatorios', 'Aspiración']
        : ['Rest', 'Ice', 'Anti-inflammatories', 'Aspiration']
    }
  ]

  const treatmentApproach = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Integral' : 'Comprehensive Evaluation',
      description: locale === 'es'
        ? 'Examen físico detallado, historial médico e imágenes diagnósticas si es necesario'
        : 'Detailed physical exam, medical history, and diagnostic imaging if needed'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Tratamiento Conservador' : 'Conservative Treatment',
      description: locale === 'es'
        ? 'Fisioterapia, medicamentos antiinflamatorios, modificación de actividades'
        : 'Physical therapy, anti-inflammatory medications, activity modification'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Intervenciones Mínimas' : 'Minimally Invasive Interventions', 
      description: locale === 'es'
        ? 'Inyecciones de cortisona, PRP, ácido hialurónico, artroscopia'
        : 'Cortisone injections, PRP, hyaluronic acid, arthroscopy'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Cirugía si es Necesaria' : 'Surgery When Necessary',
      description: locale === 'es'
        ? 'Reemplazo de rodilla, reconstrucción ACL, reparación de menisco'
        : 'Knee replacement, ACL reconstruction, meniscus repair'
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
                ? 'Especialistas en Condiciones de Rodilla'
                : 'Knee Condition Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Atención experta para todas las condiciones de rodilla en DFW. Desde dolor artrítico hasta lesiones deportivas complejas, nuestros especialistas certificados brindan tratamientos conservadores y quirúrgicos avanzados.'
                : 'Expert care for all knee conditions across DFW. From arthritic pain to complex sports injuries, our board-certified specialists provide conservative and advanced surgical treatments.'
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
                <span>{locale === 'es' ? 'Certificados por la Junta' : 'Board Certified'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Resultados Comprobados' : 'Proven Outcomes'}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? '15 Ubicaciones DFW' : '15 DFW Locations'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Knee Conditions Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Condiciones de Rodilla que Tratamos' : 'Knee Conditions We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros especialistas ortopédicos tratan una amplia gama de condiciones de rodilla utilizando las técnicas más avanzadas disponibles.'
                : 'Our orthopedic specialists treat a comprehensive range of knee conditions using the most advanced techniques available.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {kneeConditions.map((condition, index) => (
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
                ? 'Seguimos un enfoque conservador primero, explorando todas las opciones no quirúrgicas antes de considerar la cirugía.'
                : 'We follow a conservative-first approach, exploring all non-surgical options before considering surgery.'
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
                {locale === 'es' ? '¿Cuándo Ver a un Especialista?' : 'When to See a Specialist?'}
              </h2>
              <div className="space-y-4">
                {[
                  locale === 'es' ? 'Dolor persistente por más de 2 semanas' : 'Persistent pain for more than 2 weeks',
                  locale === 'es' ? 'Hinchazón que no mejora' : 'Swelling that doesn\'t improve', 
                  locale === 'es' ? 'Inestabilidad o sensación de que la rodilla "cede"' : 'Instability or feeling of knee "giving way"',
                  locale === 'es' ? 'Incapacidad para soportar peso' : 'Inability to bear weight',
                  locale === 'es' ? 'Bloqueo o atascamiento de la rodilla' : 'Knee locking or catching',
                  locale === 'es' ? 'Deformidad visible' : 'Visible deformity'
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
                  {locale === 'es' ? 'Atención de Urgencia' : 'Urgent Care Available'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es'
                    ? 'Para lesiones agudas de rodilla, ofrecemos atención urgente el mismo día en nuestras clínicas.'
                    : 'For acute knee injuries, we offer same-day urgent care at our clinics.'
                  }
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Atención el mismo día' : 'Same-day care'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Especialistas disponibles' : 'Specialists available'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Diagnóstico por imágenes' : 'On-site imaging'}
                    </span>
                  </div>
                </div>
                <HealthcareButton
                  variant="urgent"
                  className="w-full mt-4"
                  icon={<Clock className="w-4 h-4" />}
                >
                  {locale === 'es' ? 'Atención Urgente' : 'Urgent Care'}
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
                  ? '¿Cuándo necesito un reemplazo de rodilla?' 
                  : 'When do I need knee replacement?',
                answer: locale === 'es'
                  ? 'El reemplazo de rodilla se considera cuando el tratamiento conservador no proporciona alivio adecuado y la artritis severa limita significativamente las actividades diarias.'
                  : 'Knee replacement is considered when conservative treatment doesn\'t provide adequate relief and severe arthritis significantly limits daily activities.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué tan exitosa es la cirugía ACL?'
                  : 'How successful is ACL surgery?',
                answer: locale === 'es'
                  ? 'La reconstrucción ACL tiene una tasa de éxito del 85-95% para regresar a las actividades deportivas, especialmente con rehabilitación adecuada.'
                  : 'ACL reconstruction has an 85-95% success rate for returning to sports activities, especially with proper rehabilitation.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuánto tiempo toma la recuperación?'
                  : 'How long does recovery take?',
                answer: locale === 'es'
                  ? 'El tiempo de recuperación varía: artroscopia (2-6 semanas), reconstrucción ACL (4-6 meses), reemplazo total de rodilla (3-6 meses).'
                  : 'Recovery time varies: arthroscopy (2-6 weeks), ACL reconstruction (4-6 months), total knee replacement (3-6 months).'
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
                ? 'Tome el primer paso hacia el alivio del dolor de rodilla'
                : 'Take the first step toward knee pain relief'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}