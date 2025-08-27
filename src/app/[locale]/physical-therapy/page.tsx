import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, Users, Home, Play, Award } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface PhysicalTherapyPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PhysicalTherapyPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Fisioterapia y Rehabilitación DFW | Recuperación Ortopédica'
    : 'Physical Therapy & Rehabilitation DFW | Orthopedic Recovery'
    
  const description = locale === 'es'
    ? 'Fisioterapia especializada en DFW para recuperación ortopédica. Rehabilitación postoperatoria, medicina deportiva, programas en casa y terapeutas certificados.'
    : 'Specialized physical therapy in DFW for orthopedic recovery. Post-operative rehabilitation, sports medicine, home programs and certified therapists.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'fisioterapia Dallas, rehabilitación ortopédica, fisioterapia postoperatoria, terapia deportiva, rehabilitación rodilla cadera'
      : 'physical therapy Dallas, orthopedic rehabilitation, post-operative PT, sports therapy, knee hip rehabilitation',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function PhysicalTherapyPage({ params }: PhysicalTherapyPageProps) {
  const { locale } = await params

  const carePhases = [
    {
      phase: locale === 'es' ? 'Fase 1: Protección' : 'Phase 1: Protection',
      timeframe: locale === 'es' ? '0-2 semanas postoperatorias' : '0-2 weeks post-operative',
      icon: <Shield className="w-8 h-8" />,
      goals: locale === 'es'
        ? ['Controlar dolor e inflamación', 'Proteger la reparación quirúrgica', 'Mantener rango de movimiento pasivo', 'Prevenir complicaciones']
        : ['Control pain and inflammation', 'Protect surgical repair', 'Maintain passive range of motion', 'Prevent complications'],
      interventions: locale === 'es'
        ? ['Modalidades de dolor', 'Ejercicios pasivos', 'Educación del paciente', 'Manejo de heridas']
        : ['Pain modalities', 'Passive exercises', 'Patient education', 'Wound management'],
      milestones: locale === 'es'
        ? ['Dolor controlado', 'Sin signos de infección', 'Movilidad básica']
        : ['Controlled pain', 'No infection signs', 'Basic mobility']
    },
    {
      phase: locale === 'es' ? 'Fase 2: Movilización' : 'Phase 2: Mobilization',
      timeframe: locale === 'es' ? '2-8 semanas postoperatorias' : '2-8 weeks post-operative',
      icon: <Activity className="w-8 h-8" />,
      goals: locale === 'es'
        ? ['Restaurar rango de movimiento', 'Iniciar fortalecimiento suave', 'Mejorar función básica', 'Promover curación tisular']
        : ['Restore range of motion', 'Begin gentle strengthening', 'Improve basic function', 'Promote tissue healing'],
      interventions: locale === 'es'
        ? ['Ejercicios activos asistidos', 'Terapia manual', 'Modalidades terapéuticas', 'Educación en ejercicios en casa']
        : ['Active assisted exercises', 'Manual therapy', 'Therapeutic modalities', 'Home exercise education'],
      milestones: locale === 'es'
        ? ['75% rango movimiento', 'Marcha independiente', 'Función diaria básica']
        : ['75% range motion', 'Independent gait', 'Basic daily function']
    },
    {
      phase: locale === 'es' ? 'Fase 3: Fortalecimiento' : 'Phase 3: Strengthening',
      timeframe: locale === 'es' ? '8-16 semanas postoperatorias' : '8-16 weeks post-operative',
      icon: <Zap className="w-8 h-8" />,
      goals: locale === 'es'
        ? ['Desarrollar fuerza muscular', 'Mejorar resistencia', 'Restablecer patrones de movimiento', 'Preparar para actividades avanzadas']
        : ['Develop muscle strength', 'Improve endurance', 'Restore movement patterns', 'Prepare for advanced activities'],
      interventions: locale === 'es'
        ? ['Ejercicios de resistencia progresiva', 'Entrenamiento funcional', 'Ejercicios de equilibrio', 'Actividades específicas de trabajo']
        : ['Progressive resistance exercises', 'Functional training', 'Balance exercises', 'Work-specific activities'],
      milestones: locale === 'es'
        ? ['80% de fuerza', 'Actividades diarias completas', 'Sin dolor con función']
        : ['80% strength', 'Full daily activities', 'Pain-free function']
    },
    {
      phase: locale === 'es' ? 'Fase 4: Retorno a la Actividad' : 'Phase 4: Return to Activity',
      timeframe: locale === 'es' ? '16+ semanas postoperatorias' : '16+ weeks post-operative',
      icon: <Target className="w-8 h-8" />,
      goals: locale === 'es'
        ? ['Lograr función completa', 'Regreso seguro al deporte/trabajo', 'Prevenir relesiones', 'Mantener independencia']
        : ['Achieve full function', 'Safe return to sport/work', 'Prevent re-injury', 'Maintain independence'],
      interventions: locale === 'es'
        ? ['Entrenamiento específico del deporte', 'Acondicionamiento avanzado', 'Pruebas funcionales', 'Programa de mantenimiento']
        : ['Sport-specific training', 'Advanced conditioning', 'Functional testing', 'Maintenance program'],
      milestones: locale === 'es'
        ? ['100% función', 'Regreso completo actividades', 'Confianza total']
        : ['100% function', 'Full activity return', 'Complete confidence']
    }
  ]

  const specializedPrograms = [
    {
      program: locale === 'es' ? 'Rehabilitación Postoperatoria' : 'Post-Operative Rehabilitation',
      icon: <Zap className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Programas específicos para recuperación después de cirugía ortopédica'
        : 'Specific programs for recovery after orthopedic surgery',
      specialties: locale === 'es'
        ? ['Post reemplazo articular', 'Post artroscopia', 'Post reparación ligamentos', 'Post cirugía columna']
        : ['Post joint replacement', 'Post arthroscopy', 'Post ligament repair', 'Post spine surgery'],
      outcomes: locale === 'es'
        ? ['Recuperación 25% más rápida', '95% logran objetivos funcionales', 'Regreso exitoso a actividades']
        : ['25% faster recovery', '95% achieve functional goals', 'Successful return to activities']
    },
    {
      program: locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine',
      icon: <Award className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Rehabilitación especializada para atletas de todos los niveles'
        : 'Specialized rehabilitation for athletes of all levels',
      specialties: locale === 'es'
        ? ['Prevención de lesiones', 'Regreso al deporte', 'Acondicionamiento', 'Análisis biomecánico']
        : ['Injury prevention', 'Return to sport', 'Conditioning', 'Biomechanical analysis'],
      outcomes: locale === 'es'
        ? ['90% regreso al nivel previo', 'Reducción 40% relesiones', 'Mejora rendimiento']
        : ['90% return to prior level', '40% reduction re-injuries', 'Performance improvement']
    },
    {
      program: locale === 'es' ? 'Manejo del Dolor' : 'Pain Management',
      icon: <Heart className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Enfoques integrales para el manejo del dolor crónico y agudo'
        : 'Comprehensive approaches for chronic and acute pain management',
      specialties: locale === 'es'
        ? ['Dolor de espalda', 'Artritis', 'Fibromialgia', 'Dolor neuropático']
        : ['Back pain', 'Arthritis', 'Fibromyalgia', 'Neuropathic pain'],
      outcomes: locale === 'es'
        ? ['70% reducción del dolor', 'Menor uso medicamentos', 'Mejora calidad de vida']
        : ['70% pain reduction', 'Reduced medication use', 'Improved quality of life']
    },
    {
      program: locale === 'es' ? 'Terapia Acuática' : 'Aquatic Therapy',
      icon: <Activity className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Rehabilitación en agua para recuperación con bajo impacto'
        : 'Water-based rehabilitation for low-impact recovery',
      specialties: locale === 'es'
        ? ['Artritis severa', 'Post reemplazo articular', 'Lesiones de espalda', 'Acondicionamiento']
        : ['Severe arthritis', 'Post joint replacement', 'Back injuries', 'Conditioning'],
      outcomes: locale === 'es'
        ? ['Menos dolor durante ejercicio', 'Recuperación más cómoda', 'Mejor adherencia']
        : ['Less pain during exercise', 'More comfortable recovery', 'Better adherence']
    }
  ]

  const homePrograms = [
    {
      category: locale === 'es' ? 'Ejercicios de Rango de Movimiento' : 'Range of Motion Exercises',
      icon: '🔄',
      description: locale === 'es'
        ? 'Ejercicios para mantener y mejorar la flexibilidad articular'
        : 'Exercises to maintain and improve joint flexibility',
      examples: locale === 'es'
        ? ['Círculos de tobillo', 'Flexión de rodilla', 'Elevación de brazos', 'Rotaciones de cuello']
        : ['Ankle circles', 'Knee flexion', 'Arm raises', 'Neck rotations'],
      frequency: locale === 'es' ? '3-5 veces al día' : '3-5 times daily',
      equipment: locale === 'es' ? 'Sin equipo necesario' : 'No equipment needed'
    },
    {
      category: locale === 'es' ? 'Ejercicios de Fortalecimiento' : 'Strengthening Exercises',
      icon: '💪',
      description: locale === 'es'
        ? 'Ejercicios progresivos para desarrollar fuerza muscular'
        : 'Progressive exercises to develop muscle strength',
      examples: locale === 'es'
        ? ['Bandas de resistencia', 'Ejercicios con peso corporal', 'Pesas ligeras', 'Ejercicios isométricos']
        : ['Resistance bands', 'Body weight exercises', 'Light weights', 'Isometric exercises'],
      frequency: locale === 'es' ? '1-2 veces al día' : '1-2 times daily',
      equipment: locale === 'es' ? 'Bandas, pesas ligeras' : 'Bands, light weights'
    },
    {
      category: locale === 'es' ? 'Ejercicios de Equilibrio' : 'Balance Exercises',
      icon: '⚖️',
      description: locale === 'es'
        ? 'Ejercicios para mejorar estabilidad y prevenir caídas'
        : 'Exercises to improve stability and prevent falls',
      examples: locale === 'es'
        ? ['Pararse en un pie', 'Caminar talón-punta', 'Tabla de equilibrio', 'Ojos cerrados']
        : ['Single leg stand', 'Heel-to-toe walking', 'Balance board', 'Eyes closed'],
      frequency: locale === 'es' ? '2-3 veces al día' : '2-3 times daily',
      equipment: locale === 'es' ? 'Tabla de equilibrio opcional' : 'Balance board optional'
    },
    {
      category: locale === 'es' ? 'Ejercicios Funcionales' : 'Functional Exercises',
      icon: '🏠',
      description: locale === 'es'
        ? 'Actividades que simulan tareas de la vida diaria'
        : 'Activities that simulate daily living tasks',
      examples: locale === 'es'
        ? ['Subir escalones', 'Levantarse de silla', 'Alcanzar objetos', 'Caminar distancias']
        : ['Step ups', 'Chair rises', 'Reaching tasks', 'Walking distances'],
      frequency: locale === 'es' ? '1-2 veces al día' : '1-2 times daily',
      equipment: locale === 'es' ? 'Escalón, silla' : 'Step, chair'
    }
  ]

  const therapistCredentials = [
    {
      credential: 'DPT - Doctor of Physical Therapy',
      description: locale === 'es'
        ? 'Grado doctoral en fisioterapia con entrenamiento clínico extenso'
        : 'Doctoral degree in physical therapy with extensive clinical training',
      yearsRequired: locale === 'es' ? '7-8 años de educación' : '7-8 years education'
    },
    {
      credential: locale === 'es' ? 'Certificaciones Especializadas' : 'Specialty Certifications',
      description: locale === 'es'
        ? 'Certificaciones adicionales en áreas como ortopedia, deportes, neurología'
        : 'Additional certifications in areas like orthopedics, sports, neurology',
      yearsRequired: locale === 'es' ? '2-5 años experiencia adicional' : '2-5 years additional experience'
    },
    {
      credential: locale === 'es' ? 'Educación Continua' : 'Continuing Education',
      description: locale === 'es'
        ? 'Requerimientos anuales de educación continua y cursos especializados'
        : 'Annual continuing education requirements and specialized coursework',
      yearsRequired: locale === 'es' ? '30+ horas anuales' : '30+ hours annually'
    }
  ]

  const facilitiesFeatures = [
    {
      feature: locale === 'es' ? 'Gimnasio Completo de Rehabilitación' : 'Complete Rehabilitation Gym',
      description: locale === 'es'
        ? 'Equipo especializado para todas las fases de recuperación ortopédica'
        : 'Specialized equipment for all phases of orthopedic recovery',
      equipment: locale === 'es'
        ? ['Máquinas de ejercicio terapéutico', 'Pesas y resistencia', 'Plataformas de equilibrio', 'Equipo cardiovascular']
        : ['Therapeutic exercise machines', 'Weights and resistance', 'Balance platforms', 'Cardiovascular equipment']
    },
    {
      feature: locale === 'es' ? 'Piscina Terapéutica' : 'Therapeutic Pool',
      description: locale === 'es'
        ? 'Piscina climatizada para ejercicios de bajo impacto y acuáticos'
        : 'Heated pool for low-impact and aquatic exercises',
      equipment: locale === 'es'
        ? ['Temperatura controlada', 'Equipo de flotación', 'Barras de apoyo', 'Caminadora acuática']
        : ['Controlled temperature', 'Flotation equipment', 'Support bars', 'Underwater treadmill']
    },
    {
      feature: locale === 'es' ? 'Salas de Tratamiento Privadas' : 'Private Treatment Rooms',
      description: locale === 'es'
        ? 'Espacios privados para terapia manual y tratamientos individualizados'
        : 'Private spaces for manual therapy and individualized treatments',
      equipment: locale === 'es'
        ? ['Camillas de tratamiento', 'Modalidades eléctricas', 'Equipos de movilización', 'Sistemas de tracción']
        : ['Treatment tables', 'Electrical modalities', 'Mobilization equipment', 'Traction systems']
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-900 to-teal-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Fisioterapia y Rehabilitación'
                : 'Physical Therapy & Rehabilitation'
              }
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Recupere su fuerza, movilidad e independencia con nuestros programas de rehabilitación especializados. Del postoperatorio al regreso al deporte, lo guiamos en cada paso.'
                : 'Recover your strength, mobility and independence with our specialized rehabilitation programs. From post-operative to return to sport, we guide you every step.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Programar Evaluación PT' : 'Schedule PT Evaluation'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>
            
            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-200">95%</div>
                <div className="text-sm text-teal-300">{locale === 'es' ? 'Logran Objetivos' : 'Achieve Goals'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-200">25%</div>
                <div className="text-sm text-teal-300">{locale === 'es' ? 'Más Rápido' : 'Faster Recovery'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-200">15</div>
                <div className="text-sm text-teal-300">{locale === 'es' ? 'Ubicaciones' : 'Locations'}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-200">30+</div>
                <div className="text-sm text-teal-300">{locale === 'es' ? 'Terapeutas DPT' : 'DPT Therapists'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Continuum */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Continuo de Atención de Rehabilitación' : 'Rehabilitation Care Continuum'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestro enfoque por fases guía su recuperación desde la cirugía hasta el regreso completo a las actividades.'
                : 'Our phased approach guides your recovery from surgery to complete return to activities.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {carePhases.map((phase, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 p-3 bg-teal-100 rounded-lg text-teal-600 mr-4">
                      {phase.icon}
                    </div>
                    <div>
                      <CardTitle level={2}>{phase.phase}</CardTitle>
                      <p className="text-teal-600 font-medium">{phase.timeframe}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Objetivos:' : 'Goals:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.goals.map((goal, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <Target className="w-3 h-3 text-teal-600 mr-2 flex-shrink-0 mt-1" />
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Intervenciones:' : 'Interventions:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.interventions.map((intervention, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <Activity className="w-3 h-3 text-blue-600 mr-2 flex-shrink-0 mt-1" />
                          {intervention}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Hitos:' : 'Milestones:'}
                    </h4>
                    <ul className="space-y-1">
                      {phase.milestones.map((milestone, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-start">
                          <CheckCircle className="w-3 h-3 text-green-600 mr-2 flex-shrink-0 mt-1" />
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

      {/* Specialized Programs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programas Especializados' : 'Specialized Programs'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Programas de rehabilitación diseñados específicamente para diferentes condiciones y poblaciones.'
                : 'Rehabilitation programs designed specifically for different conditions and populations.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specializedPrograms.map((program, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 p-3 bg-teal-100 rounded-lg text-teal-600 mr-4">
                      {program.icon}
                    </div>
                    <div>
                      <CardTitle level={2}>{program.program}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600">{program.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Especialidades:' : 'Specialties:'}
                    </h4>
                    <div className="grid grid-cols-2 gap-1">
                      {program.specialties.map((specialty, idx) => (
                        <div key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-teal-600 mr-2 flex-shrink-0" />
                          {specialty}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Resultados Comprobados:' : 'Proven Outcomes:'}
                    </h4>
                    <ul className="space-y-1">
                      {program.outcomes.map((outcome, idx) => (
                        <li key={idx} className="text-green-600 text-sm flex items-center">
                          <Award className="w-3 h-3 mr-2 flex-shrink-0" />
                          {outcome}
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

      {/* Home Exercise Programs */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programas de Ejercicios en Casa' : 'Home Exercise Programs'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Continuamos su cuidado en casa con programas personalizados y fáciles de seguir.'
                : 'We continue your care at home with personalized and easy-to-follow programs.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homePrograms.map((program, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-4">{program.icon}</div>
                  <CardTitle level={3} className="text-lg">{program.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">{program.description}</p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      {locale === 'es' ? 'Ejemplos:' : 'Examples:'}
                    </h4>
                    <ul className="space-y-1">
                      {program.examples.map((example, idx) => (
                        <li key={idx} className="text-gray-600 text-xs">
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-3 border-t space-y-2">
                    <div className="text-sm">
                      <strong>{locale === 'es' ? 'Frecuencia:' : 'Frequency:'}</strong>
                      <br />
                      <span className="text-teal-600">{program.frequency}</span>
                    </div>
                    <div className="text-sm">
                      <strong>{locale === 'es' ? 'Equipo:' : 'Equipment:'}</strong>
                      <br />
                      <span className="text-gray-500">{program.equipment}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'es' ? 'Apoyo Digital Completo' : 'Complete Digital Support'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <Play className="w-4 h-4 text-teal-600 mr-2" />
                    {locale === 'es' ? 'Videos instructivos' : 'Instructional videos'}
                  </div>
                  <div className="flex items-center">
                    <Home className="w-4 h-4 text-teal-600 mr-2" />
                    {locale === 'es' ? 'App móvil personalizada' : 'Personalized mobile app'}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 text-teal-600 mr-2" />
                    {locale === 'es' ? 'Seguimiento remoto' : 'Remote monitoring'}
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-teal-600 mr-2" />
                    {locale === 'es' ? 'Progreso automatizado' : 'Automated progress'}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Therapist Credentials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Terapeutas Altamente Certificados' : 'Highly Certified Therapists'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestro equipo está compuesto por doctores en fisioterapia con certificaciones especializadas.'
                : 'Our team consists of doctors of physical therapy with specialized certifications.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {therapistCredentials.map((credential, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                  <CardTitle level={3}>{credential.credential}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 text-sm">{credential.description}</p>
                  <div className="pt-3 border-t">
                    <p className="text-teal-600 font-medium">{credential.yearsRequired}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Instalaciones de Vanguardia' : 'State-of-the-Art Facilities'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Instalaciones modernas equipadas con la tecnología más avanzada para su rehabilitación.'
                : 'Modern facilities equipped with the most advanced technology for your rehabilitation.'
              }
            </p>
          </div>
          
          <div className="space-y-8">
            {facilitiesFeatures.map((facility, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{facility.feature}</h3>
                      <p className="text-gray-600 mb-6">{facility.description}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {facility.equipment.map((item, idx) => (
                          <div key={idx} className="text-gray-600 text-sm flex items-center">
                            <CheckCircle className="w-4 h-4 text-teal-600 mr-2 flex-shrink-0" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <Activity className="w-16 h-16 mx-auto mb-4" />
                        <p className="font-medium">{facility.feature}</p>
                        <p className="text-sm">{locale === 'es' ? 'Imagen de la instalación' : 'Facility Image'}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Scheduling Section */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Comience su Recuperación Hoy' : 'Start Your Recovery Today'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Programe su evaluación de fisioterapia y dé el primer paso hacia la recuperación completa'
                : 'Schedule your physical therapy evaluation and take the first step toward complete recovery'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}