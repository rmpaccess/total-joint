'use client'

import * as React from 'react'
import { useState, useCallback } from 'react'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { CheckCircle, ArrowRight, ArrowLeft, Activity, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DiagnosticQuizProps {
  locale?: string
  className?: string
  onComplete?: (result: QuizResult) => void
}

interface Question {
  id: string
  question: string
  options: Array<{
    id: string
    text: string
    value: number
    joint?: string
  }>
  type: 'single' | 'multiple'
}

interface QuizResult {
  likelyCondition: string
  joint: string
  severity: 'mild' | 'moderate' | 'severe'
  recommendations: string[]
  confidence: number
}

const questions: Record<string, Question[]> = {
  en: [
    {
      id: 'location',
      question: 'Where is your pain primarily located?',
      type: 'single',
      options: [
        { id: 'knee', text: 'Knee', value: 0, joint: 'knee' },
        { id: 'shoulder', text: 'Shoulder', value: 0, joint: 'shoulder' },
        { id: 'hip', text: 'Hip/Groin', value: 0, joint: 'hip' },
        { id: 'elbow', text: 'Elbow', value: 0, joint: 'elbow' },
        { id: 'hand', text: 'Hand/Wrist', value: 0, joint: 'hand-wrist' },
        { id: 'foot', text: 'Foot/Ankle', value: 0, joint: 'foot-ankle' }
      ]
    },
    {
      id: 'severity',
      question: 'How would you rate your pain on average?',
      type: 'single',
      options: [
        { id: 'mild', text: '1-3: Mild discomfort', value: 1 },
        { id: 'moderate', text: '4-6: Moderate pain', value: 2 },
        { id: 'severe', text: '7-10: Severe pain', value: 3 }
      ]
    },
    {
      id: 'duration',
      question: 'How long have you been experiencing this pain?',
      type: 'single',
      options: [
        { id: 'acute', text: 'Less than 2 weeks', value: 1 },
        { id: 'subacute', text: '2 weeks to 3 months', value: 2 },
        { id: 'chronic', text: 'More than 3 months', value: 3 }
      ]
    },
    {
      id: 'triggers',
      question: 'When do you experience the most pain?',
      type: 'multiple',
      options: [
        { id: 'activity', text: 'During activity/exercise', value: 1 },
        { id: 'rest', text: 'At rest', value: 2 },
        { id: 'night', text: 'At night', value: 2 },
        { id: 'morning', text: 'In the morning', value: 1 },
        { id: 'weather', text: 'With weather changes', value: 1 }
      ]
    },
    {
      id: 'symptoms',
      question: 'What other symptoms are you experiencing?',
      type: 'multiple',
      options: [
        { id: 'stiffness', text: 'Stiffness', value: 1 },
        { id: 'swelling', text: 'Swelling', value: 1 },
        { id: 'instability', text: 'Instability/giving way', value: 2 },
        { id: 'locking', text: 'Locking or catching', value: 2 },
        { id: 'weakness', text: 'Weakness', value: 1 },
        { id: 'numbness', text: 'Numbness/tingling', value: 2 }
      ]
    },
    {
      id: 'impact',
      question: 'How does this affect your daily life?',
      type: 'multiple',
      options: [
        { id: 'work', text: 'Difficulty at work', value: 2 },
        { id: 'sleep', text: 'Interferes with sleep', value: 2 },
        { id: 'exercise', text: 'Cannot exercise', value: 1 },
        { id: 'stairs', text: 'Trouble with stairs', value: 2 },
        { id: 'walking', text: 'Difficulty walking', value: 3 },
        { id: 'household', text: 'Household tasks difficult', value: 1 }
      ]
    }
  ],
  es: [
    {
      id: 'location',
      question: '¿Dónde está ubicado principalmente su dolor?',
      type: 'single',
      options: [
        { id: 'knee', text: 'Rodilla', value: 0, joint: 'knee' },
        { id: 'shoulder', text: 'Hombro', value: 0, joint: 'shoulder' },
        { id: 'hip', text: 'Cadera/Ingle', value: 0, joint: 'hip' },
        { id: 'elbow', text: 'Codo', value: 0, joint: 'elbow' },
        { id: 'hand', text: 'Mano/Muñeca', value: 0, joint: 'hand-wrist' },
        { id: 'foot', text: 'Pie/Tobillo', value: 0, joint: 'foot-ankle' }
      ]
    },
    {
      id: 'severity',
      question: '¿Cómo calificaría su dolor en promedio?',
      type: 'single',
      options: [
        { id: 'mild', text: '1-3: Molestia leve', value: 1 },
        { id: 'moderate', text: '4-6: Dolor moderado', value: 2 },
        { id: 'severe', text: '7-10: Dolor severo', value: 3 }
      ]
    },
    {
      id: 'duration',
      question: '¿Cuánto tiempo ha tenido este dolor?',
      type: 'single',
      options: [
        { id: 'acute', text: 'Menos de 2 semanas', value: 1 },
        { id: 'subacute', text: '2 semanas a 3 meses', value: 2 },
        { id: 'chronic', text: 'Más de 3 meses', value: 3 }
      ]
    },
    {
      id: 'triggers',
      question: '¿Cuándo experimenta más dolor?',
      type: 'multiple',
      options: [
        { id: 'activity', text: 'Durante actividad/ejercicio', value: 1 },
        { id: 'rest', text: 'En reposo', value: 2 },
        { id: 'night', text: 'Por la noche', value: 2 },
        { id: 'morning', text: 'En la mañana', value: 1 },
        { id: 'weather', text: 'Con cambios de clima', value: 1 }
      ]
    },
    {
      id: 'symptoms',
      question: '¿Qué otros síntomas está experimentando?',
      type: 'multiple',
      options: [
        { id: 'stiffness', text: 'Rigidez', value: 1 },
        { id: 'swelling', text: 'Hinchazón', value: 1 },
        { id: 'instability', text: 'Inestabilidad/ceder', value: 2 },
        { id: 'locking', text: 'Bloqueo o atrapamiento', value: 2 },
        { id: 'weakness', text: 'Debilidad', value: 1 },
        { id: 'numbness', text: 'Entumecimiento/hormigueo', value: 2 }
      ]
    },
    {
      id: 'impact',
      question: '¿Cómo afecta esto su vida diaria?',
      type: 'multiple',
      options: [
        { id: 'work', text: 'Dificultad en el trabajo', value: 2 },
        { id: 'sleep', text: 'Interfiere con el sueño', value: 2 },
        { id: 'exercise', text: 'No puede hacer ejercicio', value: 1 },
        { id: 'stairs', text: 'Problemas con escaleras', value: 2 },
        { id: 'walking', text: 'Dificultad para caminar', value: 3 },
        { id: 'household', text: 'Tareas domésticas difíciles', value: 1 }
      ]
    }
  ]
}

export default function DiagnosticQuiz({ locale = 'en', className, onComplete }: DiagnosticQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string[]>>({})
  const [result, setResult] = useState<QuizResult | null>(null)
  const [selectedJoint, setSelectedJoint] = useState<string>('')

  const quizQuestions = questions[locale as keyof typeof questions] || questions.en

  const handleAnswer = useCallback((questionId: string, answerId: string, joint?: string) => {
    const question = quizQuestions.find(q => q.id === questionId)
    
    if (question?.type === 'single') {
      setAnswers(prev => ({ ...prev, [questionId]: [answerId] }))
      if (joint) {
        setSelectedJoint(joint)
      }
    } else {
      setAnswers(prev => {
        const currentAnswers = prev[questionId] || []
        const isSelected = currentAnswers.includes(answerId)
        
        if (isSelected) {
          return { ...prev, [questionId]: currentAnswers.filter(id => id !== answerId) }
        } else {
          return { ...prev, [questionId]: [...currentAnswers, answerId] }
        }
      })
    }
  }, [quizQuestions])

  const calculateResult = useCallback((): QuizResult => {
    let totalScore = 0
    let severityScore = 0
    
    // Calculate total score and severity
    quizQuestions.forEach(question => {
      const questionAnswers = answers[question.id] || []
      questionAnswers.forEach(answerId => {
        const option = question.options.find(opt => opt.id === answerId)
        if (option) {
          totalScore += option.value
          if (question.id === 'severity') {
            severityScore = option.value
          }
        }
      })
    })

    // Determine severity
    let severity: 'mild' | 'moderate' | 'severe' = 'mild'
    if (severityScore >= 3 || totalScore >= 12) {
      severity = 'severe'
    } else if (severityScore >= 2 || totalScore >= 8) {
      severity = 'moderate'
    }

    // Determine likely condition based on joint and symptoms
    const getLikelyCondition = (joint: string, severity: string) => {
      const conditionMap: Record<string, Record<string, string>> = {
        en: {
          knee: severity === 'severe' ? 'Knee Arthritis or Meniscus Tear' : 'Knee Pain Syndrome',
          shoulder: severity === 'severe' ? 'Rotator Cuff Tear' : 'Shoulder Impingement',
          hip: severity === 'severe' ? 'Hip Arthritis' : 'Hip Bursitis',
          elbow: severity === 'severe' ? 'Tennis/Golfer\'s Elbow' : 'Elbow Tendinitis',
          'hand-wrist': severity === 'severe' ? 'Carpal Tunnel Syndrome' : 'Wrist Strain',
          'foot-ankle': severity === 'severe' ? 'Plantar Fasciitis' : 'Ankle Sprain'
        },
        es: {
          knee: severity === 'severe' ? 'Artritis de Rodilla o Desgarro de Menisco' : 'Síndrome de Dolor de Rodilla',
          shoulder: severity === 'severe' ? 'Desgarro del Manguito Rotador' : 'Impingement de Hombro',
          hip: severity === 'severe' ? 'Artritis de Cadera' : 'Bursitis de Cadera',
          elbow: severity === 'severe' ? 'Tennis/Golfer\'s Elbow' : 'Tendinitis de Codo',
          'hand-wrist': severity === 'severe' ? 'Síndrome del Túnel Carpiano' : 'Distensión de Muñeca',
          'foot-ankle': severity === 'severe' ? 'Fascitis Plantar' : 'Esguince de Tobillo'
        }
      }
      
      return conditionMap[locale]?.[joint] || (locale === 'es' ? 'Condición Ortopédica' : 'Orthopedic Condition')
    }

    // Generate recommendations
    const getRecommendations = (severity: string) => {
      const recMap: Record<string, string[]> = {
        en: {
          mild: [
            'Rest and activity modification',
            'Over-the-counter pain medication',
            'Ice and heat therapy',
            'Gentle stretching exercises'
          ],
          moderate: [
            'Schedule consultation with specialist',
            'Physical therapy evaluation',
            'Consider anti-inflammatory medication',
            'Modify work/activity patterns'
          ],
          severe: [
            'Schedule urgent specialist consultation',
            'Comprehensive imaging studies',
            'Discuss treatment options',
            'Consider injection therapy or surgery'
          ]
        },
        es: {
          mild: [
            'Reposo y modificación de actividad',
            'Medicamentos de venta libre',
            'Terapia de hielo y calor',
            'Ejercicios de estiramiento suave'
          ],
          moderate: [
            'Programar consulta con especialista',
            'Evaluación de fisioterapia',
            'Considerar medicamentos antiinflamatorios',
            'Modificar patrones de trabajo/actividad'
          ],
          severe: [
            'Programar consulta urgente con especialista',
            'Estudios de imagen integrales',
            'Discutir opciones de tratamiento',
            'Considerar terapia de inyección o cirugía'
          ]
        }
      }
      
      return recMap[locale]?.[severity] || recMap.en[severity]
    }

    return {
      likelyCondition: getLikelyCondition(selectedJoint, severity),
      joint: selectedJoint,
      severity,
      recommendations: getRecommendations(severity),
      confidence: Math.min(Math.max((totalScore / 15) * 100, 60), 95)
    }
  }, [answers, quizQuestions, selectedJoint, locale])

  const handleNext = useCallback(() => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      const quizResult = calculateResult()
      setResult(quizResult)
      onComplete?.(quizResult)
    }
  }, [currentQuestion, quizQuestions.length, calculateResult, onComplete])

  const handlePrevious = useCallback(() => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }, [currentQuestion])

  const canProceed = useCallback(() => {
    const question = quizQuestions[currentQuestion]
    const questionAnswers = answers[question.id] || []
    return questionAnswers.length > 0
  }, [currentQuestion, answers, quizQuestions])

  const resetQuiz = useCallback(() => {
    setCurrentQuestion(0)
    setAnswers({})
    setResult(null)
    setSelectedJoint('')
  }, [])

  if (result) {
    return (
      <div className={cn('max-w-2xl mx-auto', className)}>
        <Card variant="medical">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle level={2}>
              {locale === 'es' ? 'Resultados del Diagnóstico' : 'Diagnostic Results'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {locale === 'es' ? 'Condición Posible:' : 'Likely Condition:'}
              </h3>
              <p className="text-lg text-blue-600 font-medium">{result.likelyCondition}</p>
              <p className="text-sm text-gray-600 mt-1">
                {locale === 'es' 
                  ? `Severidad: ${result.severity === 'mild' ? 'Leve' : result.severity === 'moderate' ? 'Moderada' : 'Severa'} | Confianza: ${Math.round(result.confidence)}%`
                  : `Severity: ${result.severity} | Confidence: ${Math.round(result.confidence)}%`
                }
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">
                {locale === 'es' ? 'Recomendaciones:' : 'Recommendations:'}
              </h4>
              <div className="space-y-2">
                {result.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {result.severity !== 'mild' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-1">
                      {locale === 'es' ? 'Consulta Recomendada' : 'Consultation Recommended'}
                    </h4>
                    <p className="text-yellow-700 text-sm">
                      {locale === 'es'
                        ? 'Sus síntomas sugieren que se beneficiaría de una evaluación profesional. Programe una consulta con nuestros especialistas.'
                        : 'Your symptoms suggest you would benefit from professional evaluation. Schedule a consultation with our specialists.'
                      }
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <HealthcareButton
                className="flex-1"
                priority="high"
                onClick={() => {
                  // This would integrate with the appointment booking system
                  console.log('Schedule appointment for:', result.joint)
                }}
              >
                {locale === 'es' ? 'Programar Consulta' : 'Schedule Consultation'}
              </HealthcareButton>
              <HealthcareButton
                variant="secondary"
                onClick={resetQuiz}
              >
                {locale === 'es' ? 'Nuevo Quiz' : 'Retake Quiz'}
              </HealthcareButton>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const question = quizQuestions[currentQuestion]

  return (
    <div className={cn('max-w-2xl mx-auto', className)}>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{locale === 'es' ? 'Pregunta' : 'Question'} {currentQuestion + 1} {locale === 'es' ? 'de' : 'of'} {quizQuestions.length}</span>
          <span>{Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <Card variant="medical">
        <CardHeader>
          <CardTitle level={3}>{question.question}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {question.options.map((option) => {
              const isSelected = (answers[question.id] || []).includes(option.id)
              
              return (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(question.id, option.id, option.joint)}
                  className={cn(
                    'w-full text-left p-4 rounded-lg border-2 transition-all duration-200',
                    isSelected
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'
                  )}
                >
                  <div className="flex items-center">
                    <div className={cn(
                      'w-4 h-4 rounded-full mr-3 border-2 flex items-center justify-center',
                      isSelected 
                        ? 'border-blue-500 bg-blue-500' 
                        : 'border-gray-300'
                    )}>
                      {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span className="font-medium">{option.text}</span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="flex justify-between mt-8">
            <HealthcareButton
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              {locale === 'es' ? 'Anterior' : 'Previous'}
            </HealthcareButton>
            
            <HealthcareButton
              onClick={handleNext}
              disabled={!canProceed()}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              {currentQuestion === quizQuestions.length - 1 
                ? (locale === 'es' ? 'Ver Resultados' : 'See Results')
                : (locale === 'es' ? 'Siguiente' : 'Next')
              }
            </HealthcareButton>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}