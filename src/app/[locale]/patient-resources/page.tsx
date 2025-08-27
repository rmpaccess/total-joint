import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Download, FileText, HelpCircle, Heart, Shield, Users, Home, Play, Award, Clipboard, Pill, Calendar as CalendarIcon, BookOpen } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface PatientResourcesPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PatientResourcesPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Recursos para Pacientes DFW | Guías Pre y Post Operatorias'
    : 'DFW Patient Resources | Pre & Post-Operative Guides'
    
  const description = locale === 'es'
    ? 'Recursos completos para pacientes ortopédicos en DFW. Listas de verificación pre-operatorias, guías post-operatorias, formularios descargables y preguntas frecuentes.'
    : 'Comprehensive resources for DFW orthopedic patients. Pre-operative checklists, post-operative guides, downloadable forms and frequently asked questions.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'recursos pacientes Dallas, cirugía preparación, recuperación postoperatoria, formularios médicos, guías pacientes ortopédicos'
      : 'Dallas patient resources, surgery preparation, post-operative recovery, medical forms, orthopedic patient guides',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function PatientResourcesPage({ params }: PatientResourcesPageProps) {
  const { locale } = await params

  const resourceCategories = [
    {
      category: locale === 'es' ? 'Preparación Pre-Operatoria' : 'Pre-Operative Preparation',
      icon: <Clipboard className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Todo lo que necesita saber antes de su cirugía ortopédica'
        : 'Everything you need to know before your orthopedic surgery',
      resources: [
        {
          title: locale === 'es' ? 'Lista de Verificación Pre-Op' : 'Pre-Op Checklist',
          type: 'PDF',
          size: '2 MB',
          description: locale === 'es'
            ? 'Lista completa de preparación para cirugía'
            : 'Complete surgery preparation checklist'
        },
        {
          title: locale === 'es' ? 'Instrucciones de Medicamentos' : 'Medication Instructions',
          type: 'PDF',
          size: '1 MB',
          description: locale === 'es'
            ? 'Qué medicamentos suspender antes de cirugía'
            : 'Which medications to stop before surgery'
        },
        {
          title: locale === 'es' ? 'Preparación en Casa' : 'Home Preparation',
          type: 'Video',
          size: '15 min',
          description: locale === 'es'
            ? 'Cómo preparar su hogar para la recuperación'
            : 'How to prepare your home for recovery'
        }
      ]
    },
    {
      category: locale === 'es' ? 'Guías Post-Operatorias' : 'Post-Operative Guides',
      icon: <Heart className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Instrucciones detalladas para su recuperación exitosa'
        : 'Detailed instructions for your successful recovery',
      resources: [
        {
          title: locale === 'es' ? 'Cuidado de Heridas' : 'Wound Care',
          type: 'PDF',
          size: '1.5 MB',
          description: locale === 'es'
            ? 'Instrucciones paso a paso para el cuidado de incisiones'
            : 'Step-by-step incision care instructions'
        },
        {
          title: locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline',
          type: 'PDF',
          size: '2 MB',
          description: locale === 'es'
            ? 'Qué esperar en cada semana de recuperación'
            : 'What to expect in each week of recovery'
        },
        {
          title: locale === 'es' ? 'Ejercicios Post-Op' : 'Post-Op Exercises',
          type: 'Video',
          size: '25 min',
          description: locale === 'es'
            ? 'Ejercicios seguros para cada fase de recuperación'
            : 'Safe exercises for each recovery phase'
        }
      ]
    },
    {
      category: locale === 'es' ? 'Formularios y Documentos' : 'Forms & Documents',
      icon: <FileText className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Formularios necesarios para su visita y tratamiento'
        : 'Required forms for your visit and treatment',
      resources: [
        {
          title: locale === 'es' ? 'Historial Médico' : 'Medical History',
          type: 'PDF',
          size: '500 KB',
          description: locale === 'es'
            ? 'Complete antes de su primera visita'
            : 'Complete before your first visit'
        },
        {
          title: locale === 'es' ? 'Consentimiento Cirugía' : 'Surgery Consent',
          type: 'PDF',
          size: '1 MB',
          description: locale === 'es'
            ? 'Formularios de consentimiento informado'
            : 'Informed consent forms'
        },
        {
          title: locale === 'es' ? 'Autorización Seguros' : 'Insurance Authorization',
          type: 'PDF',
          size: '750 KB',
          description: locale === 'es'
            ? 'Autorización para verificación de beneficios'
            : 'Authorization for benefits verification'
        }
      ]
    },
    {
      category: locale === 'es' ? 'Educación del Paciente' : 'Patient Education',
      icon: <BookOpen className="w-8 h-8" />,
      description: locale === 'es'
        ? 'Materiales educativos sobre condiciones y tratamientos'
        : 'Educational materials about conditions and treatments',
      resources: [
        {
          title: locale === 'es' ? 'Anatomía Articular' : 'Joint Anatomy',
          type: 'Interactive',
          size: 'Web',
          description: locale === 'es'
            ? 'Modelos 3D interactivos de articulaciones'
            : 'Interactive 3D joint models'
        },
        {
          title: locale === 'es' ? 'Opciones de Tratamiento' : 'Treatment Options',
          type: 'PDF',
          size: '3 MB',
          description: locale === 'es'
            ? 'Comparación detallada de opciones quirúrgicas'
            : 'Detailed comparison of surgical options'
        },
        {
          title: locale === 'es' ? 'Biblioteca de Videos' : 'Video Library',
          type: 'Video',
          size: '2 hours',
          description: locale === 'es'
            ? 'Explicaciones de procedimientos por especialistas'
            : 'Procedure explanations by specialists'
        }
      ]
    }
  ]

  const preOpChecklist = [
    {
      category: locale === 'es' ? '2 Semanas Antes' : '2 Weeks Before',
      tasks: locale === 'es'
        ? [
          'Suspender medicamentos antiinflamatorios (ibuprofeno, aspirina)',
          'Organizar ayuda en casa para las primeras 2 semanas',
          'Preparar área de recuperación en el primer piso',
          'Completar exámenes pre-operatorios (laboratorios, EKG)',
          'Confirmar transporte para el día de cirugía'
        ]
        : [
          'Stop anti-inflammatory medications (ibuprofen, aspirin)',
          'Arrange help at home for first 2 weeks',
          'Prepare recovery area on first floor',
          'Complete pre-operative testing (labs, EKG)',
          'Confirm transportation for surgery day'
        ]
    },
    {
      category: locale === 'es' ? '1 Semana Antes' : '1 Week Before',
      tasks: locale === 'es'
        ? [
          'Comprar suministros de recuperación (hielo, almohadas)',
          'Preparar comidas congeladas o arreglar servicio de comida',
          'Instalar barras de apoyo en baño si es necesario',
          'Lavar y desinfectar ropa de cama',
          'Confirmar cita de fisioterapia post-operatoria'
        ]
        : [
          'Purchase recovery supplies (ice, pillows)',
          'Prepare frozen meals or arrange meal service',
          'Install bathroom grab bars if needed',
          'Wash and disinfect bedding',
          'Confirm post-operative physical therapy appointment'
        ]
    },
    {
      category: locale === 'es' ? 'Noche Anterior' : 'Night Before',
      tasks: locale === 'es'
        ? [
          'Ducharse con jabón antibacterial',
          'No comer ni beber después de medianoche',
          'Tomar medicamentos pre-operatorios según indicaciones',
          'Preparar ropa cómoda para después de cirugía',
          'Llegar temprano y descansar bien'
        ]
        : [
          'Shower with antibacterial soap',
          'No food or drink after midnight',
          'Take pre-operative medications as directed',
          'Prepare comfortable clothes for after surgery',
          'Get to bed early and rest well'
        ]
    }
  ]

  const postOpTimeline = [
    {
      period: locale === 'es' ? 'Día de Cirugía' : 'Surgery Day',
      timeframe: locale === 'es' ? '0-24 horas' : '0-24 hours',
      expectations: locale === 'es'
        ? [
          'Dolor moderado a severo - normal y tratable',
          'Hinchazón y hematomas alrededor del sitio quirúrgico',
          'Somnolencia por anestesia',
          'Posible náusea leve'
        ]
        : [
          'Moderate to severe pain - normal and treatable',
          'Swelling and bruising around surgical site',
          'Drowsiness from anesthesia',
          'Possible mild nausea'
        ],
      instructions: locale === 'es'
        ? [
          'Aplicar hielo 20 min cada hora',
          'Tomar medicamentos para dolor según prescripción',
          'Mantener extremidad elevada',
          'Descansar y hidratar'
        ]
        : [
          'Apply ice 20 min every hour',
          'Take pain medication as prescribed',
          'Keep extremity elevated',
          'Rest and hydrate'
        ]
    },
    {
      period: locale === 'es' ? 'Semana 1' : 'Week 1',
      timeframe: locale === 'es' ? '1-7 días' : '1-7 days',
      expectations: locale === 'es'
        ? [
          'Dolor mejora gradualmente',
          'Hinchazón puede aumentar inicialmente',
          'Rango de movimiento limitado',
          'Fatiga es normal'
        ]
        : [
          'Pain gradually improves',
          'Swelling may increase initially',
          'Limited range of motion',
          'Fatigue is normal'
        ],
      instructions: locale === 'es'
        ? [
          'Seguir protocolo de hielo/elevación',
          'Iniciar ejercicios suaves según indicaciones',
          'Cuidado de heridas según instrucciones',
          'Caminar distancias cortas'
        ]
        : [
          'Continue ice/elevation protocol',
          'Begin gentle exercises as directed',
          'Wound care per instructions',
          'Walk short distances'
        ]
    },
    {
      period: locale === 'es' ? 'Semanas 2-6' : 'Weeks 2-6',
      timeframe: locale === 'es' ? '2-6 semanas' : '2-6 weeks',
      expectations: locale === 'es'
        ? [
          'Dolor significativamente reducido',
          'Hinchazón disminuye gradualmente',
          'Rango de movimiento mejora',
          'Fuerza comienza a regresar'
        ]
        : [
          'Pain significantly reduced',
          'Swelling gradually decreases',
          'Range of motion improves',
          'Strength begins to return'
        ],
      instructions: locale === 'es'
        ? [
          'Fisioterapia formal',
          'Aumentar actividades gradualmente',
          'Continuar ejercicios en casa',
          'Regreso a trabajo (trabajo de oficina)'
        ]
        : [
          'Formal physical therapy',
          'Gradually increase activities',
          'Continue home exercises',
          'Return to work (desk job)'
        ]
    },
    {
      period: locale === 'es' ? 'Meses 2-6' : 'Months 2-6',
      timeframe: locale === 'es' ? '2-6 meses' : '2-6 months',
      expectations: locale === 'es'
        ? [
          'Función normal o casi normal',
          'Hinchazón mínima',
          'Fuerza 80-100% restaurada',
          'Regreso a actividades completas'
        ]
        : [
          'Normal or near-normal function',
          'Minimal swelling',
          'Strength 80-100% restored',
          'Return to full activities'
        ],
      instructions: locale === 'es'
        ? [
          'Continuar programa de ejercicios',
          'Regreso gradual a deportes',
          'Mantener peso saludable',
          'Seguimiento con especialista'
        ]
        : [
          'Continue exercise program',
          'Gradual return to sports',
          'Maintain healthy weight',
          'Specialist follow-up'
        ]
    }
  ]

  const frequentlyAskedQuestions = [
    {
      category: locale === 'es' ? 'Pre-Operatorio' : 'Pre-Operative',
      questions: [
        {
          question: locale === 'es' ? '¿Cuánto tiempo estoy en el hospital?' : 'How long am I in the hospital?',
          answer: locale === 'es'
            ? 'La mayoría de nuestros procedimientos son ambulatorios o requieren 1 noche. Los reemplazos de cadera y rodilla típicamente requieren 1-2 noches dependiendo de su recuperación y apoyo en casa.'
            : 'Most of our procedures are outpatient or require 1 night. Hip and knee replacements typically require 1-2 nights depending on your recovery and home support.'
        },
        {
          question: locale === 'es' ? '¿Qué medicamentos debo suspender?' : 'What medications should I stop?',
          answer: locale === 'es'
            ? 'Suspenda aspirina, ibuprofeno, naproxeno y otros antiinflamatorios 2 semanas antes. Continue medicamentos para presión, corazón y diabetes a menos que se indique lo contrario. Siempre consulte con su cirujano.'
            : 'Stop aspirin, ibuprofen, naproxen and other anti-inflammatories 2 weeks before. Continue blood pressure, heart and diabetes medications unless directed otherwise. Always check with your surgeon.'
        },
        {
          question: locale === 'es' ? '¿Cuándo puedo comer antes de cirugía?' : 'When can I eat before surgery?',
          answer: locale === 'es'
            ? 'No coma ni beba nada después de medianoche antes de su cirugía. Esto incluye chicle, caramelos y agua. Es crucial para su seguridad durante la anestesia.'
            : 'Do not eat or drink anything after midnight before your surgery. This includes gum, candy, and water. This is crucial for your safety during anesthesia.'
        }
      ]
    },
    {
      category: locale === 'es' ? 'Post-Operatorio' : 'Post-Operative',
      questions: [
        {
          question: locale === 'es' ? '¿Cuándo puedo conducir?' : 'When can I drive?',
          answer: locale === 'es'
            ? 'Puede conducir cuando no tome medicamentos narcóticos, tenga control completo de la extremidad operada, y pueda realizar paradas de emergencia. Típicamente 1-6 semanas dependiendo del procedimiento.'
            : 'You can drive when you are off narcotic pain medications, have full control of the operated extremity, and can perform emergency stops. Typically 1-6 weeks depending on the procedure.'
        },
        {
          question: locale === 'es' ? '¿Cuándo puedo regresar al trabajo?' : 'When can I return to work?',
          answer: locale === 'es'
            ? 'Trabajo de oficina: 1-2 semanas. Trabajo físico ligero: 6-8 semanas. Trabajo pesado: 3-6 meses. Depende de su trabajo específico y recuperación individual.'
            : 'Desk work: 1-2 weeks. Light physical work: 6-8 weeks. Heavy work: 3-6 months. Depends on your specific job and individual recovery.'
        },
        {
          question: locale === 'es' ? '¿Es normal el dolor y hinchazón?' : 'Is pain and swelling normal?',
          answer: locale === 'es'
            ? 'Sí, dolor e hinchazón son normales después de cirugía ortopédica. El dolor debe mejorar gradualmente. Hinchazón puede durar varios meses. Contacte su cirujano si el dolor empeora súbitamente.'
            : 'Yes, pain and swelling are normal after orthopedic surgery. Pain should gradually improve. Swelling may last several months. Contact your surgeon if pain suddenly worsens.'
        }
      ]
    },
    {
      category: locale === 'es' ? 'Recuperación y Actividades' : 'Recovery & Activities',
      questions: [
        {
          question: locale === 'es' ? '¿Cuándo puedo hacer ejercicio?' : 'When can I exercise?',
          answer: locale === 'es'
            ? 'Ejercicios suaves: inmediatamente según tolerancia. Caminar: día siguiente. Natación: 6-8 semanas (después de que sane incisión). Deportes de contacto: 4-6 meses con autorización del cirujano.'
            : 'Gentle exercises: immediately as tolerated. Walking: next day. Swimming: 6-8 weeks (after incision heals). Contact sports: 4-6 months with surgeon clearance.'
        },
        {
          question: locale === 'es' ? '¿Cuándo puedo viajar?' : 'When can I travel?',
          answer: locale === 'es'
            ? 'Viajes locales en auto: 2-4 semanas. Vuelos largos: 6-8 semanas debido al riesgo de coágulos. Use medias de compresión y mueva piernas frecuentemente. Consulte con su cirujano antes de viajar.'
            : 'Local car travel: 2-4 weeks. Long flights: 6-8 weeks due to blood clot risk. Use compression stockings and move legs frequently. Check with your surgeon before traveling.'
        },
        {
          question: locale === 'es' ? '¿Qué síntomas requieren atención inmediata?' : 'What symptoms require immediate attention?',
          answer: locale === 'es'
            ? 'Fiebre >101.5°F, enrojecimiento creciente, drenaje de incisión, dolor severo que empeora, entumecimiento/hormigueo que empeora, o signos de coágulo (hinchazón súbita, dolor pantorrilla).'
            : 'Fever >101.5°F, increasing redness, incision drainage, severe worsening pain, worsening numbness/tingling, or signs of blood clot (sudden swelling, calf pain).'
        }
      ]
    }
  ]

  const emergencyContacts = [
    {
      situation: locale === 'es' ? 'Horas de Oficina' : 'Office Hours',
      time: locale === 'es' ? 'Lun-Vie 8AM-5PM' : 'Mon-Fri 8AM-5PM',
      phone: '(214) 555-0100',
      description: locale === 'es'
        ? 'Para preguntas generales, citas de seguimiento, y preocupaciones no urgentes'
        : 'For general questions, follow-up appointments, and non-urgent concerns'
    },
    {
      situation: locale === 'es' ? 'Después de Horas' : 'After Hours',
      time: locale === 'es' ? 'Noches y Fines de Semana' : 'Nights and Weekends',
      phone: '(214) 555-0911',
      description: locale === 'es'
        ? 'Para urgencias relacionadas con cirugía, dolor severo, o complicaciones'
        : 'For surgery-related emergencies, severe pain, or complications'
    },
    {
      situation: locale === 'es' ? 'Emergencias Verdaderas' : 'True Emergencies',
      time: locale === 'es' ? '24/7' : '24/7',
      phone: '911',
      description: locale === 'es'
        ? 'Para síntomas que amenazan la vida, trauma severo, o pérdida de circulación'
        : 'For life-threatening symptoms, severe trauma, or loss of circulation'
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
                ? 'Recursos para Pacientes'
                : 'Patient Resources'
              }
            </h1>
            <p className="text-xl md:text-2xl text-emerald-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Su guía completa para la preparación quirúrgica y recuperación exitosa. Recursos, formularios, y respuestas a todas sus preguntas.'
                : 'Your comprehensive guide to surgical preparation and successful recovery. Resources, forms, and answers to all your questions.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Download className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Descargar Guías' : 'Download Guides'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <FileText className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? '50+ Recursos' : '50+ Resources'}</p>
                <p className="text-sm text-emerald-200">{locale === 'es' ? 'Guías y formularios' : 'Guides and forms'}</p>
              </div>
              <div className="text-center">
                <Play className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Videos Educativos' : 'Educational Videos'}</p>
                <p className="text-sm text-emerald-200">{locale === 'es' ? 'Paso a paso' : 'Step by step'}</p>
              </div>
              <div className="text-center">
                <HelpCircle className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Preguntas Frecuentes' : 'FAQ Library'}</p>
                <p className="text-sm text-emerald-200">{locale === 'es' ? 'Respuestas completas' : 'Complete answers'}</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-emerald-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Apoyo 24/7' : '24/7 Support'}</p>
                <p className="text-sm text-emerald-200">{locale === 'es' ? 'Siempre disponible' : 'Always available'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Biblioteca de Recursos' : 'Resource Library'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Acceda a guías completas, formularios descargables y materiales educativos organizados por categoría.'
                : 'Access comprehensive guides, downloadable forms and educational materials organized by category.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceCategories.map((category, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 p-3 bg-emerald-100 rounded-lg text-emerald-600 mr-4">
                      {category.icon}
                    </div>
                    <div>
                      <CardTitle level={2}>{category.category}</CardTitle>
                      <p className="text-gray-600">{category.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.resources.map((resource, idx) => (
                    <div key={idx} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{resource.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{resource.description}</p>
                        </div>
                        <div className="text-right ml-4">
                          <div className="flex items-center space-x-2">
                            <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs rounded">
                              {resource.type}
                            </span>
                            <span className="text-sm text-gray-500">{resource.size}</span>
                          </div>
                          <HealthcareButton size="sm" className="mt-2" icon={<Download className="w-3 h-3" />}>
                            {locale === 'es' ? 'Descargar' : 'Download'}
                          </HealthcareButton>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Op Checklist */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Lista de Verificación Pre-Operatoria' : 'Pre-Operative Checklist'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Siga esta lista paso a paso para estar completamente preparado para su cirugía.'
                : 'Follow this step-by-step list to be fully prepared for your surgery.'
              }
            </p>
          </div>
          
          <div className="space-y-8">
            {preOpChecklist.map((period, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={2} className="flex items-center">
                    <CalendarIcon className="w-6 h-6 text-emerald-600 mr-3" />
                    {period.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {period.tasks.map((task, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-emerald-600 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{task}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-emerald-50 border-emerald-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'es' ? 'Lista Imprimible' : 'Printable Checklist'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {locale === 'es'
                    ? 'Descargue e imprima esta lista para tenerla a mano durante su preparación.'
                    : 'Download and print this checklist to have on hand during your preparation.'
                  }
                </p>
                <HealthcareButton icon={<Download className="w-4 h-4" />}>
                  {locale === 'es' ? 'Descargar Lista Completa' : 'Download Complete Checklist'}
                </HealthcareButton>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Post-Op Timeline */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Conozca qué esperar en cada etapa de su recuperación postoperatoria.'
                : 'Know what to expect at each stage of your post-operative recovery.'
              }
            </p>
          </div>
          
          <div className="space-y-8">
            {postOpTimeline.map((timeline, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle level={2} className="flex items-center">
                        <Clock className="w-6 h-6 text-emerald-600 mr-3" />
                        {timeline.period}
                      </CardTitle>
                      <p className="text-emerald-600 font-medium">{timeline.timeframe}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">
                        {locale === 'es' ? 'Qué Esperar:' : 'What to Expect:'}
                      </h4>
                      <ul className="space-y-2">
                        {timeline.expectations.map((expectation, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-start">
                            <AlertCircle className="w-4 h-4 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" />
                            {expectation}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">
                        {locale === 'es' ? 'Sus Instrucciones:' : 'Your Instructions:'}
                      </h4>
                      <ul className="space-y-2">
                        {timeline.instructions.map((instruction, idx) => (
                          <li key={idx} className="text-gray-600 text-sm flex items-start">
                            <CheckCircle className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                            {instruction}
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

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Respuestas a las preguntas más comunes sobre cirugía ortopédica y recuperación.'
                : 'Answers to the most common questions about orthopedic surgery and recovery.'
              }
            </p>
          </div>
          
          <div className="space-y-8">
            {frequentlyAskedQuestions.map((category, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle level={2} className="flex items-center">
                    <HelpCircle className="w-6 h-6 text-emerald-600 mr-3" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {category.questions.map((qa, idx) => (
                    <div key={idx} className="border-l-4 border-emerald-200 pl-4">
                      <h4 className="font-semibold text-gray-900 mb-2">{qa.question}</h4>
                      <p className="text-gray-600 text-sm">{qa.answer}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'es' ? '¿Más Preguntas?' : 'More Questions?'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {locale === 'es'
                    ? 'Nuestro equipo está disponible para responder cualquier pregunta adicional que pueda tener.'
                    : 'Our team is available to answer any additional questions you may have.'
                  }
                </p>
                <HealthcareButton icon={<Phone className="w-4 h-4" />}>
                  {locale === 'es' ? 'Contactar Nuestro Equipo' : 'Contact Our Team'}
                </HealthcareButton>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Emergency Contacts */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Contactos Importantes' : 'Important Contacts'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Guarde estos números importantes para cualquier pregunta o emergencia relacionada con su tratamiento.'
                : 'Save these important numbers for any questions or emergencies related to your treatment.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className={`text-center hover:shadow-lg transition-shadow ${
                contact.situation === (locale === 'es' ? 'Emergencias Verdaderas' : 'True Emergencies')
                  ? 'border-red-200 bg-red-50'
                  : ''
              }`}>
                <CardHeader>
                  <CardTitle level={2}>{contact.situation}</CardTitle>
                  <p className="text-gray-600">{contact.time}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className={`text-3xl font-bold ${
                    contact.situation === (locale === 'es' ? 'Emergencias Verdaderas' : 'True Emergencies')
                      ? 'text-red-600'
                      : 'text-emerald-600'
                  }`}>
                    {contact.phone}
                  </div>
                  <p className="text-gray-600 text-sm">{contact.description}</p>
                  <HealthcareButton 
                    size="sm"
                    variant={contact.situation === (locale === 'es' ? 'Emergencias Verdaderas' : 'True Emergencies') ? 'default' : 'outline'}
                    className={`w-full ${
                      contact.situation === (locale === 'es' ? 'Emergencias Verdaderas' : 'True Emergencies')
                        ? 'bg-red-600 hover:bg-red-700'
                        : ''
                    }`}
                    icon={<Phone className="w-4 h-4" />}
                  >
                    {locale === 'es' ? 'Llamar' : 'Call'}
                  </HealthcareButton>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12">
            <Card className="max-w-4xl mx-auto bg-yellow-50 border-yellow-200">
              <CardContent className="p-6">
                <div className="flex items-start">
                  <AlertCircle className="w-6 h-6 text-yellow-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {locale === 'es' ? 'Recordatorio Importante' : 'Important Reminder'}
                    </h3>
                    <p className="text-gray-700">
                      {locale === 'es'
                        ? 'Si experimenta síntomas que amenazan la vida, como dificultad para respirar, dolor en el pecho, pérdida de conciencia, o sangrado severo, llame al 911 o vaya al hospital de emergencias más cercano inmediatamente.'
                        : 'If you experience life-threatening symptoms such as difficulty breathing, chest pain, loss of consciousness, or severe bleeding, call 911 or go to the nearest emergency room immediately.'
                      }
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section className="py-16 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Consulta' : 'Schedule Your Consultation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Inicie su camino hacia una recuperación exitosa con una consulta personalizada'
                : 'Begin your path to successful recovery with a personalized consultation'
              }
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}