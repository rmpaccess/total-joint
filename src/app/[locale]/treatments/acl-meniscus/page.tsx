import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface ACLMeniscusPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ACLMeniscusPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Reparación de ACL y Menisco en DFW | Cirugía de Rodilla Especializada'
    : 'ACL & Meniscus Repair in DFW | Specialized Knee Surgery'
    
  const description = locale === 'es'
    ? 'Reparación experta de ACL y menisco en DFW por cirujanos ortopédicos certificados. Técnicas mínimamente invasivas, recuperación acelerada y regreso al deporte.'
    : 'Expert ACL and meniscus repair in DFW by board-certified orthopedic surgeons. Minimally invasive techniques, accelerated recovery, and return to sport.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'reparación ACL, cirugía menisco, lesión rodilla, ligamento cruzado anterior, Dallas, Fort Worth'
      : 'ACL repair, meniscus surgery, knee injury, anterior cruciate ligament, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function ACLMeniscusPage({ params }: ACLMeniscusPageProps) {
  const { locale } = await params

  const procedures = [
    {
      title: locale === 'es' ? 'Reconstrucción de ACL' : 'ACL Reconstruction',
      icon: '🦵',
      description: locale === 'es'
        ? 'Reemplazo del ligamento cruzado anterior dañado usando injerto propio o de donante'
        : 'Replacement of damaged anterior cruciate ligament using your own graft or donor tissue',
      techniques: locale === 'es' 
        ? ['Injerto de tendón patelar', 'Injerto de isquiotibiales', 'Injerto de donante', 'Técnica todo-dentro']
        : ['Patellar tendon graft', 'Hamstring graft', 'Donor graft', 'All-inside technique'],
      recoveryTime: locale === 'es' ? '4-6 meses' : '4-6 months',
      successRate: '95%+'
    },
    {
      title: locale === 'es' ? 'Reparación de Menisco' : 'Meniscus Repair',
      icon: '🔧',
      description: locale === 'es'
        ? 'Reparación o recorte del cartílago meniscal dañado para restaurar la función normal'
        : 'Repair or trimming of damaged meniscal cartilage to restore normal function',
      techniques: locale === 'es'
        ? ['Reparación artroscópica', 'Meniscectomía parcial', 'Sutura meniscal', 'Trasplante meniscal']
        : ['Arthroscopic repair', 'Partial meniscectomy', 'Meniscal suturing', 'Meniscal transplant'],
      recoveryTime: locale === 'es' ? '6-12 semanas' : '6-12 weeks',
      successRate: '90%+'
    }
  ]

  const injuryTypes = [
    {
      injury: locale === 'es' ? 'Lesión Deportiva Aguda' : 'Acute Sports Injury',
      description: locale === 'es' 
        ? 'Lesión súbita durante cambio de dirección, aterrizaje o contacto'
        : 'Sudden injury during direction change, landing, or contact',
      symptoms: locale === 'es'
        ? ['Chasquido audible', 'Dolor severo inmediato', 'Hinchazón rápida', 'Inestabilidad']
        : ['Audible pop', 'Immediate severe pain', 'Rapid swelling', 'Instability'],
      urgency: locale === 'es' ? 'Evaluación inmediata' : 'Immediate evaluation'
    },
    {
      injury: locale === 'es' ? 'Degeneración Meniscal' : 'Meniscal Degeneration',
      description: locale === 'es'
        ? 'Desgaste gradual del menisco por edad o actividad repetitiva'
        : 'Gradual wear of meniscus from age or repetitive activity',
      symptoms: locale === 'es'
        ? ['Dolor gradual', 'Rigidez matutina', 'Trabazón ocasional', 'Hinchazón leve']
        : ['Gradual pain', 'Morning stiffness', 'Occasional locking', 'Mild swelling'],
      urgency: locale === 'es' ? 'Consulta programada' : 'Scheduled consultation'
    }
  ]

  const recoveryPhases = [
    {
      phase: '1',
      timeframe: locale === 'es' ? '0-2 Semanas' : '0-2 Weeks',
      title: locale === 'es' ? 'Protección' : 'Protection',
      goals: locale === 'es'
        ? ['Controlar inflamación', 'Proteger la reparación', 'Movilidad básica']
        : ['Control inflammation', 'Protect repair', 'Basic mobility'],
      activities: locale === 'es'
        ? ['Muletas', 'Hielo/compresión', 'Ejercicios tobillo']
        : ['Crutches', 'Ice/compression', 'Ankle exercises']
    },
    {
      phase: '2',
      timeframe: locale === 'es' ? '2-6 Semanas' : '2-6 Weeks',
      title: locale === 'es' ? 'Movilización' : 'Mobilization',
      goals: locale === 'es'
        ? ['Rango de movimiento', 'Fortaleza básica', 'Caminar normal']
        : ['Range of motion', 'Basic strength', 'Normal walking'],
      activities: locale === 'es'
        ? ['Fisioterapia', 'Bicicleta estática', 'Piscina']
        : ['Physical therapy', 'Stationary bike', 'Pool therapy']
    },
    {
      phase: '3', 
      timeframe: locale === 'es' ? '6-12 Semanas' : '6-12 Weeks',
      title: locale === 'es' ? 'Fortalecimiento' : 'Strengthening',
      goals: locale === 'es'
        ? ['Fuerza muscular', 'Estabilidad', 'Actividades diarias']
        : ['Muscle strength', 'Stability', 'Daily activities'],
      activities: locale === 'es'
        ? ['Ejercicios resistencia', 'Entrenamiento balance', 'Actividad laboral']
        : ['Resistance exercises', 'Balance training', 'Work activities']
    },
    {
      phase: '4',
      timeframe: locale === 'es' ? '3-6 Meses' : '3-6 Months',
      title: locale === 'es' ? 'Regreso al Deporte' : 'Return to Sport',
      goals: locale === 'es'
        ? ['Potencia específica', 'Agilidad', 'Confianza deportiva']
        : ['Sport-specific power', 'Agility', 'Sport confidence'],
      activities: locale === 'es'
        ? ['Pliometría', 'Cortes/saltos', 'Deporte progresivo']
        : ['Plyometrics', 'Cutting/jumping', 'Progressive sport']
    }
  ]

  const advantages = [
    {
      icon: <Target className="w-6 h-6" />,
      title: locale === 'es' ? 'Precisión Artroscópica' : 'Arthroscopic Precision',
      description: locale === 'es'
        ? 'Técnica mínimamente invasiva con visualización directa para reparación exacta'
        : 'Minimally invasive technique with direct visualization for precise repair'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación Acelerada' : 'Accelerated Recovery',
      description: locale === 'es'
        ? 'Protocolos modernos de rehabilitación para regreso más rápido a actividades'
        : 'Modern rehabilitation protocols for faster return to activities'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: locale === 'es' ? 'Preservación de Tejido' : 'Tissue Preservation',
      description: locale === 'es'
        ? 'Técnicas que preservan el máximo tejido sano posible'
        : 'Techniques that preserve maximum healthy tissue possible'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Estabilidad Duradera' : 'Long-lasting Stability',
      description: locale === 'es'
        ? 'Resultados duraderos que permiten regreso completo al nivel deportivo previo'
        : 'Long-lasting results allowing full return to previous athletic level'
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
                ? 'Reparación Experta de ACL y Menisco'
                : 'Expert ACL & Meniscus Repair'
              }
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Cirugía avanzada de rodilla por especialistas certificados. Técnicas mínimamente invasivas, recuperación acelerada y regreso completo al deporte que amas.'
                : 'Advanced knee surgery by board-certified specialists. Minimally invasive techniques, accelerated recovery, and complete return to the sport you love.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Consulta Urgente' : 'Urgent Consultation'}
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
                <span>{locale === 'es' ? 'Evaluación Mismo Día' : 'Same-Day Evaluation'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? '95%+ Éxito' : '95%+ Success Rate'}</span>
              </div>
              <div className="flex items-center">
                <Target className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Regreso al Deporte' : 'Return to Sport'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Procedure Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Procedimientos Especializados' : 'Specialized Procedures'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ofrecemos técnicas quirúrgicas avanzadas para reparar lesiones de ACL y menisco con los mejores resultados.'
                : 'We offer advanced surgical techniques to repair ACL and meniscus injuries with optimal outcomes.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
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
                      {locale === 'es' ? 'Técnicas Disponibles:' : 'Available Techniques:'}
                    </h4>
                    <ul className="space-y-2">
                      {procedure.techniques.map((technique, idx) => (
                        <li key={idx} className="text-gray-600 flex items-center">
                          <CheckCircle className="w-4 h-4 text-blue-600 mr-3 flex-shrink-0" />
                          {technique}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{procedure.recoveryTime}</div>
                      <div className="text-sm text-gray-500">
                        {locale === 'es' ? 'Tiempo de Recuperación' : 'Recovery Time'}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{procedure.successRate}</div>
                      <div className="text-sm text-gray-500">
                        {locale === 'es' ? 'Tasa de Éxito' : 'Success Rate'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Injury Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Tipos de Lesiones que Tratamos' : 'Types of Injuries We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Desde lesiones deportivas agudas hasta degeneración crónica, ofrecemos tratamiento especializado.'
                : 'From acute sports injuries to chronic degeneration, we provide specialized treatment.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {injuryTypes.map((injury, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={3}>{injury.injury}</CardTitle>
                  <p className="text-gray-600">{injury.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {locale === 'es' ? 'Síntomas Comunes:' : 'Common Symptoms:'}
                    </h4>
                    <ul className="grid grid-cols-2 gap-1">
                      {injury.symptoms.map((symptom, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <AlertCircle className="w-3 h-3 text-orange-500 mr-2 flex-shrink-0" />
                          {symptom}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">
                        {locale === 'es' ? 'Urgencia:' : 'Urgency:'}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        injury.urgency.includes(locale === 'es' ? 'inmediata' : 'Immediate')
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {injury.urgency}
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
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Un programa de rehabilitación estructurado para optimizar su recuperación y regreso al deporte.'
                : 'A structured rehabilitation program to optimize your recovery and return to sport.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recoveryPhases.map((phase, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    {phase.phase}
                  </div>
                  <CardTitle level={3} className="text-blue-600">{phase.title}</CardTitle>
                  <p className="text-sm text-gray-500">{phase.timeframe}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Objetivos:' : 'Goals:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.goals.map((goal, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <Target className="w-3 h-3 text-blue-500 mr-2" />
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Actividades:' : 'Activities:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.activities.map((activity, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <Activity className="w-3 h-3 text-green-500 mr-2" />
                          {activity}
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

      {/* Advantages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas de Nuestro Enfoque' : 'Advantages of Our Approach'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Técnicas avanzadas y cuidado integral para los mejores resultados posibles.'
                : 'Advanced techniques and comprehensive care for the best possible outcomes.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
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
                  ? '¿Cuándo puedo regresar al deporte después de cirugía de ACL?' 
                  : 'When can I return to sports after ACL surgery?',
                answer: locale === 'es'
                  ? 'Generalmente 4-6 meses con rehabilitación completa. El tiempo exacto depende de su progreso, tipo de deporte y pruebas de función específicas.'
                  : 'Generally 4-6 months with complete rehabilitation. Exact timing depends on your progress, sport type, and specific functional testing.'
              },
              {
                question: locale === 'es'
                  ? '¿Necesito cirugía para un desgarro de menisco?'
                  : 'Do I need surgery for a meniscus tear?',
                answer: locale === 'es'
                  ? 'Depende del tipo, ubicación y tamaño del desgarro. Desgarros pequeños en la zona exterior pueden sanar sin cirugía, mientras que desgarros complejos requieren reparación.'
                  : 'It depends on the type, location, and size of the tear. Small tears in the outer zone may heal without surgery, while complex tears require repair.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué tan dolorosa es la recuperación?'
                  : 'How painful is the recovery?',
                answer: locale === 'es'
                  ? 'El dolor es manejable con medicamentos modernos. La mayoría experimenta dolor moderado los primeros días, que disminuye significativamente en la primera semana.'
                  : 'Pain is manageable with modern medications. Most experience moderate pain for the first few days, which decreases significantly within the first week.'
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
              {locale === 'es' ? 'Programe su Evaluación' : 'Schedule Your Evaluation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Obtenga un diagnóstico preciso y un plan de tratamiento personalizado'
                : 'Get an accurate diagnosis and personalized treatment plan'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}