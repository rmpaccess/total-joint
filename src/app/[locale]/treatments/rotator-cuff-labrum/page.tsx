import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, Settings } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface RotatorCuffLabromPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: RotatorCuffLabromPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Cirugía de Manguito Rotador y Labrum en DFW | Especialistas de Hombro'
    : 'Rotator Cuff & Labrum Surgery in DFW | Shoulder Specialists'
    
  const description = locale === 'es'
    ? 'Cirugía experta de manguito rotador y labrum en DFW por especialistas certificados de hombro. Técnicas artroscópicas avanzadas y recuperación acelerada.'
    : 'Expert rotator cuff and labrum surgery in DFW by board-certified shoulder specialists. Advanced arthroscopic techniques and accelerated recovery.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'cirugía manguito rotador, reparación labrum hombro, artroscopia hombro, especialista hombro Dallas, Fort Worth'
      : 'rotator cuff surgery, shoulder labrum repair, shoulder arthroscopy, shoulder specialist Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function RotatorCuffLabrumPage({ params }: RotatorCuffLabromPageProps) {
  const { locale } = await params

  const procedures = [
    {
      title: locale === 'es' ? 'Reparación de Manguito Rotador' : 'Rotator Cuff Repair',
      icon: '💪',
      description: locale === 'es'
        ? 'Reparación artroscópica de tendones desgarrados del manguito rotador para restaurar fuerza y función'
        : 'Arthroscopic repair of torn rotator cuff tendons to restore strength and function',
      conditions: locale === 'es' 
        ? ['Desgarros parciales', 'Desgarros completos', 'Desgarros masivos', 'Tendinitis crónica']
        : ['Partial tears', 'Full-thickness tears', 'Massive tears', 'Chronic tendinitis'],
      techniques: locale === 'es'
        ? ['Reparación artroscópica', 'Reparación de doble hilera', 'Transferencias tendinosas', 'Parches biológicos']
        : ['Arthroscopic repair', 'Double-row repair', 'Tendon transfers', 'Biological patches'],
      recoveryTime: locale === 'es' ? '3-6 meses' : '3-6 months'
    },
    {
      title: locale === 'es' ? 'Reparación de Labrum' : 'Labrum Repair',
      icon: '🔧',
      description: locale === 'es'
        ? 'Reparación del cartílago labral para restaurar estabilidad y eliminar dolor de hombro'
        : 'Repair of labral cartilage to restore stability and eliminate shoulder pain',
      conditions: locale === 'es'
        ? ['Lesiones SLAP', 'Inestabilidad anterior', 'Inestabilidad posterior', 'Lesiones Bankart']
        : ['SLAP lesions', 'Anterior instability', 'Posterior instability', 'Bankart lesions'],
      techniques: locale === 'es'
        ? ['Reparación SLAP', 'Reparación Bankart', 'Capsulorrafia', 'Remplissage']
        : ['SLAP repair', 'Bankart repair', 'Capsulorrhaphy', 'Remplissage'],
      recoveryTime: locale === 'es' ? '4-6 meses' : '4-6 months'
    }
  ]

  const symptoms = [
    {
      category: locale === 'es' ? 'Síntomas de Manguito Rotador' : 'Rotator Cuff Symptoms',
      signs: locale === 'es'
        ? ['Dolor nocturno', 'Debilidad al levantar brazo', 'Dolor al alcanzar arriba', 'Crujidos en el hombro']
        : ['Night pain', 'Weakness lifting arm', 'Pain reaching overhead', 'Shoulder grinding'],
      severity: locale === 'es' ? 'Moderado a severo' : 'Moderate to severe'
    },
    {
      category: locale === 'es' ? 'Síntomas de Labrum' : 'Labrum Symptoms', 
      signs: locale === 'es'
        ? ['Dislocaciones recurrentes', 'Sensación de inestabilidad', 'Dolor con movimientos', 'Chasquidos/trabazones']
        : ['Recurrent dislocations', 'Feeling of instability', 'Pain with movement', 'Catching/locking'],
      severity: locale === 'es' ? 'Variable' : 'Variable'
    }
  ]

  const recoveryMilestones = [
    {
      week: '0-6',
      phase: locale === 'es' ? 'Protección' : 'Protection',
      activities: locale === 'es'
        ? ['Uso de cabestrillo', 'Ejercicios pendulares', 'Movimientos pasivos']
        : ['Sling use', 'Pendulum exercises', 'Passive motion'],
      restrictions: locale === 'es'
        ? ['No levantar peso', 'Evitar movimientos activos', 'Proteger reparación']
        : ['No lifting', 'Avoid active motion', 'Protect repair']
    },
    {
      week: '6-12',
      phase: locale === 'es' ? 'Movilización' : 'Mobilization', 
      activities: locale === 'es'
        ? ['Rango de movimiento activo', 'Ejercicios suaves', 'Terapia manual']
        : ['Active range of motion', 'Gentle exercises', 'Manual therapy'],
      restrictions: locale === 'es'
        ? ['Cargas ligeras solamente', 'Evitar resistencia', 'Movimientos controlados']
        : ['Light loads only', 'Avoid resistance', 'Controlled movements']
    },
    {
      week: '12-20',
      phase: locale === 'es' ? 'Fortalecimiento' : 'Strengthening',
      activities: locale === 'es'
        ? ['Ejercicios de resistencia', 'Fortalecimiento progresivo', 'Actividades funcionales']
        : ['Resistance exercises', 'Progressive strengthening', 'Functional activities'],
      restrictions: locale === 'es'
        ? ['Evitar deportes', 'Cargas moderadas', 'Sin movimientos bruscos']
        : ['Avoid sports', 'Moderate loads', 'No sudden movements']
    },
    {
      week: '20+',
      phase: locale === 'es' ? 'Regreso a Actividad' : 'Return to Activity',
      activities: locale === 'es'
        ? ['Deportes recreativos', 'Trabajo completo', 'Actividades sin restricción']
        : ['Recreational sports', 'Full work', 'Unrestricted activities'], 
      restrictions: locale === 'es'
        ? ['Progresión gradual', 'Escuchar al cuerpo', 'Seguimiento médico']
        : ['Gradual progression', 'Listen to body', 'Medical follow-up']
    }
  ]

  const advantages = [
    {
      icon: <Settings className="w-6 h-6" />,
      title: locale === 'es' ? 'Técnica Artroscópica' : 'Arthroscopic Technique',
      description: locale === 'es'
        ? 'Cirugía mínimamente invasiva con incisiones pequeñas y recuperación más rápida'
        : 'Minimally invasive surgery with small incisions and faster recovery'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: locale === 'es' ? 'Reparación Precisa' : 'Precise Repair',
      description: locale === 'es'
        ? 'Visualización directa permite reparación exacta de todos los componentes dañados'
        : 'Direct visualization allows precise repair of all damaged components'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: locale === 'es' ? 'Preservación de Tejido' : 'Tissue Preservation',
      description: locale === 'es'
        ? 'Técnicas que preservan estructuras normales y maximizan la curación'
        : 'Techniques that preserve normal structures and maximize healing'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: locale === 'es' ? 'Rehabilitación Acelerada' : 'Accelerated Rehabilitation',
      description: locale === 'es'
        ? 'Protocolos modernos permiten regreso más rápido a actividades normales'
        : 'Modern protocols allow faster return to normal activities'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 to-purple-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Cirugía Experta de Manguito Rotador y Labrum'
                : 'Expert Rotator Cuff & Labrum Surgery'
              }
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Reparación artroscópica avanzada de hombro por especialistas certificados. Técnicas de vanguardia para restaurar fuerza, estabilidad y función completa.'
                : 'Advanced arthroscopic shoulder repair by board-certified specialists. Cutting-edge techniques to restore strength, stability, and full function.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Evaluación Especializada' : 'Specialist Evaluation'}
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
                <span>{locale === 'es' ? 'Artroscópico' : 'Arthroscopic'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Especialistas Certificados' : 'Board-Certified Specialists'}</span>
              </div>
              <div className="flex items-center">
                <Target className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Resultados Superiores' : 'Superior Outcomes'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Procedures Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Procedimientos Especializados' : 'Specialized Procedures'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ofrecemos reparación artroscópica avanzada para restaurar la función completa del hombro.'
                : 'We offer advanced arthroscopic repair to restore complete shoulder function.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {procedures.map((procedure, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{procedure.icon}</div>
                  <CardTitle level={2}>{procedure.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600">{procedure.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Condiciones Tratadas:' : 'Conditions Treated:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {procedure.conditions.map((condition, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-purple-600 mr-2 flex-shrink-0" />
                          {condition}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Técnicas Disponibles:' : 'Available Techniques:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {procedure.techniques.map((technique, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <Settings className="w-3 h-3 text-blue-600 mr-2 flex-shrink-0" />
                          {technique}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t text-center">
                    <div className="text-2xl font-bold text-purple-600">{procedure.recoveryTime}</div>
                    <div className="text-sm text-gray-500">
                      {locale === 'es' ? 'Tiempo de Recuperación Típico' : 'Typical Recovery Time'}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Symptoms Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Síntomas que Requieren Atención' : 'Symptoms Requiring Attention'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Reconozca los signos que indican la necesidad de evaluación especializada.'
                : 'Recognize the signs that indicate the need for specialist evaluation.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {symptoms.map((symptomGroup, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={3}>{symptomGroup.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    {symptomGroup.signs.map((sign, idx) => (
                      <li key={idx} className="text-gray-600 flex items-center">
                        <AlertCircle className="w-4 h-4 text-orange-500 mr-3 flex-shrink-0" />
                        {sign}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">
                        {locale === 'es' ? 'Severidad Típica:' : 'Typical Severity:'}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                        {symptomGroup.severity}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recovery Timeline */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Una rehabilitación estructurada en fases para optimizar la curación y recuperación funcional.'
                : 'A structured phased rehabilitation to optimize healing and functional recovery.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recoveryMilestones.map((milestone, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="text-lg font-bold text-purple-600 mb-2">
                    {locale === 'es' ? 'Semanas' : 'Weeks'} {milestone.week}
                  </div>
                  <CardTitle level={3} className="text-purple-700">{milestone.phase}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Actividades:' : 'Activities:'}
                    </h4>
                    <ul className="space-y-1">
                      {milestone.activities.map((activity, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Restricciones:' : 'Restrictions:'}
                    </h4>
                    <ul className="space-y-1">
                      {milestone.restrictions.map((restriction, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <AlertCircle className="w-3 h-3 text-orange-500 mr-2" />
                          {restriction}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas de Nuestro Enfoque' : 'Advantages of Our Approach'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Técnicas artroscópicas avanzadas combinadas con cuidado integral.'
                : 'Advanced arthroscopic techniques combined with comprehensive care.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 p-3 bg-purple-100 rounded-lg text-purple-600">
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
                  ? '¿Cuánto tiempo lleva la cirugía de manguito rotador?' 
                  : 'How long does rotator cuff surgery take?',
                answer: locale === 'es'
                  ? 'Típicamente 1-2 horas dependiendo del tamaño y complejidad del desgarro. La mayoría son procedimientos ambulatorios con alta el mismo día.'
                  : 'Typically 1-2 hours depending on the size and complexity of the tear. Most are outpatient procedures with same-day discharge.'
              },
              {
                question: locale === 'es'
                  ? '¿Puedo evitar la cirugía con terapia física?'
                  : 'Can I avoid surgery with physical therapy?',
                answer: locale === 'es'
                  ? 'Desgarros parciales pueden mejorar con terapia conservativa. Desgarros completos usualmente requieren reparación quirúrgica para recuperación funcional completa.'
                  : 'Partial tears may improve with conservative therapy. Full-thickness tears usually require surgical repair for complete functional recovery.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué tan exitosa es la cirugía de labrum?'
                  : 'How successful is labrum surgery?',
                answer: locale === 'es'
                  ? 'Las tasas de éxito son altas (85-95%) para lesiones apropiadas. Los resultados dependen del tipo de lesión, edad del paciente y adherencia a la rehabilitación.'
                  : 'Success rates are high (85-95%) for appropriate lesions. Results depend on lesion type, patient age, and adherence to rehabilitation.'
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
                ? 'Obtenga una evaluación especializada y opciones de tratamiento personalizadas'
                : 'Get a specialist evaluation and personalized treatment options'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}