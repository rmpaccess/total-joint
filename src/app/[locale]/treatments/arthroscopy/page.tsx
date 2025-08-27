import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Eye, Timer, Shield } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface ArthroscopyPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ArthroscopyPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Cirugía Artroscópica en DFW | Rodilla, Hombro, Cadera - Mínimamente Invasiva'
    : 'Arthroscopic Surgery in DFW | Knee, Shoulder, Hip - Minimally Invasive'
    
  const description = locale === 'es'
    ? 'Cirugía artroscópica mínimamente invasiva en DFW por especialistas certificados. Artroscopia de rodilla, hombro y cadera con recuperación más rápida y menos dolor.'
    : 'Minimally invasive arthroscopic surgery in DFW by board-certified specialists. Knee, shoulder, and hip arthroscopy with faster recovery and less pain.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'artroscopia, cirugía mínimamente invasiva, artroscopia rodilla, artroscopia hombro, artroscopia cadera, Dallas, Fort Worth'
      : 'arthroscopy, minimally invasive surgery, knee arthroscopy, shoulder arthroscopy, hip arthroscopy, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function ArthroscopyPage({ params }: ArthroscopyPageProps) {
  const { locale } = await params

  const arthroscopyProcedures = [
    {
      title: locale === 'es' ? 'Artroscopia de Rodilla' : 'Knee Arthroscopy',
      icon: '🦵',
      conditions: locale === 'es' 
        ? ['Desgarro de menisco', 'Limpieza de cartílago', 'Extracción de cuerpos sueltos', 'Sinovectomía']
        : ['Meniscus tears', 'Cartilage cleanup', 'Loose body removal', 'Synovectomy'],
      benefits: locale === 'es'
        ? ['Incisiones pequeñas', 'Recuperación rápida', 'Menos dolor', 'Alta el mismo día']
        : ['Small incisions', 'Quick recovery', 'Less pain', 'Same-day discharge']
    },
    {
      title: locale === 'es' ? 'Artroscopia de Hombro' : 'Shoulder Arthroscopy',
      icon: '💪',
      conditions: locale === 'es'
        ? ['Reparación manguito rotador', 'Reparación del labrum', 'Descompresión subacromial', 'Liberación capsular']
        : ['Rotator cuff repair', 'Labral repair', 'Subacromial decompression', 'Capsular release'],
      benefits: locale === 'es'
        ? ['Técnica precisa', 'Preserva tejido sano', 'Movilización temprana', 'Cicatrices mínimas']
        : ['Precise technique', 'Preserves healthy tissue', 'Early mobilization', 'Minimal scarring']
    },
    {
      title: locale === 'es' ? 'Artroscopia de Cadera' : 'Hip Arthroscopy',
      icon: '🦴',
      conditions: locale === 'es'
        ? ['Reparación del labrum', 'Corrección FAI', 'Extracción de cuerpos sueltos', 'Sinovectomía']
        : ['Labral repair', 'FAI correction', 'Loose body removal', 'Synovectomy'],
      benefits: locale === 'es'
        ? ['Preserva anatomía', 'Recuperación más rápida', 'Menos invasivo', 'Resultados superiores']
        : ['Preserves anatomy', 'Faster recovery', 'Less invasive', 'Superior outcomes']
    }
  ]

  const procedureSteps = [
    {
      step: '1',
      title: locale === 'es' ? 'Preparación' : 'Preparation',
      description: locale === 'es'
        ? 'Anestesia y posicionamiento del paciente en la sala de operaciones estéril'
        : 'Anesthesia and patient positioning in sterile operating room'
    },
    {
      step: '2', 
      title: locale === 'es' ? 'Inserción del Artroscopio' : 'Arthroscope Insertion',
      description: locale === 'es'
        ? 'Pequeñas incisiones (portales) y inserción de la cámara de alta definición'
        : 'Small incisions (portals) and insertion of high-definition camera'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Diagnóstico y Reparación' : 'Diagnosis and Repair', 
      description: locale === 'es'
        ? 'Evaluación visual directa y reparación usando instrumentos especializados'
        : 'Direct visual assessment and repair using specialized instruments'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Cierre y Recuperación' : 'Closure and Recovery',
      description: locale === 'es'
        ? 'Cierre de portales con suturas pequeñas y traslado a recuperación'
        : 'Portal closure with small sutures and transfer to recovery'
    }
  ]

  const advantages = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: locale === 'es' ? 'Visualización Superior' : 'Superior Visualization',
      description: locale === 'es' 
        ? 'Cámara de alta definición permite ver detalles que no son posibles con cirugía abierta'
        : 'High-definition camera allows seeing details not possible with open surgery'
    },
    {
      icon: <Timer className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación Rápida' : 'Rapid Recovery',
      description: locale === 'es'
        ? 'Regreso más rápido a las actividades diarias y deportes comparado con cirugía abierta'
        : 'Faster return to daily activities and sports compared to open surgery'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Menor Riesgo' : 'Lower Risk',
      description: locale === 'es'
        ? 'Menor riesgo de infección, sangrado y complicaciones postoperatorias'
        : 'Lower risk of infection, bleeding, and post-operative complications'
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: locale === 'es' ? 'Preservación de Tejido' : 'Tissue Preservation',
      description: locale === 'es'
        ? 'Preserva estructuras normales mientras repara solo el área dañada'
        : 'Preserves normal structures while repairing only the damaged area'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Cirugía Artroscópica Mínimamente Invasiva'
                : 'Minimally Invasive Arthroscopic Surgery'
              }
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Técnica quirúrgica de vanguardia que permite reparaciones precisas con incisiones mínimas. Nuestros cirujanos certificados ofrecen artroscopia avanzada de rodilla, hombro y cadera.'
                : 'State-of-the-art surgical technique allowing precise repairs with minimal incisions. Our board-certified surgeons offer advanced knee, shoulder, and hip arthroscopy.'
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
                <span>{locale === 'es' ? 'Mínimamente Invasivo' : 'Minimally Invasive'}</span>
              </div>
              <div className="flex items-center">
                <Activity className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Alta el Mismo Día' : 'Same-Day Discharge'}</span>
              </div>
              <div className="flex items-center">
                <Timer className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Recuperación Rápida' : 'Rapid Recovery'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Arthroscopy Procedures */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Procedimientos Artroscópicos' : 'Arthroscopic Procedures'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ofrecemos cirugía artroscópica especializada para múltiples articulaciones con técnicas de vanguardia.'
                : 'We offer specialized arthroscopic surgery for multiple joints using cutting-edge techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {arthroscopyProcedures.map((procedure, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{procedure.icon}</div>
                  <CardTitle level={3}>{procedure.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Condiciones Tratadas:' : 'Conditions Treated:'}
                      </h4>
                      <ul className="space-y-1">
                        {procedure.conditions.map((condition, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-center">
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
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
                        {procedure.benefits.map((benefit, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-center">
                            <Activity className="w-3 h-3 text-blue-600 mr-2 flex-shrink-0" />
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

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cómo Funciona la Artroscopia' : 'How Arthroscopy Works'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Un procedimiento mínimamente invasivo que utiliza una cámara pequeña para diagnosticar y tratar problemas articulares.'
                : 'A minimally invasive procedure that uses a small camera to diagnose and treat joint problems.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {procedureSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas de la Artroscopia' : 'Advantages of Arthroscopy'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué elegir cirugía artroscópica sobre procedimientos tradicionales abiertos.'
                : 'Why choose arthroscopic surgery over traditional open procedures.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6">
                <div className="flex-shrink-0 p-3 bg-green-100 rounded-lg text-green-600">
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
                ? 'Qué esperar durante su proceso de recuperación artroscópica.'
                : 'What to expect during your arthroscopic recovery process.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                period: locale === 'es' ? 'Mismo Día' : 'Same Day',
                activities: locale === 'es' 
                  ? ['Alta hospitalaria', 'Caminar con apoyo', 'Ejercicios suaves']
                  : ['Hospital discharge', 'Walking with support', 'Gentle exercises']
              },
              {
                period: locale === 'es' ? '1-2 Semanas' : '1-2 Weeks', 
                activities: locale === 'es'
                  ? ['Regreso al trabajo', 'Fisioterapia', 'Manejo del dolor']
                  : ['Return to work', 'Physical therapy', 'Pain management']
              },
              {
                period: locale === 'es' ? '4-6 Semanas' : '4-6 Weeks',
                activities: locale === 'es'
                  ? ['Actividades normales', 'Ejercicio ligero', 'Mejora del rango']
                  : ['Normal activities', 'Light exercise', 'Range improvement']
              },
              {
                period: locale === 'es' ? '3-4 Meses' : '3-4 Months',
                activities: locale === 'es'
                  ? ['Deportes completos', 'Actividad plena', 'Seguimiento final']
                  : ['Full sports', 'Complete activity', 'Final follow-up']
              }
            ].map((phase, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <CardTitle level={3} className="text-green-600">{phase.period}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {phase.activities.map((activity, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </CardContent>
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
                  ? '¿Duele la cirugía artroscópica?' 
                  : 'Does arthroscopic surgery hurt?',
                answer: locale === 'es'
                  ? 'La artroscopia típicamente causa menos dolor que la cirugía abierta. La mayoría de pacientes manejan el dolor postoperatorio con medicamentos orales y hielo.'
                  : 'Arthroscopy typically causes less pain than open surgery. Most patients manage post-operative pain with oral medications and ice.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuándo puedo regresar al trabajo?'
                  : 'When can I return to work?',
                answer: locale === 'es'
                  ? 'Para trabajos de oficina, usualmente en 1-3 días. Para trabajos físicos, puede tomar 1-2 semanas dependiendo del procedimiento específico.'
                  : 'For desk jobs, usually within 1-3 days. For physical jobs, it may take 1-2 weeks depending on the specific procedure.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué tan exitosa es la artroscopia?'
                  : 'How successful is arthroscopy?',
                answer: locale === 'es'
                  ? 'Las tasas de éxito varían pero son generalmente altas: artroscopia de rodilla (85-95%), hombro (80-95%), cadera (85-90%) para condiciones apropiadas.'
                  : 'Success rates vary but are generally high: knee arthroscopy (85-95%), shoulder (80-95%), hip (85-90%) for appropriate conditions.'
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
                ? 'Descubra si la artroscopia es adecuada para usted'
                : 'Discover if arthroscopy is right for you'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}