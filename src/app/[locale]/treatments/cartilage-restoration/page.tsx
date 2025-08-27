import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, RefreshCw, Microscope } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface CartilageRestorationPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: CartilageRestorationPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Restauración de Cartílago en DFW | Microfractura, OATS, MACI'
    : 'Cartilage Restoration in DFW | Microfracture, OATS, MACI'
    
  const description = locale === 'es'
    ? 'Tratamiento avanzado de restauración de cartílago en DFW. Microfractura, OATS, MACI y otras técnicas regenerativas por especialistas certificados.'
    : 'Advanced cartilage restoration treatment in DFW. Microfracture, OATS, MACI and other regenerative techniques by board-certified specialists.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'restauración cartílago, microfractura, OATS, MACI, trasplante cartílago, regeneración cartílago, Dallas, Fort Worth'
      : 'cartilage restoration, microfracture, OATS, MACI, cartilage transplant, cartilage regeneration, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function CartilageRestorationPage({ params }: CartilageRestorationPageProps) {
  const { locale } = await params

  const procedures = [
    {
      title: locale === 'es' ? 'Microfractura' : 'Microfracture',
      icon: '🔬',
      description: locale === 'es'
        ? 'Técnica que estimula la regeneración natural del cartílago creando pequeños canales en el hueso'
        : 'Technique that stimulates natural cartilage regeneration by creating small channels in bone',
      indications: locale === 'es' 
        ? ['Defectos pequeños (<2cm)', 'Pacientes jóvenes activos', 'Primera línea de tratamiento', 'Artritis temprana']
        : ['Small defects (<2cm)', 'Young active patients', 'First-line treatment', 'Early arthritis'],
      advantages: locale === 'es'
        ? ['Mínimamente invasivo', 'Costo efectivo', 'Recuperación rápida', 'Estimula curación natural']
        : ['Minimally invasive', 'Cost-effective', 'Quick recovery', 'Stimulates natural healing'],
      recoveryTime: locale === 'es' ? '3-4 meses' : '3-4 months'
    },
    {
      title: 'OATS (Osteochondral Autograft)',
      icon: '🧩',
      description: locale === 'es'
        ? 'Trasplante de cartílago propio desde área no crítica a zona dañada'
        : 'Transplant of your own cartilage from non-critical area to damaged zone',
      indications: locale === 'es'
        ? ['Defectos medianos (1-4cm)', 'Lesiones focales', 'Pacientes activos', 'Falla de microfractura']
        : ['Medium defects (1-4cm)', 'Focal lesions', 'Active patients', 'Microfracture failure'],
      advantages: locale === 'es'
        ? ['Cartílago nativo', 'Integración excelente', 'Durabilidad superior', 'Un solo procedimiento']
        : ['Native cartilage', 'Excellent integration', 'Superior durability', 'Single procedure'],
      recoveryTime: locale === 'es' ? '4-6 meses' : '4-6 months'
    },
    {
      title: 'MACI (Implantación de Condrocitos)',
      icon: '🧬',
      description: locale === 'es'
        ? 'Implantación de células de cartílago cultivadas en laboratorio sobre una matriz biodegradable'
        : 'Implantation of laboratory-grown cartilage cells on a biodegradable matrix',
      indications: locale === 'es'
        ? ['Defectos grandes (>2-4cm)', 'Lesiones múltiples', 'Falla de otros tratamientos', 'Pacientes jóvenes']
        : ['Large defects (>2-4cm)', 'Multiple lesions', 'Failure of other treatments', 'Young patients'],
      advantages: locale === 'es'
        ? ['Células propias', 'Grandes defectos', 'Cartílago hialino', 'Resultados duraderos']
        : ['Your own cells', 'Large defects', 'Hyaline cartilage', 'Long-lasting results'],
      recoveryTime: locale === 'es' ? '6-12 meses' : '6-12 months'
    },
    {
      title: locale === 'es' ? 'Aloinjerto Osteocondral' : 'Osteochondral Allograft',
      icon: '🏥',
      description: locale === 'es'
        ? 'Trasplante de cartílago y hueso de donante para defectos muy grandes'
        : 'Transplant of donor cartilage and bone for very large defects',
      indications: locale === 'es'
        ? ['Defectos masivos (>4cm)', 'Pérdida ósea significativa', 'Revisiones complejas', 'Osteonecrosis']
        : ['Massive defects (>4cm)', 'Significant bone loss', 'Complex revisions', 'Osteonecrosis'],
      advantages: locale === 'es'
        ? ['Defectos masivos', 'Restaura hueso/cartílago', 'Un procedimiento', 'Preserva articulación']
        : ['Massive defects', 'Restores bone/cartilage', 'Single procedure', 'Preserves joint'],
      recoveryTime: locale === 'es' ? '6-12 meses' : '6-12 months'
    }
  ]

  const candidateEvaluation = [
    {
      factor: locale === 'es' ? 'Edad del Paciente' : 'Patient Age',
      optimal: locale === 'es' ? '<50 años' : '<50 years',
      considerations: locale === 'es'
        ? 'Pacientes jóvenes tienen mejor capacidad regenerativa y mayor actividad esperada'
        : 'Younger patients have better regenerative capacity and higher expected activity'
    },
    {
      factor: locale === 'es' ? 'Tamaño del Defecto' : 'Defect Size',
      optimal: locale === 'es' ? 'Bien definido' : 'Well-defined',
      considerations: locale === 'es'
        ? 'Tamaño determina la técnica apropiada: pequeño (microfractura), mediano (OATS), grande (MACI)'
        : 'Size determines appropriate technique: small (microfracture), medium (OATS), large (MACI)'
    },
    {
      factor: locale === 'es' ? 'Estado de la Articulación' : 'Joint Condition',
      optimal: locale === 'es' ? 'Estable/Alineada' : 'Stable/Aligned',
      considerations: locale === 'es'
        ? 'Articulaciones inestables o desalineadas requieren corrección simultánea'
        : 'Unstable or malaligned joints require simultaneous correction'
    },
    {
      factor: locale === 'es' ? 'Nivel de Actividad' : 'Activity Level',
      optimal: locale === 'es' ? 'Activo' : 'Active',
      considerations: locale === 'es'
        ? 'Pacientes motivados obtienen mejores resultados con adherencia a rehabilitación'
        : 'Motivated patients achieve better results with adherence to rehabilitation'
    }
  ]

  const recoveryPhases = [
    {
      phase: '1',
      timeframe: locale === 'es' ? '0-6 Semanas' : '0-6 Weeks',
      title: locale === 'es' ? 'Protección' : 'Protection',
      goals: locale === 'es'
        ? ['Proteger injerto/reparación', 'Controlar inflamación', 'Mantener rango pasivo']
        : ['Protect graft/repair', 'Control inflammation', 'Maintain passive range'],
      activities: locale === 'es'
        ? ['Sin carga de peso', 'Movimientos pasivos', 'Ejercicios isométricos']
        : ['Non-weight bearing', 'Passive motion', 'Isometric exercises'],
      critical: locale === 'es' ? 'Adherencia estricta a restricciones' : 'Strict adherence to restrictions'
    },
    {
      phase: '2',
      timeframe: locale === 'es' ? '6-12 Semanas' : '6-12 Weeks',
      title: locale === 'es' ? 'Movilización Progresiva' : 'Progressive Mobilization',
      goals: locale === 'es'
        ? ['Carga progresiva', 'Rango activo', 'Activación muscular']
        : ['Progressive loading', 'Active range', 'Muscle activation'],
      activities: locale === 'es'
        ? ['Carga parcial', 'Bicicleta estática', 'Piscina terapéutica']
        : ['Partial weight bearing', 'Stationary bike', 'Pool therapy'],
      critical: locale === 'es' ? 'Progresión gradual supervisada' : 'Supervised gradual progression'
    },
    {
      phase: '3',
      timeframe: locale === 'es' ? '3-6 Meses' : '3-6 Months',
      title: locale === 'es' ? 'Fortalecimiento' : 'Strengthening',
      goals: locale === 'es'
        ? ['Fuerza muscular', 'Estabilidad articular', 'Función básica']
        : ['Muscle strength', 'Joint stability', 'Basic function'],
      activities: locale === 'es'
        ? ['Ejercicios resistencia', 'Entrenamiento funcional', 'Actividades diarias']
        : ['Resistance exercises', 'Functional training', 'Daily activities'],
      critical: locale === 'es' ? 'Evaluación de maduración tisular' : 'Tissue maturation assessment'
    },
    {
      phase: '4',
      timeframe: locale === 'es' ? '6-12 Meses' : '6-12 Months',
      title: locale === 'es' ? 'Regreso al Deporte' : 'Return to Sport',
      goals: locale === 'es'
        ? ['Potencia específica', 'Agilidad avanzada', 'Confianza deportiva']
        : ['Sport-specific power', 'Advanced agility', 'Sport confidence'],
      activities: locale === 'es'
        ? ['Deportes sin contacto', 'Progresión deportiva', 'Competencia gradual']
        : ['Non-contact sports', 'Sport progression', 'Gradual competition'],
      critical: locale === 'es' ? 'Evaluación imaging final' : 'Final imaging assessment'
    }
  ]

  const advantages = [
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: locale === 'es' ? 'Regeneración Natural' : 'Natural Regeneration',
      description: locale === 'es'
        ? 'Estimula y aprovecha la capacidad natural del cuerpo para regenerar cartílago'
        : 'Stimulates and harnesses the body\'s natural capacity to regenerate cartilage'
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: locale === 'es' ? 'Tecnología Avanzada' : 'Advanced Technology',
      description: locale === 'es'
        ? 'Técnicas de vanguardia basadas en evidencia científica y resultados clínicos superiores'
        : 'Cutting-edge techniques based on scientific evidence and superior clinical outcomes'
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: locale === 'es' ? 'Tratamiento Personalizado' : 'Personalized Treatment',
      description: locale === 'es'
        ? 'Selección de técnica basada en edad, tamaño de lesión, actividad y objetivos específicos'
        : 'Technique selection based on age, lesion size, activity level, and specific goals'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Preservación Articular' : 'Joint Preservation',
      description: locale === 'es'
        ? 'Retrasa o evita la necesidad de reemplazo articular manteniendo cartílago natural'
        : 'Delays or avoids the need for joint replacement by maintaining natural cartilage'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-900 to-emerald-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Restauración Avanzada de Cartílago'
                : 'Advanced Cartilage Restoration'
              }
            </h1>
            <p className="text-xl md:text-2xl text-emerald-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Técnicas regenerativas de vanguardia para restaurar cartílago dañado. Microfractura, OATS, MACI y trasplantes por especialistas certificados en DFW.'
                : 'Cutting-edge regenerative techniques to restore damaged cartilage. Microfracture, OATS, MACI and transplants by board-certified specialists in DFW.'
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
                <RefreshCw className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Regenerativo' : 'Regenerative'}</span>
              </div>
              <div className="flex items-center">
                <Microscope className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Tecnología Avanzada' : 'Advanced Technology'}</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Preserva Articulación' : 'Joint Preservation'}</span>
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
              {locale === 'es' ? 'Técnicas de Restauración Disponibles' : 'Available Restoration Techniques'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ofrecemos el espectro completo de técnicas regenerativas, desde microfractura hasta trasplantes avanzados.'
                : 'We offer the complete spectrum of regenerative techniques, from microfracture to advanced transplants.'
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
                      {locale === 'es' ? 'Indicaciones Ideales:' : 'Ideal Indications:'}
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {procedure.indications.map((indication, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <Target className="w-3 h-3 text-emerald-600 mr-2 flex-shrink-0" />
                          {indication}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Ventajas Principales:' : 'Key Advantages:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {procedure.advantages.map((advantage, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          {advantage}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t text-center">
                    <div className="text-2xl font-bold text-emerald-600">{procedure.recoveryTime}</div>
                    <div className="text-sm text-gray-500">
                      {locale === 'es' ? 'Tiempo de Recuperación' : 'Recovery Time'}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Evaluation */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Evaluación del Candidato Ideal' : 'Ideal Candidate Evaluation'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Factores clave que determinan el éxito del tratamiento de restauración de cartílago.'
                : 'Key factors that determine the success of cartilage restoration treatment.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {candidateEvaluation.map((factor, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle level={3}>{factor.factor}</CardTitle>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full">
                      {factor.optimal}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{factor.considerations}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recovery Timeline */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Rehabilitación estructurada en fases para optimizar la maduración y integración del cartílago.'
                : 'Structured phased rehabilitation to optimize cartilage maturation and integration.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recoveryPhases.map((phase, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                    {phase.phase}
                  </div>
                  <CardTitle level={3} className="text-emerald-600">{phase.title}</CardTitle>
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
                          <Target className="w-3 h-3 text-emerald-500 mr-2" />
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
                          <Activity className="w-3 h-3 text-blue-500 mr-2" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-3 border-t">
                    <div className="text-xs font-medium text-orange-600 bg-orange-50 p-2 rounded">
                      <AlertCircle className="w-3 h-3 inline mr-1" />
                      {phase.critical}
                    </div>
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
              {locale === 'es' ? 'Ventajas de la Restauración de Cartílago' : 'Advantages of Cartilage Restoration'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué elegir técnicas regenerativas sobre tratamientos tradicionales.'
                : 'Why choose regenerative techniques over traditional treatments.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 p-3 bg-emerald-100 rounded-lg text-emerald-600">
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
                  ? '¿Qué técnica de restauración es mejor para mí?' 
                  : 'Which restoration technique is best for me?',
                answer: locale === 'es'
                  ? 'Depende del tamaño de la lesión, edad, nivel de actividad y objetivos. Evaluamos cada caso individualmente usando imaging avanzado y examen físico detallado.'
                  : 'It depends on lesion size, age, activity level, and goals. We evaluate each case individually using advanced imaging and detailed physical examination.'
              },
              {
                question: locale === 'es'
                  ? '¿Cuánto tiempo dura el cartílago restaurado?'
                  : 'How long does restored cartilage last?',
                answer: locale === 'es'
                  ? 'Estudios a largo plazo muestran durabilidad excelente (10-20+ años) especialmente en pacientes jóvenes que siguen protocolos de rehabilitación apropiados.'
                  : 'Long-term studies show excellent durability (10-20+ years) especially in younger patients who follow appropriate rehabilitation protocols.'
              },
              {
                question: locale === 'es'
                  ? '¿Puedo evitar el reemplazo de rodilla con estas técnicas?'
                  : 'Can I avoid knee replacement with these techniques?',
                answer: locale === 'es'
                  ? 'En muchos casos, sí. La restauración de cartílago puede retrasar significativamente o eliminar la necesidad de reemplazo articular, especialmente en pacientes más jóvenes.'
                  : 'In many cases, yes. Cartilage restoration can significantly delay or eliminate the need for joint replacement, especially in younger patients.'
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
                ? 'Determine si es candidato para restauración de cartílago con evaluación especializada'
                : 'Determine if you\'re a candidate for cartilage restoration with specialist evaluation'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}