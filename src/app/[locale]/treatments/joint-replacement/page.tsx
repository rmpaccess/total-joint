import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Shield, Heart, Award } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface JointReplacementPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: JointReplacementPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Reemplazo Articular en DFW | Rodilla, Cadera - Cirugía Robótica y Enfoque Anterior'
    : 'Joint Replacement in DFW | Knee, Hip - Robotic Surgery & Anterior Approach'
    
  const description = locale === 'es'
    ? 'Reemplazo articular avanzado en DFW con cirugía robótica y enfoque anterior. Especialistas certificados en reemplazo de rodilla y cadera con recuperación rápida.'
    : 'Advanced joint replacement in DFW with robotic surgery and anterior approach. Board-certified knee and hip replacement specialists with rapid recovery.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'reemplazo de rodilla, reemplazo de cadera, cirugía robótica, enfoque anterior, artritis, Dallas, Fort Worth'
      : 'knee replacement, hip replacement, robotic surgery, anterior approach, arthritis, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function JointReplacementPage({ params }: JointReplacementPageProps) {
  const { locale } = await params

  const replacementTypes = [
    {
      title: locale === 'es' ? 'Reemplazo Total de Rodilla' : 'Total Knee Replacement',
      icon: '🦵',
      description: locale === 'es' 
        ? 'Reemplazo completo de la articulación de rodilla dañada con implantes de última generación'
        : 'Complete replacement of damaged knee joint with state-of-the-art implants',
      conditions: locale === 'es'
        ? ['Artritis severa', 'Daño articular', 'Dolor crónico', 'Limitación funcional']
        : ['Severe arthritis', 'Joint damage', 'Chronic pain', 'Functional limitation'],
      benefits: locale === 'es'
        ? ['Alivio del dolor', 'Movilidad mejorada', 'Calidad de vida', 'Durabilidad 20+ años']
        : ['Pain relief', 'Improved mobility', 'Quality of life', '20+ year durability']
    },
    {
      title: locale === 'es' ? 'Reemplazo Total de Cadera' : 'Total Hip Replacement',
      icon: '🦴',
      description: locale === 'es'
        ? 'Reemplazo completo de cadera usando enfoque anterior mínimamente invasivo'
        : 'Complete hip replacement using minimally invasive anterior approach',
      conditions: locale === 'es'
        ? ['Artritis de cadera', 'Necrosis avascular', 'Fracturas', 'Displasia congénita']
        : ['Hip arthritis', 'Avascular necrosis', 'Fractures', 'Congenital dysplasia'],
      benefits: locale === 'es'
        ? ['Sin corte muscular', 'Recuperación rápida', 'Menos dislocación', 'Marcha natural']
        : ['No muscle cutting', 'Rapid recovery', 'Less dislocation', 'Natural gait']
    },
    {
      title: locale === 'es' ? 'Reemplazo Parcial de Rodilla' : 'Partial Knee Replacement',
      icon: '🎯',
      description: locale === 'es'
        ? 'Reemplazo solo del compartimento dañado, preservando hueso y ligamentos sanos'
        : 'Replacement of only the damaged compartment, preserving healthy bone and ligaments',
      conditions: locale === 'es'
        ? ['Artritis unicompartimental', 'Cartílago localizado', 'Ligamentos intactos', 'Rango normal']
        : ['Unicompartmental arthritis', 'Localized cartilage', 'Intact ligaments', 'Normal range'],
      benefits: locale === 'es'
        ? ['Preserva anatomía', 'Sensación natural', 'Recuperación rápida', 'Menos invasivo']
        : ['Preserves anatomy', 'Natural feel', 'Faster recovery', 'Less invasive']
    },
    {
      title: locale === 'es' ? 'Cirugía de Revisión' : 'Revision Surgery',
      icon: '🔄',
      description: locale === 'es'
        ? 'Reemplazo o reparación de implantes previos que han fallado o se han desgastado'
        : 'Replacement or repair of previous implants that have failed or worn out',
      conditions: locale === 'es'
        ? ['Aflojamiento del implante', 'Desgaste', 'Infección', 'Dislocación recurrente']
        : ['Implant loosening', 'Wear', 'Infection', 'Recurrent dislocation'],
      benefits: locale === 'es'
        ? ['Restaura función', 'Alivia dolor', 'Mejora estabilidad', 'Expertise especializado']
        : ['Restores function', 'Relieves pain', 'Improves stability', 'Specialized expertise']
    }
  ]

  const roboticAdvantages = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: locale === 'es' ? 'Precisión Submilimétrica' : 'Sub-millimeter Precision',
      description: locale === 'es' 
        ? 'Colocación exacta del implante para alineación óptima y durabilidad'
        : 'Exact implant placement for optimal alignment and durability'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Preservación de Tejido' : 'Tissue Preservation',
      description: locale === 'es'
        ? 'Protege hueso sano y tejidos blandos durante el procedimiento'
        : 'Protects healthy bone and soft tissues during the procedure'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación Personalizada' : 'Personalized Recovery',
      description: locale === 'es'
        ? 'Plan de rehabilitación basado en tu anatomía específica'
        : 'Rehabilitation plan based on your specific anatomy'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: locale === 'es' ? 'Resultados Superiores' : 'Superior Outcomes',
      description: locale === 'es'
        ? 'Mejor función a largo plazo y satisfacción del paciente'
        : 'Better long-term function and patient satisfaction'
    }
  ]

  const recoveryMilestones = [
    {
      timeframe: locale === 'es' ? 'Día de la Cirugía' : 'Surgery Day',
      activities: locale === 'es' 
        ? ['Despertar en recuperación', 'Caminar con asistencia', 'Manejo del dolor', 'Educación inicial']
        : ['Wake up in recovery', 'Walking with assistance', 'Pain management', 'Initial education']
    },
    {
      timeframe: locale === 'es' ? '1-3 Días' : '1-3 Days',
      activities: locale === 'es'
        ? ['Alta hospitalaria', 'Fisioterapia en casa', 'Cuidado de herida', 'Ejercicios básicos']
        : ['Hospital discharge', 'Home physical therapy', 'Wound care', 'Basic exercises']
    },
    {
      timeframe: locale === 'es' ? '2-6 Semanas' : '2-6 Weeks',
      activities: locale === 'es'
        ? ['Fisioterapia formal', 'Manejo doméstico', 'Conducir (cadera)', 'Regreso al trabajo']
        : ['Formal physical therapy', 'Household management', 'Driving (hip)', 'Return to work']
    },
    {
      timeframe: locale === 'es' ? '6-12 Semanas' : '6-12 Weeks',
      activities: locale === 'es'
        ? ['Actividades normales', 'Ejercicio de bajo impacto', 'Viajes', 'Deportes recreativos']
        : ['Normal activities', 'Low-impact exercise', 'Travel', 'Recreational sports']
    },
    {
      timeframe: locale === 'es' ? '3-6 Meses' : '3-6 Months',
      activities: locale === 'es'
        ? ['Recuperación completa', 'Todos los deportes', 'Trabajo físico', 'Seguimiento final']
        : ['Full recovery', 'All sports', 'Physical work', 'Final follow-up']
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
                ? 'Reemplazo Articular Avanzado'
                : 'Advanced Joint Replacement'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Reemplazo de rodilla y cadera de última generación en DFW. Cirugía robótica, enfoque anterior y protocolo ERAS para la recuperación más rápida posible.'
                : 'State-of-the-art knee and hip replacement in DFW. Robotic surgery, anterior approach, and ERAS protocol for the fastest possible recovery.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Programar Consulta' : 'Schedule Consultation'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex justify-center items-center space-x-8 text-sm">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Cirugía Robótica' : 'Robotic Surgery'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Enfoque Anterior' : 'Anterior Approach'}</span>
              </div>
              <div className="flex items-center">
                <Timer className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Recuperación Rápida' : 'Rapid Recovery'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Replacement Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Tipos de Reemplazo Articular' : 'Types of Joint Replacement'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ofrecemos una gama completa de procedimientos de reemplazo articular para restaurar la función y aliviar el dolor.'
                : 'We offer a comprehensive range of joint replacement procedures to restore function and relieve pain.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {replacementTypes.map((type, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{type.icon}</div>
                  <CardTitle level={3}>{type.title}</CardTitle>
                  <p className="text-gray-600 text-sm mt-2">{type.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Condiciones:' : 'Conditions:'}
                      </h4>
                      <ul className="space-y-1">
                        {type.conditions.map((condition, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-center">
                            <AlertCircle className="w-3 h-3 text-red-500 mr-2 flex-shrink-0" />
                            {condition}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Beneficios:' : 'Benefits:'}
                      </h4>
                      <ul className="space-y-1">
                        {type.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-center">
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Robotic Surgery Advantages */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas de la Cirugía Robótica' : 'Robotic Surgery Advantages'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Tecnología robótica de vanguardia para precisión y resultados superiores en reemplazo articular.'
                : 'Cutting-edge robotic technology for precision and superior outcomes in joint replacement.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {roboticAdvantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6">
                <div className="flex-shrink-0 p-3 bg-blue-100 rounded-lg text-blue-600">
                  {advantage.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{advantage.title}</h3>
                  <p className="text-gray-600">{advantage.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recovery Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Su camino hacia la recuperación completa con nuestro protocolo ERAS optimizado.'
                : 'Your path to full recovery with our optimized ERAS protocol.'
              }
            </p>
          </div>
          
          <div className="space-y-8">
            {recoveryMilestones.map((milestone, index) => (
              <div key={index} className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex-shrink-0 w-full md:w-32">
                  <div className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center font-semibold">
                    {milestone.timeframe}
                  </div>
                </div>
                <Card className="flex-1">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {milestone.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-gray-700">{activity}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Candidacy Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {locale === 'es' ? '¿Es Candidato para Reemplazo Articular?' : 'Are You a Candidate for Joint Replacement?'}
              </h2>
              <div className="space-y-4">
                {[
                  locale === 'es' ? 'Dolor severo que limita actividades diarias' : 'Severe pain limiting daily activities',
                  locale === 'es' ? 'Rigidez articular significativa' : 'Significant joint stiffness',
                  locale === 'es' ? 'Tratamiento conservador ha fallado' : 'Conservative treatment has failed',
                  locale === 'es' ? 'Dificultad para dormir debido al dolor' : 'Difficulty sleeping due to pain',
                  locale === 'es' ? 'Limitación para trabajar o hacer ejercicio' : 'Limitation in work or exercise',
                  locale === 'es' ? 'Radiografías muestran artritis severa' : 'X-rays show severe arthritis'
                ].map((sign, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{sign}</span>
                  </div>
                ))}
              </div>
            </div>
            <Card variant="medical">
              <CardHeader>
                <CardTitle>
                  {locale === 'es' ? 'Evaluación Gratuita' : 'Free Evaluation'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es'
                    ? 'Nuestros especialistas certificados evaluarán su condición y determinarán si el reemplazo articular es adecuado para usted.'
                    : 'Our board-certified specialists will evaluate your condition and determine if joint replacement is right for you.'
                  }
                </p>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <User className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Consulta especializada' : 'Specialist consultation'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <Activity className="w-4 h-4 text-green-600 mr-2" />
                    <span className="text-sm">
                      {locale === 'es' ? 'Revisión de imágenes' : 'Imaging review'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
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
                  ? '¿Cuánto dura un reemplazo articular?' 
                  : 'How long does a joint replacement last?',
                answer: locale === 'es'
                  ? 'Los reemplazos articulares modernos duran típicamente 20-30 años o más. La longevidad depende de factores como la edad, nivel de actividad y cuidado del implante.'
                  : 'Modern joint replacements typically last 20-30 years or more. Longevity depends on factors like age, activity level, and implant care.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué es el protocolo ERAS?'
                  : 'What is ERAS protocol?',
                answer: locale === 'es'
                  ? 'Enhanced Recovery After Surgery (ERAS) es un enfoque basado en evidencia que acelera la recuperación a través de optimización preoperatoria, técnicas quirúrgicas avanzadas y rehabilitación temprana.'
                  : 'Enhanced Recovery After Surgery (ERAS) is an evidence-based approach that accelerates recovery through preoperative optimization, advanced surgical techniques, and early rehabilitation.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuándo puedo regresar a los deportes?'
                  : 'When can I return to sports?',
                answer: locale === 'es'
                  ? 'La mayoría de pacientes pueden regresar a deportes de bajo impacto en 6-12 semanas y deportes de alto impacto en 3-6 meses, dependiendo de la sanación individual y la fisioterapia.'
                  : 'Most patients can return to low-impact sports in 6-12 weeks and high-impact sports in 3-6 months, depending on individual healing and physical therapy progress.'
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
              {locale === 'es' ? 'Comience su Camino hacia la Recuperación' : 'Start Your Journey to Recovery'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Programe su consulta para reemplazo articular hoy'
                : 'Schedule your joint replacement consultation today'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}