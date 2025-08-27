'use client'

import * as React from 'react'
import { useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { CheckCircle, Clock, Activity, AlertCircle, User, Heart, Target } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RecoveryTimelineProps {
  procedure: string
  locale?: string
  className?: string
  detailed?: boolean
}

interface TimelinePhase {
  phase: string
  duration: string
  icon: React.ReactNode
  color: string
  activities: string[]
  milestones: string[]
  warnings?: string[]
  tips?: string[]
}

const procedureTimelines: Record<string, Record<string, TimelinePhase[]>> = {
  'knee-arthroscopy': {
    en: [
      {
        phase: 'Surgery Day',
        duration: 'Day 0',
        icon: <Activity className="w-5 h-5" />,
        color: 'blue',
        activities: [
          'Outpatient procedure (1-2 hours)',
          'Recovery room monitoring',
          'Walking with crutches',
          'Ice and elevation'
        ],
        milestones: [
          'Procedure completed successfully',
          'Alert and oriented',
          'Able to walk with assistance',
          'Discharge home same day'
        ],
        tips: [
          'Have someone drive you home',
          'Keep leg elevated',
          'Apply ice for 20 minutes every hour'
        ]
      },
      {
        phase: 'Initial Healing',
        duration: '1-7 Days',
        icon: <Heart className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Gentle range of motion',
          'Wound care',
          'Gradual weight bearing',
          'Physical therapy exercises'
        ],
        milestones: [
          'Swelling decreases',
          'Pain manageable',
          'Walking without crutches',
          'Return to desk work'
        ],
        warnings: [
          'Avoid heavy lifting',
          'No sports or running',
          'Watch for infection signs'
        ],
        tips: [
          'Do exercises as prescribed',
          'Keep incisions clean and dry',
          'Sleep with leg elevated'
        ]
      },
      {
        phase: 'Active Recovery',
        duration: '2-6 Weeks',
        icon: <Target className="w-5 h-5" />,
        color: 'yellow',
        activities: [
          'Progressive physical therapy',
          'Strengthen quadriceps',
          'Improve flexibility',
          'Low-impact exercises'
        ],
        milestones: [
          'Full range of motion',
          'Normal walking pattern',
          'Stair climbing comfortable',
          'Return to physical work'
        ],
        tips: [
          'Attend all PT sessions',
          'Progress exercises gradually',
          'Listen to your body'
        ]
      },
      {
        phase: 'Return to Activity',
        duration: '6-12 Weeks',
        icon: <CheckCircle className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Advanced strengthening',
          'Sport-specific training',
          'Full weight bearing',
          'Normal activities'
        ],
        milestones: [
          'Return to sports',
          'No activity restrictions',
          'Full strength restored',
          'Final clearance'
        ]
      }
    ],
    es: [
      {
        phase: 'Día de Cirugía',
        duration: 'Día 0',
        icon: <Activity className="w-5 h-5" />,
        color: 'blue',
        activities: [
          'Procedimiento ambulatorio (1-2 horas)',
          'Monitoreo en recuperación',
          'Caminar con muletas',
          'Hielo y elevación'
        ],
        milestones: [
          'Procedimiento completado exitosamente',
          'Alerta y orientado',
          'Capaz de caminar con asistencia',
          'Alta el mismo día'
        ],
        tips: [
          'Que alguien lo lleve a casa',
          'Mantenga la pierna elevada',
          'Aplique hielo 20 minutos cada hora'
        ]
      },
      {
        phase: 'Sanación Inicial',
        duration: '1-7 Días',
        icon: <Heart className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Rango de movimiento suave',
          'Cuidado de herida',
          'Soporte de peso gradual',
          'Ejercicios de fisioterapia'
        ],
        milestones: [
          'Hinchazón disminuye',
          'Dolor manejable',
          'Caminar sin muletas',
          'Regreso al trabajo de oficina'
        ],
        warnings: [
          'Evitar levantar cosas pesadas',
          'Sin deportes o correr',
          'Vigilar signos de infección'
        ],
        tips: [
          'Hacer ejercicios según prescripción',
          'Mantener incisiones limpias y secas',
          'Dormir con pierna elevada'
        ]
      },
      {
        phase: 'Recuperación Activa',
        duration: '2-6 Semanas',
        icon: <Target className="w-5 h-5" />,
        color: 'yellow',
        activities: [
          'Fisioterapia progresiva',
          'Fortalecer cuádriceps',
          'Mejorar flexibilidad',
          'Ejercicios de bajo impacto'
        ],
        milestones: [
          'Rango completo de movimiento',
          'Patrón normal de caminar',
          'Subir escaleras cómodamente',
          'Regreso al trabajo físico'
        ],
        tips: [
          'Asistir a todas las sesiones de PT',
          'Progresar ejercicios gradualmente',
          'Escuchar su cuerpo'
        ]
      },
      {
        phase: 'Regreso a la Actividad',
        duration: '6-12 Semanas',
        icon: <CheckCircle className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Fortalecimiento avanzado',
          'Entrenamiento específico del deporte',
          'Soporte de peso completo',
          'Actividades normales'
        ],
        milestones: [
          'Regreso a deportes',
          'Sin restricciones de actividad',
          'Fuerza completa restaurada',
          'Autorización final'
        ]
      }
    ]
  },
  'hip-replacement': {
    en: [
      {
        phase: 'Surgery Day',
        duration: 'Day 0',
        icon: <Activity className="w-5 h-5" />,
        color: 'blue',
        activities: [
          'Anterior approach surgery',
          'Walking same day',
          'Physical therapy begins',
          'Pain management'
        ],
        milestones: [
          'Surgery completed',
          'Standing and walking',
          'Stable vital signs',
          'Pain controlled'
        ],
        tips: [
          'Follow hip precautions',
          'Use walker as instructed',
          'Keep hip in neutral position'
        ]
      },
      {
        phase: 'Hospital Stay',
        duration: '1-2 Days',
        icon: <Heart className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Progressive walking',
          'Stair training',
          'Home safety education',
          'Medication management'
        ],
        milestones: [
          'Walking 150+ feet',
          'Climbing stairs safely',
          'Ready for discharge',
          'Family educated'
        ],
        warnings: [
          'Avoid hip flexion >90°',
          'No crossing legs',
          'No twisting movements'
        ]
      },
      {
        phase: 'Early Recovery',
        duration: '2-6 Weeks',
        icon: <Target className="w-5 h-5" />,
        color: 'yellow',
        activities: [
          'Home physical therapy',
          'Gradual activity increase',
          'Driving (if right hip)',
          'Light household tasks'
        ],
        milestones: [
          'Walking without walker',
          'Driving safely',
          'Sleeping comfortably',
          'Independent daily activities'
        ]
      },
      {
        phase: 'Full Recovery',
        duration: '6-12 Weeks',
        icon: <CheckCircle className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Outpatient physical therapy',
          'Return to work',
          'Low-impact sports',
          'Travel approved'
        ],
        milestones: [
          'No activity restrictions',
          'Full range of motion',
          'Return to normal life',
          'Final follow-up'
        ]
      }
    ],
    es: [
      {
        phase: 'Día de Cirugía',
        duration: 'Día 0',
        icon: <Activity className="w-5 h-5" />,
        color: 'blue',
        activities: [
          'Cirugía de enfoque anterior',
          'Caminar el mismo día',
          'Fisioterapia comienza',
          'Manejo del dolor'
        ],
        milestones: [
          'Cirugía completada',
          'De pie y caminando',
          'Signos vitales estables',
          'Dolor controlado'
        ],
        tips: [
          'Seguir precauciones de cadera',
          'Usar andador según instrucciones',
          'Mantener cadera en posición neutral'
        ]
      },
      {
        phase: 'Estancia Hospitalaria',
        duration: '1-2 Días',
        icon: <Heart className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Caminar progresivamente',
          'Entrenamiento de escaleras',
          'Educación de seguridad en casa',
          'Manejo de medicamentos'
        ],
        milestones: [
          'Caminar 150+ pies',
          'Subir escaleras de forma segura',
          'Listo para el alta',
          'Familia educada'
        ],
        warnings: [
          'Evitar flexión de cadera >90°',
          'No cruzar piernas',
          'No movimientos de torsión'
        ]
      },
      {
        phase: 'Recuperación Temprana',
        duration: '2-6 Semanas',
        icon: <Target className="w-5 h-5" />,
        color: 'yellow',
        activities: [
          'Fisioterapia en casa',
          'Aumento gradual de actividad',
          'Conducir (si cadera derecha)',
          'Tareas domésticas ligeras'
        ],
        milestones: [
          'Caminar sin andador',
          'Conducir de forma segura',
          'Dormir cómodamente',
          'Actividades diarias independientes'
        ]
      },
      {
        phase: 'Recuperación Completa',
        duration: '6-12 Semanas',
        icon: <CheckCircle className="w-5 h-5" />,
        color: 'green',
        activities: [
          'Fisioterapia ambulatoria',
          'Regreso al trabajo',
          'Deportes de bajo impacto',
          'Viajes aprobados'
        ],
        milestones: [
          'Sin restricciones de actividad',
          'Rango completo de movimiento',
          'Regreso a la vida normal',
          'Seguimiento final'
        ]
      }
    ]
  }
}

