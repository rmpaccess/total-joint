import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Zap, Target, Heart, Shield, Home, Users, Stethoscope, Pill } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface OutpatientERASPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: OutpatientERASPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Cirugía Ambulatoria ERAS en DFW | Reemplazo Articular Mismo Día'
    : 'Outpatient ERAS Surgery in DFW | Same-Day Joint Replacement'
    
  const description = locale === 'es'
    ? 'Protocolos ERAS para cirugía ambulatoria en DFW. Reemplazo de rodilla y cadera el mismo día con recuperación acelerada y mejor experiencia del paciente.'
    : 'ERAS protocols for outpatient surgery in DFW. Same-day knee and hip replacement with accelerated recovery and enhanced patient experience.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'cirugía ambulatoria, protocolos ERAS, reemplazo rodilla mismo día, reemplazo cadera mismo día, recuperación acelerada, Dallas, Fort Worth'
      : 'outpatient surgery, ERAS protocols, same day knee replacement, same day hip replacement, enhanced recovery, Dallas, Fort Worth',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function OutpatientERASPage({ params }: OutpatientERASPageProps) {
  const { locale } = await params

  const erasComponents = [
    {
      phase: locale === 'es' ? 'Preoperatorio' : 'Preoperative',
      icon: <Stethoscope className="w-8 h-8" />,
      timeframe: locale === 'es' ? '1-2 semanas antes' : '1-2 weeks before',
      interventions: locale === 'es'
        ? ['Educación del paciente', 'Optimización médica', 'Evaluación anestésica', 'Planificación alta temprana']
        : ['Patient education', 'Medical optimization', 'Anesthetic evaluation', 'Early discharge planning'],
      goals: locale === 'es'
        ? ['Reducir ansiedad', 'Optimizar salud', 'Establecer expectativas', 'Preparar el hogar']
        : ['Reduce anxiety', 'Optimize health', 'Set expectations', 'Prepare home'],
      outcomes: locale === 'es'
        ? ['Paciente informado', 'Condiciones médicas estables', 'Sistema de apoyo listo']
        : ['Informed patient', 'Stable medical conditions', 'Support system ready']
    },
    {
      phase: locale === 'es' ? 'Intraoperatorio' : 'Intraoperative',
      icon: <Activity className="w-8 h-8" />,
      timeframe: locale === 'es' ? '1-2 horas' : '1-2 hours',
      interventions: locale === 'es'
        ? ['Anestesia regional', 'Antibióticos profilácticos', 'Técnica mínimamente invasiva', 'Control óptimo del dolor']
        : ['Regional anesthesia', 'Prophylactic antibiotics', 'Minimally invasive technique', 'Optimal pain control'],
      goals: locale === 'es'
        ? ['Minimizar trauma', 'Prevenir complicaciones', 'Control del dolor', 'Preservar función']
        : ['Minimize trauma', 'Prevent complications', 'Control pain', 'Preserve function'],
      outcomes: locale === 'es'
        ? ['Cirugía exitosa', 'Dolor controlado', 'Sin complicaciones', 'Paciente despierto']
        : ['Successful surgery', 'Controlled pain', 'No complications', 'Alert patient']
    },
    {
      phase: locale === 'es' ? 'Postoperatorio' : 'Postoperative',
      icon: <Home className="w-8 h-8" />,
      timeframe: locale === 'es' ? '4-8 horas' : '4-8 hours',
      interventions: locale === 'es'
        ? ['Movilización temprana', 'Manejo multimodal del dolor', 'Prevención náuseas', 'Educación continua']
        : ['Early mobilization', 'Multimodal pain management', 'Nausea prevention', 'Ongoing education'],
      goals: locale === 'es'
        ? ['Movilidad rápida', 'Comodidad', 'Función intestinal/vesical', 'Confianza del paciente']
        : ['Rapid mobility', 'Comfort', 'Bowel/bladder function', 'Patient confidence'],
      outcomes: locale === 'es'
        ? ['Caminando', 'Dolor controlado', 'Listo para casa', 'Satisfecho']
        : ['Walking', 'Pain controlled', 'Ready for home', 'Satisfied']
    }
  ]

  const sameDayBenefits = [
    {
      category: locale === 'es' ? 'Beneficios Médicos' : 'Medical Benefits',
      icon: '🏥',
      advantages: locale === 'es'
        ? ['Menor riesgo de infección', 'Menos complicaciones', 'Recuperación en ambiente familiar', 'Menor exposición hospitalaria']
        : ['Lower infection risk', 'Fewer complications', 'Recovery in familiar environment', 'Less hospital exposure'],
      evidence: locale === 'es' ? 'Estudios muestran tasas similares de seguridad' : 'Studies show similar safety rates'
    },
    {
      category: locale === 'es' ? 'Beneficios Psicológicos' : 'Psychological Benefits',
      icon: '🧠',
      advantages: locale === 'es'
        ? ['Mejor calidad de sueño', 'Menos ansiedad', 'Apoyo familiar inmediato', 'Entorno cómodo']
        : ['Better sleep quality', 'Less anxiety', 'Immediate family support', 'Comfortable environment'],
      evidence: locale === 'es' ? 'Satisfacción del paciente >95%' : 'Patient satisfaction >95%'
    },
    {
      category: locale === 'es' ? 'Beneficios Económicos' : 'Economic Benefits',
      icon: '💰',
      advantages: locale === 'es'
        ? ['Menores costos totales', 'Menos días perdidos trabajo', 'Reducción gastos familiares', 'Mejor productividad']
        : ['Lower total costs', 'Fewer work days lost', 'Reduced family expenses', 'Better productivity'],
      evidence: locale === 'es' ? 'Ahorros promedio $5,000-$10,000' : 'Average savings $5,000-$10,000'
    },
    {
      category: locale === 'es' ? 'Beneficios Sociales' : 'Social Benefits',
      icon: '👨‍👩‍👧‍👦',
      advantages: locale === 'es'
        ? ['Tiempo familiar inmediato', 'Rutina normal más rápido', 'Menos disrupcción social', 'Red de apoyo activa']
        : ['Immediate family time', 'Faster normal routine', 'Less social disruption', 'Active support network'],
      evidence: locale === 'es' ? 'Regreso actividades 50% más rápido' : '50% faster return to activities'
    }
  ]

  const candidateSelection = [
    {
      criteria: locale === 'es' ? 'Estado de Salud' : 'Health Status',
      requirements: locale === 'es'
        ? ['ASA I-III estable', 'Sin comorbilidades mayores', 'Función cardiopulmonar buena', 'Control diabetes/hipertensión']
        : ['Stable ASA I-III', 'No major comorbidities', 'Good cardiopulmonary function', 'Controlled diabetes/hypertension'],
      evaluation: locale === 'es' ? 'Evaluación médica completa' : 'Complete medical evaluation'
    },
    {
      criteria: locale === 'es' ? 'Sistema de Apoyo' : 'Support System',
      requirements: locale === 'es'
        ? ['Acompañante responsable', 'Transporte confiable', 'Ayuda en casa 24-48hrs', 'Comunicación telefónica']
        : ['Responsible companion', 'Reliable transportation', 'Home help 24-48hrs', 'Phone communication'],
      evaluation: locale === 'es' ? 'Entrevista de apoyo social' : 'Social support interview'
    },
    {
      criteria: locale === 'es' ? 'Preparación Mental' : 'Mental Readiness',
      requirements: locale === 'es'
        ? ['Comprensión del proceso', 'Expectativas realistas', 'Compromiso con protocolo', 'Motivación para recuperación']
        : ['Process understanding', 'Realistic expectations', 'Protocol commitment', 'Recovery motivation'],
      evaluation: locale === 'es' ? 'Sesión educativa y evaluación' : 'Educational session and assessment'
    },
    {
      criteria: locale === 'es' ? 'Factores Quirúrgicos' : 'Surgical Factors',
      requirements: locale === 'es'
        ? ['Cirugía primaria', 'Anatomía normal', 'Sin complicaciones esperadas', 'Técnica mínimamente invasiva']
        : ['Primary surgery', 'Normal anatomy', 'No expected complications', 'Minimally invasive technique'],
      evaluation: locale === 'es' ? 'Evaluación quirúrgica especializada' : 'Specialized surgical evaluation'
    }
  ]

  const painManagement = [
    {
      approach: locale === 'es' ? 'Manejo Multimodal' : 'Multimodal Management',
      description: locale === 'es'
        ? 'Combinación de múltiples modalidades para control óptimo del dolor sin dependencia de opioides'
        : 'Combination of multiple modalities for optimal pain control without opioid dependence',
      components: locale === 'es'
        ? ['Bloqueos nerviosos regionales', 'Medicamentos antiinflamatorios', 'Acetaminofén IV/oral', 'Anestésicos locales']
        : ['Regional nerve blocks', 'Anti-inflammatory medications', 'IV/oral acetaminophen', 'Local anesthetics'],
      benefits: locale === 'es'
        ? ['Menos opioides', 'Menos efectos secundarios', 'Despertar más claro', 'Movilización temprana']
        : ['Fewer opioids', 'Fewer side effects', 'Clearer awakening', 'Early mobilization']
    },
    {
      approach: locale === 'es' ? 'Bloqueos Regionales' : 'Regional Blocks',
      description: locale === 'es'
        ? 'Anestesia específica del nervio que controla la sensación en el área quirúrgica'
        : 'Specific nerve anesthesia that controls sensation in the surgical area',
      components: locale === 'es'
        ? ['Bloqueo femoral (rodilla)', 'Bloqueo fascia iliaca (cadera)', 'Bloqueos adductores', 'Infiltración local']
        : ['Femoral block (knee)', 'Fascia iliaca block (hip)', 'Adductor blocks', 'Local infiltration'],
      benefits: locale === 'es'
        ? ['Analgesia prolongada', 'Función motora preservada', 'Menos náuseas', 'Alta temprana']
        : ['Prolonged analgesia', 'Preserved motor function', 'Less nausea', 'Early discharge']
    }
  ]

  const dischargePreparation = [
    {
      aspect: locale === 'es' ? 'Preparación del Hogar' : 'Home Preparation',
      checklist: locale === 'es'
        ? ['Camino despejado y seguro', 'Silla cómoda con brazos', 'Inodoro elevado o asiento', 'Barras de apoyo en baño']
        : ['Clear and safe pathway', 'Comfortable chair with arms', 'Elevated toilet or seat', 'Bathroom grab bars'],
      timeline: locale === 'es' ? '1 semana antes' : '1 week before'
    },
    {
      aspect: locale === 'es' ? 'Medicamentos' : 'Medications',
      checklist: locale === 'es'
        ? ['Analgésicos prescritos', 'Antiinflamatorios', 'Anticoagulantes si indicado', 'Medicamentos regulares']
        : ['Prescribed pain medications', 'Anti-inflammatories', 'Blood thinners if indicated', 'Regular medications'],
      timeline: locale === 'es' ? 'Día de alta' : 'Day of discharge'
    },
    {
      aspect: locale === 'es' ? 'Equipo Médico' : 'Medical Equipment',
      checklist: locale === 'es'
        ? ['Walker o muletas', 'Máquina hielo/crioterapia', 'Almohadas de posicionamiento', 'Dispositivos de asistencia']
        : ['Walker or crutches', 'Ice machine/cryotherapy', 'Positioning pillows', 'Assistive devices'],
      timeline: locale === 'es' ? 'Antes de cirugía' : 'Before surgery'
    },
    {
      aspect: locale === 'es' ? 'Sistema de Apoyo' : 'Support System',
      checklist: locale === 'es'
        ? ['Acompañante 24-48 horas', 'Transporte a seguimientos', 'Ayuda con comidas/medicamentos', 'Contacto de emergencia']
        : ['Companion 24-48 hours', 'Transportation to follow-ups', 'Help with meals/medications', 'Emergency contact'],
      timeline: locale === 'es' ? 'Planificación previa' : 'Prior planning'
    }
  ]

  const advantages = [
    {
      icon: <Home className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación en Casa' : 'Home Recovery',
      description: locale === 'es'
        ? 'Recupere en la comodidad y privacidad de su propio hogar con apoyo familiar inmediato'
        : 'Recover in the comfort and privacy of your own home with immediate family support'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: locale === 'es' ? 'Menor Riesgo Infección' : 'Lower Infection Risk',
      description: locale === 'es'
        ? 'Menos exposición a patógenos hospitalarios reduce significativamente el riesgo de infecciones'
        : 'Less exposure to hospital pathogens significantly reduces infection risk'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: locale === 'es' ? 'Recuperación Acelerada' : 'Accelerated Recovery',
      description: locale === 'es'
        ? 'Protocolos ERAS optimizan cada fase para recuperación más rápida y mejor resultado'
        : 'ERAS protocols optimize each phase for faster recovery and better outcomes'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: locale === 'es' ? 'Apoyo Familiar Inmediato' : 'Immediate Family Support',
      description: locale === 'es'
        ? 'Sistema de apoyo familiar activo desde el primer día mejora motivación y adherencia'
        : 'Active family support system from day one improves motivation and adherence'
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
                ? 'Cirugía Ambulatoria con Protocolos ERAS'
                : 'Outpatient Surgery with ERAS Protocols'
              }
            </h1>
            <p className="text-xl md:text-2xl text-teal-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Reemplazo articular el mismo día con recuperación acelerada. Protocolos ERAS (Enhanced Recovery After Surgery) para mejor experiencia del paciente y resultados superiores.'
                : 'Same-day joint replacement with accelerated recovery. ERAS (Enhanced Recovery After Surgery) protocols for better patient experience and superior outcomes.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Evaluación Ambulatoria' : 'Outpatient Evaluation'}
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
                <Home className="w-4 h-4 text-green-400 mr-2" />
                <span>{locale === 'es' ? 'Casa Mismo Día' : 'Home Same Day'}</span>
              </div>
              <div className="flex items-center">
                <Shield className="w-4 h-4 text-yellow-400 mr-2" />
                <span>{locale === 'es' ? 'Menor Riesgo' : 'Lower Risk'}</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 text-blue-400 mr-2" />
                <span>{locale === 'es' ? 'Apoyo Familiar' : 'Family Support'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ERAS Components */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Componentes del Protocolo ERAS' : 'ERAS Protocol Components'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Un enfoque integral que optimiza cada fase del proceso quirúrgico para mejores resultados.'
                : 'A comprehensive approach that optimizes each phase of the surgical process for better outcomes.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {erasComponents.map((component, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4 text-teal-600">{component.icon}</div>
                  <CardTitle level={2}>{component.phase}</CardTitle>
                  <p className="text-teal-600 font-medium">{component.timeframe}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Intervenciones:' : 'Interventions:'}
                    </h4>
                    <ul className="space-y-2">
                      {component.interventions.map((intervention, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-3 h-3 text-teal-600 mr-2 flex-shrink-0" />
                          {intervention}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Objetivos:' : 'Goals:'}
                    </h4>
                    <ul className="space-y-2">
                      {component.goals.map((goal, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <Target className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Resultados:' : 'Outcomes:'}
                    </h4>
                    <ul className="space-y-2">
                      {component.outcomes.map((outcome, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <Activity className="w-3 h-3 text-blue-600 mr-2 flex-shrink-0" />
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

      {/* Same Day Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Beneficios de la Cirugía Ambulatoria' : 'Benefits of Same-Day Surgery'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Ventajas comprobadas de la cirugía ambulatoria para pacientes seleccionados adecuadamente.'
                : 'Proven advantages of outpatient surgery for appropriately selected patients.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sameDayBenefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <CardTitle level={3}>{benefit.category}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {benefit.advantages.map((advantage, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-center">
                        <CheckCircle className="w-3 h-3 text-teal-500 mr-2 flex-shrink-0" />
                        {advantage}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-3 border-t">
                    <p className="text-xs font-medium text-teal-600 bg-teal-50 p-2 rounded">
                      {benefit.evidence}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Candidate Selection */}
      <section className="py-16 bg-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Selección de Candidatos' : 'Candidate Selection'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Criterios específicos para determinar la aptitud para cirugía ambulatoria segura.'
                : 'Specific criteria to determine suitability for safe outpatient surgery.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {candidateSelection.map((criteria, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={3}>{criteria.criteria}</CardTitle>
                  <p className="text-teal-600 font-medium">{criteria.evaluation}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {criteria.requirements.map((requirement, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start">
                        <CheckCircle className="w-4 h-4 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Management */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Manejo Avanzado del Dolor' : 'Advanced Pain Management'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Estrategias multimodales para control óptimo del dolor sin dependencia de opioides.'
                : 'Multimodal strategies for optimal pain control without opioid dependence.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {painManagement.map((pain, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle level={2}>{pain.approach}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600">{pain.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Componentes:' : 'Components:'}
                    </h4>
                    <ul className="grid grid-cols-1 gap-2">
                      {pain.components.map((component, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <Pill className="w-3 h-3 text-teal-600 mr-2 flex-shrink-0" />
                          {component}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Beneficios:' : 'Benefits:'}
                    </h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {pain.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <Heart className="w-3 h-3 text-green-600 mr-2 flex-shrink-0" />
                          {benefit}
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

      {/* Discharge Preparation */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Preparación para el Alta' : 'Discharge Preparation'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Lista de verificación completa para garantizar una transición segura al hogar.'
                : 'Complete checklist to ensure safe transition home.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dischargePreparation.map((prep, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle level={3}>{prep.aspect}</CardTitle>
                    <span className="px-3 py-1 bg-teal-100 text-teal-800 text-sm font-medium rounded-full">
                      {prep.timeline}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {prep.checklist.map((item, idx) => (
                      <li key={idx} className="text-gray-600 text-sm flex items-start">
                        <CheckCircle className="w-4 h-4 text-teal-500 mr-3 flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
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
              {locale === 'es' ? 'Ventajas de ERAS Ambulatorio' : 'Advantages of Outpatient ERAS'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Por qué los protocolos ERAS ambulatorios representan el futuro de la cirugía articular.'
                : 'Why outpatient ERAS protocols represent the future of joint surgery.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="flex items-start space-x-4 p-6 hover:shadow-md transition-shadow">
                <div className="flex-shrink-0 p-3 bg-teal-100 rounded-lg text-teal-600">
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
      <section className="py-16 bg-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-6">
            {[
              {
                question: locale === 'es' 
                  ? '¿Es segura la cirugía ambulatoria?' 
                  : 'Is outpatient surgery safe?',
                answer: locale === 'es'
                  ? 'Sí, para pacientes seleccionados apropiadamente. Estudios muestran tasas similares de complicaciones comparado con hospitalización, con beneficios adicionales de recuperación en casa.'
                  : 'Yes, for appropriately selected patients. Studies show similar complication rates compared to hospitalization, with additional benefits of home recovery.'
              },
              {
                question: locale === 'es'
                  ? '¿Qué pasa si tengo complicaciones en casa?'
                  : 'What if I have complications at home?',
                answer: locale === 'es'
                  ? 'Tenemos protocolos 24/7 para atención de emergencias. Cada paciente recibe números directos y criterios claros de cuándo contactar al equipo médico.'
                  : 'We have 24/7 protocols for emergency care. Each patient receives direct numbers and clear criteria for when to contact the medical team.'
              },
              {
                question: locale === 'es'
                  ? '¿Todos son candidatos para cirugía ambulatoria?'
                  : 'Is everyone a candidate for outpatient surgery?',
                answer: locale === 'es'
                  ? 'No. Requiere evaluación cuidadosa de estado de salud, apoyo social, motivación del paciente y factores quirúrgicos. Aproximadamente 70-80% de pacientes califican.'
                  : 'No. It requires careful evaluation of health status, social support, patient motivation, and surgical factors. Approximately 70-80% of patients qualify.'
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
              {locale === 'es' ? 'Programe su Evaluación ERAS' : 'Schedule Your ERAS Evaluation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Determine si es candidato para cirugía ambulatoria con protocolos ERAS'
                : 'Determine if you\'re a candidate for outpatient surgery with ERAS protocols'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}