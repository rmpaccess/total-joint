import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, ArrowRight, TrendingUp } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface AnteriorHipPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: AnteriorHipPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Reemplazo de Cadera Anterior en DFW | Abordaje Mínimamente Invasivo'
    : 'Anterior Hip Replacement in DFW | Minimally Invasive Approach'
    
  const description = locale === 'es'
    ? 'Reemplazo de cadera con abordaje anterior en DFW. Técnica mínimamente invasiva con recuperación más rápida, menos dolor y mejor función por especialistas certificados.'
    : 'Anterior approach hip replacement in DFW. Minimally invasive technique with faster recovery, less pain and better function by board-certified specialists.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'reemplazo cadera anterior, abordaje anterior, cirugía cadera mínimamente invasiva, recuperación rápida cadera, Dallas, Fort Worth'
      : 'anterior hip replacement, anterior approach, minimally invasive hip surgery, rapid hip recovery, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function AnteriorHipPage({ params }: AnteriorHipPageProps) {
  const { locale } = await params

  const approachComparison = [
    {
      approach: locale === 'es' ? 'Abordaje Anterior' : 'Anterior Approach',
      incisionLocation: locale === 'es' ? 'Frente de la cadera' : 'Front of hip',
      musclesDamaged: locale === 'es' ? 'Ninguno (entre músculos)' : 'None (between muscles)',
      recovery: locale === 'es' ? '2-4 semanas' : '2-4 weeks',
      advantages: locale === 'es'
        ? ['No corta músculos', 'Menos dolor', 'Recuperación rápida', 'Menor riesgo dislocación']
        : ['No muscle cutting', 'Less pain', 'Faster recovery', 'Lower dislocation risk'],
      restrictions: locale === 'es'
        ? ['Mínimas restricciones', 'Carga peso inmediata', 'Regreso actividades rápido']
        : ['Minimal restrictions', 'Immediate weight bearing', 'Quick activity return']
    },
    {
      approach: locale === 'es' ? 'Abordaje Posterior' : 'Posterior Approach',
      incisionLocation: locale === 'es' ? 'Parte trasera de la cadera' : 'Back of hip',
      musclesDamaged: locale === 'es' ? 'Múltiples músculos cortados' : 'Multiple muscles cut',
      recovery: locale === 'es' ? '6-12 semanas' : '6-12 weeks',
      advantages: locale === 'es'
        ? ['Técnica familiar', 'Exposición amplia', 'Útil en revisiones']
        : ['Familiar technique', 'Wide exposure', 'Useful in revisions'],
      restrictions: locale === 'es'
        ? ['No cruzar piernas', 'No doblar >90°', 'Restricciones 3 meses']
        : ['No leg crossing', 'No bending >90°', '3 month restrictions']
    }
  ]

  const anatomicalAdvantages = [
    {
      title: locale === 'es' ? 'Preservación Muscular' : 'Muscle Preservation',
      description: locale === 'es'
        ? 'Accede a la cadera entre músculos naturales sin cortar tejido muscular importante'
        : 'Accesses hip between natural muscle planes without cutting important muscle tissue',
      benefit: locale === 'es' ? 'Fuerza inmediata' : 'Immediate strength',
      icon: '💪'
    },
    {
      title: locale === 'es' ? 'Posición Supina' : 'Supine Position',
      description: locale === 'es'
        ? 'Cirugía con paciente boca arriba permite mejor control de longitud de pierna y alineación'
        : 'Surgery with patient face-up allows better control of leg length and alignment',
      benefit: locale === 'es' ? 'Piernas iguales' : 'Equal leg length',
      icon: '⚖️'
    },
    {
      title: locale === 'es' ? 'Visualización Directa' : 'Direct Visualization',
      description: locale === 'es'
        ? 'Vista clara del acetábulo y fémur permite colocación precisa del implante'
        : 'Clear view of acetabulum and femur allows precise implant placement',
      benefit: locale === 'es' ? 'Posición óptima' : 'Optimal positioning',
      icon: '👁️'
    },
    {
      title: locale === 'es' ? 'Cápsula Preservada' : 'Capsule Preservation',
      description: locale === 'es'
        ? 'Mínima disrupción de la cápsula articular mantiene estabilidad natural'
        : 'Minimal disruption of joint capsule maintains natural stability',
      benefit: locale === 'es' ? 'Mayor estabilidad' : 'Greater stability',
      icon: '🛡️'
    }
  ]

  const recoveryTimeline = [
    {
      timeframe: locale === 'es' ? 'Día de Cirugía' : 'Day of Surgery',
      activities: locale === 'es'
        ? ['Caminar 2-4 horas después', 'Apoyo completo con walker', 'Ejercicios tobillo/pie']
        : ['Walking 2-4 hours after', 'Full weight bearing with walker', 'Ankle/foot exercises'],
      milestones: locale === 'es'
        ? ['Sentarse sin restricciones', 'Subir/bajar de cama', 'Ir al baño independiente']
        : ['Sitting without restrictions', 'Getting in/out of bed', 'Independent bathroom'],
      pain: locale === 'es' ? 'Moderado, bien controlado' : 'Moderate, well controlled'
    },
    {
      timeframe: locale === 'es' ? '1-2 Semanas' : '1-2 Weeks',
      activities: locale === 'es'
        ? ['Caminar con bastón', 'Subir escaleras', 'Actividades básicas diarias']
        : ['Walking with cane', 'Stair climbing', 'Basic daily activities'],
      milestones: locale === 'es'
        ? ['Conducir (pierna derecha)', 'Ducha independiente', 'Trabajo sedentario']
        : ['Driving (right leg)', 'Independent shower', 'Desk work'],
      pain: locale === 'es' ? 'Leve, ocasional' : 'Mild, occasional'
    },
    {
      timeframe: locale === 'es' ? '4-6 Semanas' : '4-6 Weeks',
      activities: locale === 'es'
        ? ['Caminar sin ayuda', 'Actividades normales', 'Ejercicio ligero']
        : ['Walking unassisted', 'Normal activities', 'Light exercise'],
      milestones: locale === 'es'
        ? ['Trabajo completo', 'Tareas domésticas', 'Actividades sociales']
        : ['Full work', 'Household tasks', 'Social activities'],
      pain: locale === 'es' ? 'Mínimo o ausente' : 'Minimal or absent'
    },
    {
      timeframe: locale === 'es' ? '3-6 Meses' : '3-6 Months',
      activities: locale === 'es'
        ? ['Deportes de bajo impacto', 'Actividad sin restricciones', 'Ejercicio completo']
        : ['Low-impact sports', 'Unrestricted activity', 'Full exercise'],
      milestones: locale === 'es'
        ? ['Golf, tenis, natación', 'Viajes largos', 'Función completa']
        : ['Golf, tennis, swimming', 'Long travel', 'Full function'],
      pain: locale === 'es' ? 'Sin dolor' : 'Pain-free'
    }
  ]

  const idealCandidates = [
    {
      category: locale === 'es' ? 'Pacientes Activos' : 'Active Patients',
      description: locale === 'es'
        ? 'Individuos que quieren regresar rápidamente a actividades normales y ejercicio'
        : 'Individuals who want to return quickly to normal activities and exercise',
      examples: locale === 'es'
        ? ['Profesionales ocupados', 'Atletas recreativos', 'Personas independientes']
        : ['Busy professionals', 'Recreational athletes', 'Independent individuals'],
      benefit: locale === 'es' ? 'Regreso rápido a rutina' : 'Quick return to routine'
    },
    {
      category: locale === 'es' ? 'Primera Cirugía' : 'First-Time Surgery',
      description: locale === 'es'
        ? 'Pacientes con reemplazo primario de cadera sin cirugías previas'
        : 'Patients with primary hip replacement without previous surgeries',
      examples: locale === 'es'
        ? ['Artritis primaria', 'Necrosis avascular', 'Fracturas agudas']
        : ['Primary arthritis', 'Avascular necrosis', 'Acute fractures'],
      benefit: locale === 'es' ? 'Anatomía normal' : 'Normal anatomy'
    },
    {
      category: locale === 'es' ? 'Peso Normal/Sobrepeso Leve' : 'Normal/Mild Overweight',
      description: locale === 'es'
        ? 'BMI <35 permite mejor acceso y visualización durante la cirugía'
        : 'BMI <35 allows better access and visualization during surgery',
      examples: locale === 'es'
        ? ['BMI 18-35', 'Constitución promedio', 'Sin obesidad mórbida']
        : ['BMI 18-35', 'Average build', 'No morbid obesity'],
      benefit: locale === 'es' ? 'Cirugía más fácil' : 'Easier surgery'
    },
    {
      category: locale === 'es' ? 'Motivados para Recuperación' : 'Motivated for Recovery',
      description: locale === 'es'
        ? 'Pacientes comprometidos con fisioterapia y regreso a actividad'
        : 'Patients committed to physical therapy and return to activity',
      examples: locale === 'es'
        ? ['Participación en PT', 'Objetivos activos', 'Red de apoyo']
        : ['PT participation', 'Active goals', 'Support network'],
      benefit: locale === 'es' ? 'Resultados óptimos' : 'Optimal outcomes'
    }
  ]

  const technicalDetails = [
    {
      aspect: locale === 'es' ? 'Incisión' : 'Incision',
      traditional: locale === 'es' ? '8-12 cm posterior/lateral' : '8-12 cm posterior/lateral',
      anterior: locale === 'es' ? '6-8 cm anterior' : '6-8 cm anterior',
      advantage: locale === 'es' ? 'Más pequeña, mejor cosmética' : 'Smaller, better cosmetics'
    },
    {
      aspect: locale === 'es' ? 'Músculos' : 'Muscles',
      traditional: locale === 'es' ? 'Corta músculos importantes' : 'Cuts major muscles',
      anterior: locale === 'es' ? 'Preserva todos los músculos' : 'Preserves all muscles',
      advantage: locale === 'es' ? 'Fuerza inmediata' : 'Immediate strength'
    },
    {
      aspect: locale === 'es' ? 'Dislocación' : 'Dislocation',
      traditional: locale === 'es' ? '2-5% riesgo' : '2-5% risk',
      anterior: locale === 'es' ? '<1% riesgo' : '<1% risk',
      advantage: locale === 'es' ? 'Mayor estabilidad' : 'Greater stability'
    },
    {
      aspect: locale === 'es' ? 'Tiempo Cirugía' : 'Surgery Time',
      traditional: locale === 'es' ? '60-90 minutos' : '60-90 minutes',
      anterior: locale === 'es' ? '45-75 minutos' : '45-75 minutes',
      advantage: locale === 'es' ? 'Más eficiente' : 'More efficient'
    }
  ]

  const advantages = [
    {
      icon: <ArrowRight className="w-6 h-6" />,
      title: locale === 'es' ? 'Acceso Directo' : 'Direct Access',
      description: locale === 'es'
        ? 'Acceso natural entre músculos sin cortar tejido importante para preservar función'
        : 'Natural access between muscles without cutting important tissue to preserve function'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación Acelerada' : 'Accelerated Recovery',
      description: locale === 'es'
        ? 'Caminata inmediata y regreso rápido a actividades normales sin restricciones prolongadas'
        : 'Immediate walking and quick return to normal activities without prolonged restrictions'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Mayor Estabilidad' : 'Greater Stability',
      description: locale === 'es'
        ? 'Menor riesgo de dislocación permite confianza inmediata en movimientos normales'
        : 'Lower dislocation risk allows immediate confidence in normal movements'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: locale === 'es' ? 'Mejor Cosmética' : 'Better Cosmetics',
      description: locale === 'es'
        ? 'Incisión más pequeña y mejor ubicada resulta en cicatriz menos visible'
        : 'Smaller and better placed incision results in less visible scar'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-900 to-orange-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Reemplazo de Cadera con Abordaje Anterior'
                : 'Anterior Approach Hip Replacement'
              }
            </h1>
            <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'La técnica más avanzada para reemplazo de cadera. Mínimamente invasiva, preserva músculos, recuperación rápida y sin restricciones. Regrese a su vida en semanas, no meses.'
                : 'The most advanced technique for hip replacement. Minimally invasive, muscle-preserving, rapid recovery with no restrictions. Return to your life in weeks, not months.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Consulta Especializada' : 'Specialist Consultation'}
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
                <ArrowRight className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Sin Cortar Músculos' : 'No Muscle Cutting'}</span>
              </div>
              <div className="flex items-center">
                <TrendingUp className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Recuperación Rápida' : 'Rapid Recovery'}</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Menor Riesgo' : 'Lower Risk'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Comparison */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Comparación de Abordajes Quirúrgicos' : 'Surgical Approach Comparison'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Diferencias clave entre el abordaje anterior moderno y las técnicas tradicionales.'
                : 'Key differences between the modern anterior approach and traditional techniques.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {approachComparison.map((approach, index) => (
              <Card key={index} variant="medical" className={`hover:shadow-lg transition-shadow ${index === 0 ? 'ring-2 ring-orange-500' : ''}`}>
                <CardHeader className="text-center">
                  <CardTitle level={2} className={index === 0 ? 'text-orange-600' : 'text-gray-700'}>
                    {approach.approach}
                    {index === 0 && (
                      <span className="ml-2 px-2 py-1 bg-orange-100 text-orange-800 text-sm rounded-full">
                        {locale === 'es' ? 'Recomendado' : 'Recommended'}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Ubicación Incisión:' : 'Incision Location:'}
                      </h4>
                      <p className="text-gray-600 text-sm">{approach.incisionLocation}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Músculos Dañados:' : 'Muscles Damaged:'}
                      </h4>
                      <p className="text-gray-600 text-sm">{approach.musclesDamaged}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {locale === 'es' ? 'Tiempo Recuperación:' : 'Recovery Time:'}
                    </h4>
                    <div className={`text-lg font-bold ${index === 0 ? 'text-orange-600' : 'text-gray-600'}`}>
                      {approach.recovery}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Ventajas:' : 'Advantages:'}
                    </h4>
                    <ul className="space-y-2">
                      {approach.advantages.map((advantage, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className={`w-3 h-3 mr-2 flex-shrink-0 ${index === 0 ? 'text-orange-600' : 'text-green-600'}`} />
                          {advantage}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Restricciones:' : 'Restrictions:'}
                    </h4>
                    <ul className="space-y-2">
                      {approach.restrictions.map((restriction, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          {index === 0 ? (
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="w-3 h-3 text-orange-500 mr-2 flex-shrink-0" />
                          )}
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

      {/* Anatomical Advantages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas Anatómicas del Abordaje Anterior' : 'Anatomical Advantages of Anterior Approach'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué el abordaje anterior es superior desde el punto de vista anatómico y funcional.'
                : 'Why the anterior approach is superior from an anatomical and functional perspective.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {anatomicalAdvantages.map((advantage, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <span className="text-3xl mr-4">{advantage.icon}</span>
                    <div>
                      <CardTitle level={3}>{advantage.title}</CardTitle>
                      <span className="text-orange-600 font-medium">{advantage.benefit}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{advantage.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recovery Timeline */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Progreso típico con el abordaje anterior: regreso rápido a la vida normal.'
                : 'Typical progress with anterior approach: rapid return to normal life.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recoveryTimeline.map((phase, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={3} className="text-orange-600">{phase.timeframe}</CardTitle>
                  <div className={`text-sm px-3 py-1 rounded-full ${
                    index === 0 ? 'bg-red-100 text-red-800' :
                    index === 1 ? 'bg-yellow-100 text-yellow-800' :
                    index === 2 ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {phase.pain}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Actividades:' : 'Activities:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.activities.map((activity, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <Activity className="w-3 h-3 text-orange-500 mr-2" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Hitos:' : 'Milestones:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.milestones.map((milestone, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                          {milestone}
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

      {/* Ideal Candidates */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Candidatos Ideales' : 'Ideal Candidates'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Qué tipos de pacientes obtienen los mejores resultados con el abordaje anterior.'
                : 'What types of patients get the best results with the anterior approach.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {idealCandidates.map((candidate, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle level={3}>{candidate.category}</CardTitle>
                    <span className="px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full">
                      {candidate.benefit}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">{candidate.description}</p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Ejemplos:' : 'Examples:'}
                    </h4>
                    <ul className="space-y-1">
                      {candidate.examples.map((example, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <Target className="w-3 h-3 text-orange-500 mr-2 flex-shrink-0" />
                          {example}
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

      {/* Technical Comparison */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Comparación Técnica Detallada' : 'Detailed Technical Comparison'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Diferencias específicas entre técnicas quirúrgicas y sus implicaciones.'
                : 'Specific differences between surgical techniques and their implications.'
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
                  <th className="px-6 py-4 text-center text-sm font-semibold text-orange-900">
                    {locale === 'es' ? 'Anterior' : 'Anterior'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Ventaja' : 'Advantage'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {technicalDetails.map((detail, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{detail.aspect}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{detail.traditional}</td>
                    <td className="px-6 py-4 text-center text-sm text-orange-600 font-medium">{detail.anterior}</td>
                    <td className="px-6 py-4 text-center text-sm text-green-600">{detail.advantage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Ventajas del Abordaje Anterior' : 'Advantages of Anterior Approach'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué el abordaje anterior representa el futuro del reemplazo de cadera.'
                : 'Why the anterior approach represents the future of hip replacement.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 p-3 bg-orange-100 rounded-lg text-orange-600">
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
      <section className="py-16 bg-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-6">
            {[
              {
                question: locale === 'es' 
                  ? '¿Es el abordaje anterior para todos?' 
                  : 'Is the anterior approach for everyone?',
                answer: locale === 'es'
                  ? 'La mayoría de pacientes son candidatos, pero factores como obesidad severa, cirugías previas extensas o deformidades complejas pueden requerir otro abordaje.'
                  : 'Most patients are candidates, but factors like severe obesity, extensive prior surgeries, or complex deformities may require a different approach.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuándo podré conducir después de la cirugía?'
                  : 'When can I drive after surgery?',
                answer: locale === 'es'
                  ? 'Con el abordaje anterior, típicamente en 1-2 semanas (cadera derecha) una vez que pueda caminar cómodamente y no esté tomando narcóticos.'
                  : 'With anterior approach, typically 1-2 weeks (right hip) once you can walk comfortably and are off narcotics.'
              },
              {
                question: locale === 'es'
                  ? '¿Hay diferencia en la longevidad del implante?'
                  : 'Is there a difference in implant longevity?',
                answer: locale === 'es'
                  ? 'Los implantes son los mismos. La diferencia está en la técnica quirúrgica. El abordaje anterior puede resultar en mejor posición del implante y función a largo plazo.'
                  : 'The implants are the same. The difference is in surgical technique. Anterior approach may result in better implant position and long-term function.'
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
                ? 'Descubra si el abordaje anterior es adecuado para usted'
                : 'Discover if the anterior approach is right for you'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}