// Default generic timeline if specific procedure not found
const genericTimeline: Record<string, TimelinePhase[]> = {
  en: [
    {
      phase: 'Pre-Surgery',
      duration: '1-2 Weeks Before',
      icon: <User className="w-5 h-5" />,
      color: 'gray',
      activities: [
        'Pre-operative appointment',
        'Medical clearance',
        'Home preparation',
        'Medication review'
      ],
      milestones: [
        'Surgical clearance obtained',
        'Home safety prepared',
        'Support system arranged',
        'Pre-op instructions understood'
      ]
    },
    {
      phase: 'Surgery & Initial Recovery',
      duration: '0-2 Weeks',
      icon: <Activity className="w-5 h-5" />,
      color: 'blue',
      activities: [
        'Surgical procedure',
        'Hospital recovery',
        'Initial rehabilitation',
        'Wound care'
      ],
      milestones: [
        'Procedure completed',
        'Stable recovery',
        'Basic mobility restored',
        'Pain managed'
      ]
    },
    {
      phase: 'Active Rehabilitation',
      duration: '2-8 Weeks',
      icon: <Target className="w-5 h-5" />,
      color: 'yellow',
      activities: [
        'Physical therapy',
        'Progressive exercises',
        'Return to daily activities',
        'Follow-up appointments'
      ],
      milestones: [
        'Improved mobility',
        'Reduced pain',
        'Increased strength',
        'Return to work'
      ]
    },
    {
      phase: 'Full Recovery',
      duration: '2-6 Months',
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'green',
      activities: [
        'Advanced rehabilitation',
        'Return to sports',
        'Normal activities',
        'Final evaluation'
      ],
      milestones: [
        'Full function restored',
        'No restrictions',
        'Optimal outcomes',
        'Satisfied patient'
      ]
    }
  ],
  es: [
    {
      phase: 'Pre-Cirugía',
      duration: '1-2 Semanas Antes',
      icon: <User className="w-5 h-5" />,
      color: 'gray',
      activities: [
        'Cita preoperatoria',
        'Autorización médica',
        'Preparación del hogar',
        'Revisión de medicamentos'
      ],
      milestones: [
        'Autorización quirúrgica obtenida',
        'Seguridad del hogar preparada',
        'Sistema de apoyo organizado',
        'Instrucciones preoperatorias entendidas'
      ]
    },
    {
      phase: 'Cirugía y Recuperación Inicial',
      duration: '0-2 Semanas',
      icon: <Activity className="w-5 h-5" />,
      color: 'blue',
      activities: [
        'Procedimiento quirúrgico',
        'Recuperación hospitalaria',
        'Rehabilitación inicial',
        'Cuidado de heridas'
      ],
      milestones: [
        'Procedimiento completado',
        'Recuperación estable',
        'Movilidad básica restaurada',
        'Dolor manejado'
      ]
    },
    {
      phase: 'Rehabilitación Activa',
      duration: '2-8 Semanas',
      icon: <Target className="w-5 h-5" />,
      color: 'yellow',
      activities: [
        'Fisioterapia',
        'Ejercicios progresivos',
        'Regreso a actividades diarias',
        'Citas de seguimiento'
      ],
      milestones: [
        'Movilidad mejorada',
        'Dolor reducido',
        'Fuerza aumentada',
        'Regreso al trabajo'
      ]
    },
    {
      phase: 'Recuperación Completa',
      duration: '2-6 Meses',
      icon: <CheckCircle className="w-5 h-5" />,
      color: 'green',
      activities: [
        'Rehabilitación avanzada',
        'Regreso a deportes',
        'Actividades normales',
        'Evaluación final'
      ],
      milestones: [
        'Función completa restaurada',
        'Sin restricciones',
        'Resultados óptimos',
        'Paciente satisfecho'
      ]
    }
  ]
}

