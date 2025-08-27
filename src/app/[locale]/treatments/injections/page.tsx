import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, Syringe, Timer } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface InjectionsPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: InjectionsPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Inyecciones para Articulaciones en DFW | Cortisona, Ácido Hialurónico, PRP'
    : 'Joint Injections in DFW | Cortisone, Hyaluronic Acid, PRP'
    
  const description = locale === 'es'
    ? 'Inyecciones especializadas para articulaciones en DFW. Cortisona, ácido hialurónico, PRP y medicina regenerativa por especialistas certificados.'
    : 'Specialized joint injections in DFW. Cortisone, hyaluronic acid, PRP and regenerative medicine by board-certified specialists.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'inyecciones articulares, cortisona, ácido hialurónico, PRP, inyecciones rodilla, inyecciones hombro, Dallas, Fort Worth'
      : 'joint injections, cortisone, hyaluronic acid, PRP, knee injections, shoulder injections, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function InjectionsPage({ params }: InjectionsPageProps) {
  const { locale } = await params

  const injectionTypes = [
    {
      title: locale === 'es' ? 'Inyecciones de Cortisona (CSI)' : 'Cortisone Steroid Injections (CSI)',
      icon: '💉',
      description: locale === 'es'
        ? 'Antiinflamatorios potentes para alivio rápido del dolor y reducción de inflamación articular'
        : 'Powerful anti-inflammatories for rapid pain relief and reduction of joint inflammation',
      indications: locale === 'es' 
        ? ['Artritis inflamatoria', 'Bursitis aguda', 'Tendinitis severa', 'Sinovitis']
        : ['Inflammatory arthritis', 'Acute bursitis', 'Severe tendinitis', 'Synovitis'],
      benefits: locale === 'es'
        ? ['Alivio rápido (24-48hrs)', 'Reduce inflamación', 'Mejora función', 'Permite fisioterapia']
        : ['Rapid relief (24-48hrs)', 'Reduces inflammation', 'Improves function', 'Enables physical therapy'],
      duration: locale === 'es' ? '3-6 meses' : '3-6 months',
      onset: locale === 'es' ? '24-48 horas' : '24-48 hours'
    },
    {
      title: locale === 'es' ? 'Ácido Hialurónico (Viscosuplemento)' : 'Hyaluronic Acid (Viscosupplementation)',
      icon: '🧪',
      description: locale === 'es'
        ? 'Lubricante natural que restaura las propiedades del líquido sinovial y protege el cartílago'
        : 'Natural lubricant that restores synovial fluid properties and protects cartilage',
      indications: locale === 'es'
        ? ['Artritis de rodilla', 'Pérdida de cartílago', 'Rigidez articular', 'Dolor mecánico']
        : ['Knee osteoarthritis', 'Cartilage loss', 'Joint stiffness', 'Mechanical pain'],
      benefits: locale === 'es'
        ? ['Lubrica articulación', 'Protege cartílago', 'Reduce fricción', 'Mejora movilidad']
        : ['Lubricates joint', 'Protects cartilage', 'Reduces friction', 'Improves mobility'],
      duration: locale === 'es' ? '6-12 meses' : '6-12 months',
      onset: locale === 'es' ? '2-5 semanas' : '2-5 weeks'
    },
    {
      title: locale === 'es' ? 'Plasma Rico en Plaquetas (PRP)' : 'Platelet-Rich Plasma (PRP)',
      icon: '🩸',
      description: locale === 'es'
        ? 'Terapia regenerativa usando factores de crecimiento de su propia sangre para promover curación'
        : 'Regenerative therapy using growth factors from your own blood to promote healing',
      indications: locale === 'es'
        ? ['Tendinitis crónica', 'Lesiones ligamentos', 'Artritis temprana', 'Lesiones musculares']
        : ['Chronic tendinitis', 'Ligament injuries', 'Early arthritis', 'Muscle injuries'],
      benefits: locale === 'es'
        ? ['Estimula curación', 'Reduce inflamación', 'Mejora función', 'Terapia natural']
        : ['Stimulates healing', 'Reduces inflammation', 'Improves function', 'Natural therapy'],
      duration: locale === 'es' ? '6-18 meses' : '6-18 months',
      onset: locale === 'es' ? '4-6 semanas' : '4-6 weeks'
    },
    {
      title: locale === 'es' ? 'Células Madre y Concentrado de Médula' : 'Stem Cells & Bone Marrow Concentrate',
      icon: '🧬',
      description: locale === 'es'
        ? 'Medicina regenerativa avanzada usando células propias para reparar tejidos dañados'
        : 'Advanced regenerative medicine using your own cells to repair damaged tissues',
      indications: locale === 'es'
        ? ['Artritis avanzada', 'Defectos cartílago', 'Lesiones complejas', 'Falla otros tratamientos']
        : ['Advanced arthritis', 'Cartilage defects', 'Complex injuries', 'Failed other treatments'],
      benefits: locale === 'es'
        ? ['Regeneración tisular', 'Anti-inflamatorio', 'Estimula reparación', 'Resultados duraderos']
        : ['Tissue regeneration', 'Anti-inflammatory', 'Stimulates repair', 'Long-lasting results'],
      duration: locale === 'es' ? '12-24 meses' : '12-24 months',
      onset: locale === 'es' ? '6-12 semanas' : '6-12 weeks'
    }
  ]

  const treatmentProcess = [
    {
      step: '1',
      title: locale === 'es' ? 'Evaluación Inicial' : 'Initial Evaluation',
      description: locale === 'es'
        ? 'Examen detallado, revisión de imaging y discusión de síntomas para determinar mejor opción'
        : 'Detailed examination, imaging review and symptom discussion to determine best option'
    },
    {
      step: '2',
      title: locale === 'es' ? 'Preparación' : 'Preparation',
      description: locale === 'es'
        ? 'Preparación estéril, posicionamiento del paciente y localización precisa del sitio de inyección'
        : 'Sterile preparation, patient positioning and precise localization of injection site'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Inyección Guiada' : 'Guided Injection',
      description: locale === 'es'
        ? 'Inyección precisa usando guía ultrasónica o fluoroscópica para máxima efectividad'
        : 'Precise injection using ultrasound or fluoroscopic guidance for maximum effectiveness'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Seguimiento' : 'Follow-up',
      description: locale === 'es'
        ? 'Monitoreo de respuesta, ajuste de actividades y planificación de tratamientos adicionales'
        : 'Response monitoring, activity adjustment and planning of additional treatments'
    }
  ]

  const jointOptions = [
    {
      joint: locale === 'es' ? 'Rodilla' : 'Knee',
      icon: '🦵',
      commonInjections: ['Cortisona', 'Ácido Hialurónico', 'PRP'],
      conditions: locale === 'es'
        ? ['Artritis', 'Bursitis', 'Meniscosis', 'Condromalacia']
        : ['Arthritis', 'Bursitis', 'Meniscosis', 'Chondromalacia'],
      approach: locale === 'es' ? 'Lateral o medial' : 'Lateral or medial'
    },
    {
      joint: locale === 'es' ? 'Hombro' : 'Shoulder',
      icon: '💪',
      commonInjections: ['Cortisona', 'PRP'],
      conditions: locale === 'es'
        ? ['Bursitis subacromial', 'Artritis AC', 'Tendinitis', 'Capsulitis']
        : ['Subacromial bursitis', 'AC arthritis', 'Tendinitis', 'Capsulitis'],
      approach: locale === 'es' ? 'Subacromial o glenohumeral' : 'Subacromial or glenohumeral'
    },
    {
      joint: locale === 'es' ? 'Cadera' : 'Hip',
      icon: '🦴',
      commonInjections: ['Cortisona', 'PRP', 'Células Madre'],
      conditions: locale === 'es'
        ? ['Artritis', 'Bursitis trocantérica', 'Labrum', 'FAI']
        : ['Arthritis', 'Trochanteric bursitis', 'Labrum', 'FAI'],
      approach: locale === 'es' ? 'Anterior o lateral' : 'Anterior or lateral'
    },
    {
      joint: locale === 'es' ? 'Tobillo/Pie' : 'Ankle/Foot',
      icon: '🦶',
      commonInjections: ['Cortisona', 'PRP'],
      conditions: locale === 'es'
        ? ['Artritis tobillo', 'Fascitis plantar', 'Neuroma', 'Tendinitis']
        : ['Ankle arthritis', 'Plantar fasciitis', 'Neuroma', 'Tendinitis'],
      approach: locale === 'es' ? 'Según localización' : 'Location dependent'
    }
  ]

  const expectedOutcomes = [
    {
      metric: locale === 'es' ? 'Alivio del Dolor' : 'Pain Relief',
      cortisone: '80-90%',
      ha: '60-70%',
      prp: '70-80%',
      timeframe: locale === 'es' ? 'Variable por tipo' : 'Variable by type'
    },
    {
      metric: locale === 'es' ? 'Mejora Funcional' : 'Functional Improvement',
      cortisone: '70-80%',
      ha: '65-75%',
      prp: '75-85%',
      timeframe: locale === 'es' ? '2-12 semanas' : '2-12 weeks'
    },
    {
      metric: locale === 'es' ? 'Duración Efecto' : 'Duration of Effect',
      cortisone: '3-6 meses',
      ha: '6-12 meses',
      prp: '6-18 meses',
      timeframe: locale === 'es' ? 'Promedio esperado' : 'Expected average'
    }
  ]

  const advantages = [
    {
      icon: <Syringe className="w-6 h-6" />,
      title: locale === 'es' ? 'Mínimamente Invasivo' : 'Minimally Invasive',
      description: locale === 'es'
        ? 'Procedimiento ambulatorio simple con tiempo mínimo de recuperación'
        : 'Simple outpatient procedure with minimal recovery time'
    },
    {
      icon: <Timer className="w-6 h-6" />,
      title: locale === 'es' ? 'Resultados Rápidos' : 'Quick Results',
      description: locale === 'es'
        ? 'Alivio del dolor puede comenzar en horas a días dependiendo del tipo'
        : 'Pain relief can begin within hours to days depending on type'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: locale === 'es' ? 'Tratamiento Dirigido' : 'Targeted Treatment',
      description: locale === 'es'
        ? 'Medicamento se dirige específicamente al área problemática'
        : 'Medicine is directed specifically to the problem area'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Evita Cirugía' : 'Avoids Surgery',
      description: locale === 'es'
        ? 'Puede eliminar o retrasar la necesidad de intervención quirúrgica'
        : 'May eliminate or delay the need for surgical intervention'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-900 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Inyecciones Especializadas para Articulaciones'
                : 'Specialized Joint Injections'
              }
            </h1>
            <p className="text-xl md:text-2xl text-indigo-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Alivio efectivo del dolor articular con inyecciones especializadas. Cortisona, ácido hialurónico, PRP y medicina regenerativa por especialistas certificados.'
                : 'Effective joint pain relief with specialized injections. Cortisone, hyaluronic acid, PRP and regenerative medicine by board-certified specialists.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Programar Inyección' : 'Schedule Injection'}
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
                <Syringe className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Procedimiento Rápido' : 'Quick Procedure'}</span>
              </div>
              <div className="flex items-center">
                <Timer className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Alivio Rápido' : 'Rapid Relief'}</span>
              </div>
              <div className="flex items-center">
                <Target className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Tratamiento Dirigido' : 'Targeted Treatment'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Injection Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Tipos de Inyecciones Disponibles' : 'Available Injection Types'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ofrecemos el espectro completo de inyecciones articulares, desde antiinflamatorios hasta medicina regenerativa.'
                : 'We offer the complete spectrum of joint injections, from anti-inflammatories to regenerative medicine.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {injectionTypes.map((injection, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{injection.icon}</div>
                  <CardTitle level={2} className="text-lg">{injection.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600 text-sm">{injection.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Indicaciones Principales:' : 'Primary Indications:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {injection.indications.map((indication, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <Target className="w-3 h-3 text-indigo-600 mr-2 flex-shrink-0" />
                          {indication}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Beneficios:' : 'Benefits:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {injection.benefits.map((benefit, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-lg font-bold text-indigo-600">{injection.duration}</div>
                      <div className="text-xs text-gray-500">
                        {locale === 'es' ? 'Duración' : 'Duration'}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{injection.onset}</div>
                      <div className="text-xs text-gray-500">
                        {locale === 'es' ? 'Inicio' : 'Onset'}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Proceso de Tratamiento' : 'Treatment Process'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Un proceso cuidadoso y preciso para maximizar la efectividad y seguridad.'
                : 'A careful and precise process to maximize effectiveness and safety.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {treatmentProcess.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Joint Options */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Articulaciones que Tratamos' : 'Joints We Treat'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Inyecciones especializadas para múltiples articulaciones con técnicas personalizadas.'
                : 'Specialized injections for multiple joints with personalized techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jointOptions.map((joint, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-4">{joint.icon}</div>
                  <CardTitle level={3}>{joint.joint}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Tipos Comunes:' : 'Common Types:'}
                    </h4>
                    <div className="text-sm text-gray-600">
                      {joint.commonInjections.join(', ')}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Condiciones:' : 'Conditions:'}
                    </h4>
                    <ul className="space-y-1">
                      {joint.conditions.map((condition, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-indigo-500 mr-2" />
                          {condition}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-3 border-t text-xs text-gray-500">
                    <strong>{locale === 'es' ? 'Abordaje:' : 'Approach:'}</strong> {joint.approach}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Resultados Esperados' : 'Expected Outcomes'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Tasas de éxito y duración esperada para diferentes tipos de inyecciones.'
                : 'Success rates and expected duration for different injection types.'
              }
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Métrica' : 'Metric'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Cortisona' : 'Cortisone'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Ác. Hialurónico' : 'Hyaluronic Acid'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">PRP</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Marco Temporal' : 'Timeframe'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {expectedOutcomes.map((outcome, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{outcome.metric}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{outcome.cortisone}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{outcome.ha}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{outcome.prp}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-500">{outcome.timeframe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas de las Inyecciones' : 'Advantages of Injections'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué las inyecciones son una opción de tratamiento efectiva y conveniente.'
                : 'Why injections are an effective and convenient treatment option.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 p-3 bg-indigo-100 rounded-lg text-indigo-600">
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
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-6">
            {[
              {
                question: locale === 'es' 
                  ? '¿Duelen las inyecciones articulares?' 
                  : 'Do joint injections hurt?',
                answer: locale === 'es'
                  ? 'Hay molestia mínima. Usamos anestesia local y técnicas precisas para minimizar el discomfort. La mayoría de pacientes tolera muy bien el procedimiento.'
                  : 'There is minimal discomfort. We use local anesthesia and precise techniques to minimize discomfort. Most patients tolerate the procedure very well.'
              },
              {
                question: locale === 'es'
                  ? '¿Con qué frecuencia puedo recibir inyecciones?'
                  : 'How often can I get injections?',
                answer: locale === 'es'
                  ? 'Cortisona: máximo 3-4 veces al año. Ácido hialurónico: cada 6-12 meses. PRP: según necesidad clínica. Evaluamos cada caso individualmente.'
                  : 'Cortisone: maximum 3-4 times per year. Hyaluronic acid: every 6-12 months. PRP: as clinically needed. We evaluate each case individually.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué debo esperar después de la inyección?'
                  : 'What should I expect after the injection?',
                answer: locale === 'es'
                  ? 'Puede haber molestia leve por 24-48 horas. Recomendamos hielo, actividad ligera y evitar ejercicio intenso por algunos días.'
                  : 'There may be mild discomfort for 24-48 hours. We recommend ice, light activity and avoiding intense exercise for a few days.'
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
      <section className="py-16 bg-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Inyección' : 'Schedule Your Injection'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Obtenga alivio del dolor articular con inyecciones especializadas'
                : 'Get joint pain relief with specialized injections'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}