import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, Settings, Bot, Cpu } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface RoboticSurgeryPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: RoboticSurgeryPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Cirugía Robótica Asistida en DFW | Reemplazo de Rodilla y Cadera'
    : 'Robotic-Assisted Surgery in DFW | Knee & Hip Replacement'
    
  const description = locale === 'es'
    ? 'Cirugía robótica de vanguardia en DFW. Reemplazo de rodilla y cadera asistido por robot para mayor precisión, mejor recuperación y resultados superiores.'
    : 'State-of-the-art robotic surgery in DFW. Robot-assisted knee and hip replacement for greater precision, better recovery, and superior outcomes.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'cirugía robótica, reemplazo rodilla robótico, reemplazo cadera robótico, MAKO, Stryker, Dallas, Fort Worth'
      : 'robotic surgery, robotic knee replacement, robotic hip replacement, MAKO, Stryker, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function RoboticSurgeryPage({ params }: RoboticSurgeryPageProps) {
  const { locale } = await params

  const roboticSystems = [
    {
      name: 'MAKO SmartRobotics™',
      icon: '🤖',
      manufacturer: 'Stryker',
      description: locale === 'es'
        ? 'Sistema robótico de vanguardia para reemplazo total y parcial de rodilla y cadera'
        : 'State-of-the-art robotic system for total and partial knee and hip replacement',
      capabilities: locale === 'es' 
        ? ['Planificación 3D personalizada', 'Navegación en tiempo real', 'Cortes de hueso precisos', 'Preservación de tejido sano']
        : ['Personalized 3D planning', 'Real-time navigation', 'Precise bone cuts', 'Healthy tissue preservation'],
      procedures: locale === 'es'
        ? ['Rodilla total', 'Rodilla parcial', 'Cadera total', 'Revisión']
        : ['Total knee', 'Partial knee', 'Total hip', 'Revision'],
      advantages: locale === 'es'
        ? ['Mayor precisión', 'Menos dolor', 'Recuperación más rápida', 'Mejor longevidad del implante']
        : ['Greater precision', 'Less pain', 'Faster recovery', 'Better implant longevity']
    },
    {
      name: 'ROSA® Knee System',
      icon: '🦵',
      manufacturer: 'Zimmer Biomet',
      description: locale === 'es'
        ? 'Plataforma robótica inteligente para cirugía de rodilla personalizada'
        : 'Intelligent robotic platform for personalized knee surgery',
      capabilities: locale === 'es'
        ? ['Análisis biomecánico', 'Optimización de alineamiento', 'Balance ligamentoso', 'Colocación precisa']
        : ['Biomechanical analysis', 'Alignment optimization', 'Ligament balancing', 'Precise placement'],
      procedures: locale === 'es'
        ? ['Rodilla total', 'Rodilla unicompartimental', 'Revisión compleja']
        : ['Total knee', 'Unicondylar knee', 'Complex revision'],
      advantages: locale === 'es'
        ? ['Personalización extrema', 'Balance perfecto', 'Función natural', 'Resultados predecibles']
        : ['Extreme customization', 'Perfect balance', 'Natural function', 'Predictable results']
    }
  ]

  const procedureSteps = [
    {
      step: '1',
      title: locale === 'es' ? 'Imaging y Planificación' : 'Imaging & Planning',
      description: locale === 'es'
        ? 'CT scan especial crea modelo 3D personalizado de su anatomía para planificación quirúrgica precisa'
        : 'Special CT scan creates personalized 3D model of your anatomy for precise surgical planning',
      duration: locale === 'es' ? '1-2 semanas antes' : '1-2 weeks before'
    },
    {
      step: '2',
      title: locale === 'es' ? 'Planificación Pre-operatoria' : 'Pre-operative Planning',
      description: locale === 'es'
        ? 'El cirujano usa software avanzado para planificar tamaño, posición y alineamiento óptimo del implante'
        : 'Surgeon uses advanced software to plan optimal implant size, position, and alignment',
      duration: locale === 'es' ? 'Día de cirugía' : 'Day of surgery'
    },
    {
      step: '3',
      title: locale === 'es' ? 'Cirugía Robótica' : 'Robotic Surgery',
      description: locale === 'es'
        ? 'El robot guía al cirujano para cortes precisos y colocación exacta del implante según el plan'
        : 'Robot guides surgeon for precise cuts and exact implant placement according to plan',
      duration: locale === 'es' ? '1-2 horas' : '1-2 hours'
    },
    {
      step: '4',
      title: locale === 'es' ? 'Recuperación Acelerada' : 'Accelerated Recovery',
      description: locale === 'es'
        ? 'Precisión robótica resulta en menos daño a tejidos y recuperación más rápida'
        : 'Robotic precision results in less tissue damage and faster recovery',
      duration: locale === 'es' ? 'Semanas a meses' : 'Weeks to months'
    }
  ]

  const candidateEvaluation = [
    {
      factor: locale === 'es' ? 'Anatomía Compleja' : 'Complex Anatomy',
      description: locale === 'es'
        ? 'Pacientes con anatomía única o deformidades se benefician de planificación 3D personalizada'
        : 'Patients with unique anatomy or deformities benefit from personalized 3D planning',
      ideal: locale === 'es' ? 'Deformidades, cirugías previas' : 'Deformities, prior surgeries'
    },
    {
      factor: locale === 'es' ? 'Expectativas Altas' : 'High Expectations',
      description: locale === 'es'
        ? 'Pacientes activos que esperan función óptima y durabilidad máxima del implante'
        : 'Active patients expecting optimal function and maximum implant durability',
      ideal: locale === 'es' ? 'Atletas, profesionales activos' : 'Athletes, active professionals'
    },
    {
      factor: locale === 'es' ? 'Cirugía de Revisión' : 'Revision Surgery',
      description: locale === 'es'
        ? 'Casos complejos de revisión requieren precisión extrema que solo la robótica puede ofrecer'
        : 'Complex revision cases require extreme precision that only robotics can provide',
      ideal: locale === 'es' ? 'Falla de implante previo' : 'Prior implant failure'
    },
    {
      factor: locale === 'es' ? 'Preservación de Hueso' : 'Bone Preservation',
      description: locale === 'es'
        ? 'Pacientes jóvenes que necesitan maximizar la preservación de hueso para futuros procedimientos'
        : 'Younger patients needing to maximize bone preservation for future procedures',
      ideal: locale === 'es' ? '<65 años, hueso de calidad' : '<65 years, quality bone'
    }
  ]

  const advantagesComparison = [
    {
      aspect: locale === 'es' ? 'Precisión' : 'Precision',
      traditional: locale === 'es' ? 'Manual, basado en experiencia' : 'Manual, experience-based',
      robotic: locale === 'es' ? 'Guiado por computadora, sub-milimétrico' : 'Computer-guided, sub-millimetric',
      impact: locale === 'es' ? 'Mayor longevidad implante' : 'Greater implant longevity'
    },
    {
      aspect: locale === 'es' ? 'Planificación' : 'Planning',
      traditional: locale === 'es' ? 'Radiografías 2D estándar' : 'Standard 2D X-rays',
      robotic: locale === 'es' ? 'Modelo 3D personalizado' : 'Personalized 3D model',
      impact: locale === 'es' ? 'Tamaño/posición óptima' : 'Optimal size/position'
    },
    {
      aspect: locale === 'es' ? 'Daño Tisular' : 'Tissue Damage',
      traditional: locale === 'es' ? 'Mayor exposición requerida' : 'Greater exposure required',
      robotic: locale === 'es' ? 'Preservación máxima de tejido' : 'Maximum tissue preservation',
      impact: locale === 'es' ? 'Menos dolor, recuperación rápida' : 'Less pain, faster recovery'
    },
    {
      aspect: locale === 'es' ? 'Consistencia' : 'Consistency',
      traditional: locale === 'es' ? 'Variable según cirujano' : 'Variable by surgeon',
      robotic: locale === 'es' ? 'Resultados estandarizados' : 'Standardized results',
      impact: locale === 'es' ? 'Resultados predecibles' : 'Predictable outcomes'
    }
  ]

  const recoveryMilestones = [
    {
      timeframe: locale === 'es' ? 'Día de Cirugía' : 'Day of Surgery',
      traditional: locale === 'es' ? 'Dolor moderado-severo' : 'Moderate-severe pain',
      robotic: locale === 'es' ? 'Dolor leve-moderado' : 'Mild-moderate pain',
      activities: locale === 'es' ? 'Caminar con asistencia' : 'Walking with assistance'
    },
    {
      timeframe: locale === 'es' ? '1-2 Semanas' : '1-2 Weeks',
      traditional: locale === 'es' ? 'Dolor persistente' : 'Persistent pain',
      robotic: locale === 'es' ? 'Dolor mínimo' : 'Minimal pain',
      activities: locale === 'es' ? 'Caminar independiente' : 'Independent walking'
    },
    {
      timeframe: locale === 'es' ? '6-8 Semanas' : '6-8 Weeks',
      traditional: locale === 'es' ? 'Regreso gradual' : 'Gradual return',
      robotic: locale === 'es' ? 'Actividades normales' : 'Normal activities',
      activities: locale === 'es' ? 'Conducir, trabajo' : 'Driving, work'
    },
    {
      timeframe: locale === 'es' ? '3-4 Meses' : '3-4 Months',
      traditional: locale === 'es' ? 'Función mejorada' : 'Improved function',
      robotic: locale === 'es' ? 'Función óptima' : 'Optimal function',
      activities: locale === 'es' ? 'Deportes, ejercicio completo' : 'Sports, full exercise'
    }
  ]

  const advantages = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: locale === 'es' ? 'Precisión Robótica' : 'Robotic Precision',
      description: locale === 'es'
        ? 'Precisión sub-milimétrica que supera las capacidades humanas para colocación perfecta del implante'
        : 'Sub-millimetric precision exceeding human capabilities for perfect implant placement'
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: locale === 'es' ? 'Planificación 3D' : '3D Planning',
      description: locale === 'es'
        ? 'Modelo tridimensional personalizado permite planificación quirúrgica óptima antes del procedimiento'
        : 'Personalized three-dimensional model allows optimal surgical planning before the procedure'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Preservación de Tejido' : 'Tissue Preservation',
      description: locale === 'es'
        ? 'Minimiza daño a tejidos sanos preservando músculos, ligamentos y hueso'
        : 'Minimizes damage to healthy tissues preserving muscles, ligaments and bone'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación Acelerada' : 'Accelerated Recovery',
      description: locale === 'es'
        ? 'Menos trauma quirúrgico resulta en menos dolor y regreso más rápido a actividades normales'
        : 'Less surgical trauma results in less pain and faster return to normal activities'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-900 to-cyan-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Cirugía Robótica de Vanguardia'
                : 'State-of-the-Art Robotic Surgery'
              }
            </h1>
            <p className="text-xl md:text-2xl text-cyan-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Reemplazo articular asistido por robot para precisión superior, menos dolor y recuperación más rápida. Tecnología MAKO y ROSA por cirujanos expertos en DFW.'
                : 'Robot-assisted joint replacement for superior precision, less pain and faster recovery. MAKO and ROSA technology by expert surgeons in DFW.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Consulta Robótica' : 'Robotic Consultation'}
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
                <Bot className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Precisión Superior' : 'Superior Precision'}</span>
              </div>
              <div className="flex items-center">
                <Cpu className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Planificación 3D' : '3D Planning'}</span>
              </div>
              <div className="flex items-center">
                <Zap className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Recuperación Rápida' : 'Faster Recovery'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Robotic Systems */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Sistemas Robóticos Avanzados' : 'Advanced Robotic Systems'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Utilizamos las plataformas robóticas más avanzadas para cirugía de reemplazo articular.'
                : 'We utilize the most advanced robotic platforms for joint replacement surgery.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {roboticSystems.map((system, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4">{system.icon}</div>
                  <CardTitle level={2}>{system.name}</CardTitle>
                  <p className="text-cyan-600 font-medium">{system.manufacturer}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600">{system.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Capacidades Clave:' : 'Key Capabilities:'}
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {system.capabilities.map((capability, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <Cpu className="w-3 h-3 text-cyan-600 mr-2 flex-shrink-0" />
                          {capability}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Procedimientos:' : 'Procedures:'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {system.procedures.map((procedure, idx) => (
                        <span key={idx} className="px-3 py-1 bg-cyan-100 text-cyan-800 text-sm rounded-full">
                          {procedure}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Ventajas Principales:' : 'Key Advantages:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {system.advantages.map((advantage, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          {advantage}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Procedure Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Proceso de Cirugía Robótica' : 'Robotic Surgery Process'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Un proceso meticuloso que combina tecnología avanzada con experiencia quirúrgica.'
                : 'A meticulous process that combines advanced technology with surgical expertise.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {procedureSteps.map((step, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-cyan-600 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-6">
                    {step.step}
                  </div>
                  <CardTitle level={3}>{step.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  <div className="pt-3 border-t">
                    <span className="text-cyan-600 font-medium text-sm">{step.duration}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Evaluation */}
      <section className="py-16 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Candidatos Ideales para Cirugía Robótica' : 'Ideal Candidates for Robotic Surgery'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Factores que hacen a un paciente candidato ideal para cirugía robótica asistida.'
                : 'Factors that make a patient an ideal candidate for robot-assisted surgery.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {candidateEvaluation.map((factor, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle level={3}>{factor.factor}</CardTitle>
                    <span className="px-3 py-1 bg-cyan-100 text-cyan-800 text-sm font-medium rounded-full">
                      {factor.ideal}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{factor.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Comparison */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Robótico vs Tradicional' : 'Robotic vs Traditional'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Comparación directa entre cirugía robótica y técnicas tradicionales.'
                : 'Direct comparison between robotic surgery and traditional techniques.'
              }
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Aspecto' : 'Aspect'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Tradicional' : 'Traditional'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Robótico' : 'Robotic'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Impacto' : 'Impact'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {advantagesComparison.map((comparison, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{comparison.aspect}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{comparison.traditional}</td>
                    <td className="px-6 py-4 text-center text-sm text-cyan-600 font-medium">{comparison.robotic}</td>
                    <td className="px-6 py-4 text-center text-sm text-green-600">{comparison.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Recovery Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Comparación de Recuperación' : 'Recovery Comparison'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Diferencias típicas en el proceso de recuperación entre métodos.'
                : 'Typical differences in recovery process between methods.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {recoveryMilestones.map((milestone, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <CardTitle level={3} className="text-cyan-600">{milestone.timeframe}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Tradicional:' : 'Traditional:'}
                    </h4>
                    <p className="text-gray-600 text-sm">{milestone.traditional}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-cyan-700 mb-2">
                      {locale === 'es' ? 'Robótico:' : 'Robotic:'}
                    </h4>
                    <p className="text-cyan-600 text-sm font-medium">{milestone.robotic}</p>
                  </div>
                  
                  <div className="pt-3 border-t">
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Actividades:' : 'Activities:'}
                    </h4>
                    <p className="text-green-600 text-sm">{milestone.activities}</p>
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
              {locale === 'es' ? 'Ventajas de la Cirugía Robótica' : 'Advantages of Robotic Surgery'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué elegir tecnología robótica para su reemplazo articular.'
                : 'Why choose robotic technology for your joint replacement.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 p-3 bg-cyan-100 rounded-lg text-cyan-600">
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
                  ? '¿Es más segura la cirugía robótica?' 
                  : 'Is robotic surgery safer?',
                answer: locale === 'es'
                  ? 'La cirugía robótica mejora la precisión y reduce el trauma a tejidos sanos, lo que típicamente resulta en menos complicaciones y recuperación más rápida.'
                  : 'Robotic surgery improves precision and reduces trauma to healthy tissues, which typically results in fewer complications and faster recovery.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuánto cuesta la cirugía robótica?'
                  : 'How much does robotic surgery cost?',
                answer: locale === 'es'
                  ? 'El costo es típicamente similar a cirugía tradicional. Muchos seguros cubren procedimientos robóticos. Los beneficios a largo plazo pueden compensar cualquier diferencia.'
                  : 'Cost is typically similar to traditional surgery. Most insurance covers robotic procedures. Long-term benefits may offset any difference.'
              },
              {
                question: locale === 'es'
                  ? '¿Todos los cirujanos pueden usar robots?'
                  : 'Can all surgeons use robots?',
                answer: locale === 'es'
                  ? 'No. Requiere entrenamiento especializado y certificación. Nuestros cirujanos tienen experiencia extensa con múltiples plataformas robóticas y cientos de casos.'
                  : 'No. It requires specialized training and certification. Our surgeons have extensive experience with multiple robotic platforms and hundreds of cases.'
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
      <section className="py-16 bg-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Consulta Robótica' : 'Schedule Your Robotic Consultation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Descubra si la cirugía robótica es adecuada para usted'
                : 'Discover if robotic surgery is right for you'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}