export default function RecoveryTimeline({ 
  procedure, 
  locale = 'en', 
  className, 
  detailed = false 
}: RecoveryTimelineProps) {
  const [activePhase, setActivePhase] = useState(0)

  const timeline = procedureTimelines[procedure]?.[locale] || genericTimeline[locale]

  const getColorClasses = useCallback((color: string, isActive: boolean = false) => {
    const colorMap = {
      gray: isActive ? 'bg-gray-600 border-gray-600' : 'bg-gray-100 border-gray-300',
      blue: isActive ? 'bg-blue-600 border-blue-600' : 'bg-blue-100 border-blue-300',
      green: isActive ? 'bg-green-600 border-green-600' : 'bg-green-100 border-green-300',
      yellow: isActive ? 'bg-yellow-600 border-yellow-600' : 'bg-yellow-100 border-yellow-300',
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.blue
  }, [])

  const getTextColorClasses = useCallback((color: string, isActive: boolean = false) => {
    const colorMap = {
      gray: isActive ? 'text-white' : 'text-gray-600',
      blue: isActive ? 'text-white' : 'text-blue-600',
      green: isActive ? 'text-white' : 'text-green-600',
      yellow: isActive ? 'text-white' : 'text-yellow-600',
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.blue
  }, [])

  return (
    <div className={cn('max-w-4xl mx-auto', className)}>
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">
          {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
        </h3>
        <p className="text-gray-600">
          {locale === 'es' 
            ? 'Su camino hacia la recuperación completa paso a paso'
            : 'Your step-by-step path to full recovery'
          }
        </p>
      </div>

      {/* Timeline Navigation */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
          {timeline.map((phase, index) => (
            <button
              key={index}
              onClick={() => setActivePhase(index)}
              className={cn(
                'flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all duration-200 whitespace-nowrap',
                getColorClasses(phase.color, activePhase === index),
                getTextColorClasses(phase.color, activePhase === index)
              )}
            >
              {phase.icon}
              <span className="font-medium text-sm">{phase.phase}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Phase Content */}
      <Card variant="medical">
        <CardHeader className="text-center">
          <div className={cn(
            'w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2',
            getColorClasses(timeline[activePhase].color, true),
            'text-white'
          )}>
            {timeline[activePhase].icon}
          </div>
          <CardTitle level={2}>{timeline[activePhase].phase}</CardTitle>
          <p className="text-lg text-gray-600 font-medium">
            {timeline[activePhase].duration}
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Activities */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Activity className="w-4 h-4 mr-2" />
                {locale === 'es' ? 'Actividades' : 'Activities'}
              </h4>
              <div className="space-y-2">
                {timeline[activePhase].activities.map((activity, index) => (
                  <div key={index} className="flex items-start">
                    <Clock className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{activity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Target className="w-4 h-4 mr-2" />
                {locale === 'es' ? 'Hitos' : 'Milestones'}
              </h4>
              <div className="space-y-2">
                {timeline[activePhase].milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{milestone}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Warnings and Tips */}
          {detailed && (timeline[activePhase].warnings || timeline[activePhase].tips) && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {timeline[activePhase].warnings && (
                  <div>
                    <h4 className="font-semibold text-red-700 mb-3 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-2" />
                      {locale === 'es' ? 'Precauciones' : 'Precautions'}
                    </h4>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <div className="space-y-1">
                        {timeline[activePhase].warnings!.map((warning, index) => (
                          <div key={index} className="text-red-700 text-sm">
                            • {warning}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {timeline[activePhase].tips && (
                  <div>
                    <h4 className="font-semibold text-blue-700 mb-3 flex items-center">
                      <Heart className="w-4 h-4 mr-2" />
                      {locale === 'es' ? 'Consejos' : 'Tips'}
                    </h4>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="space-y-1">
                        {timeline[activePhase].tips!.map((tip, index) => (
                          <div key={index} className="text-blue-700 text-sm">
                            • {tip}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Progress Indicator */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            {locale === 'es' ? 'Progreso' : 'Progress'}
          </span>
          <span className="text-sm text-gray-600">
            {Math.round(((activePhase + 1) / timeline.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((activePhase + 1) / timeline.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          {locale === 'es'
            ? 'Los tiempos de recuperación pueden variar según factores individuales. Consulte con su cirujano para expectativas personalizadas.'
            : 'Recovery times may vary based on individual factors. Consult with your surgeon for personalized expectations.'
          }
        </p>
      </div>
    </div>
  )
}