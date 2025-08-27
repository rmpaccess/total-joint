'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, User, MapPin, Clock, TrendingUp, AlertTriangle, CheckCircle, Brain, Stethoscope } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { diagnosticQuestions, diagnosticEngine, type QuizResult, type PatientAssessment } from '@/lib/diagnostic/quiz-engine'
import RealisticBodyMap from './RealisticBodyMap'
import { useAppointmentModal } from '@/contexts/AppointmentModalContext'

interface DiagnosticQuizProps {
  locale?: string
  className?: string
  onComplete?: (results: QuizResult[]) => void
}

interface BodyMapProps {
  selectedAreas: string[]
  onAreaSelect: (areas: string[]) => void
  locale: string
}

const BodyMap: React.FC<BodyMapProps> = ({ selectedAreas, onAreaSelect, locale }) => {
  const bodyAreas = [
    { id: 'shoulder', x: 45, y: 15, label: locale === 'es' ? 'Hombro' : 'Shoulder' },
    { id: 'elbow', x: 35, y: 35, label: locale === 'es' ? 'Codo' : 'Elbow' },
    { id: 'wrist', x: 25, y: 55, label: locale === 'es' ? 'Muñeca' : 'Wrist' },
    { id: 'hip', x: 50, y: 45, label: locale === 'es' ? 'Cadera' : 'Hip' },
    { id: 'knee', x: 50, y: 70, label: locale === 'es' ? 'Rodilla' : 'Knee' },
    { id: 'ankle', x: 50, y: 90, label: locale === 'es' ? 'Tobillo' : 'Ankle' }
  ]

  const handleAreaClick = (areaId: string) => {
    const newSelection = selectedAreas.includes(areaId)
      ? selectedAreas.filter(id => id !== areaId)
      : [...selectedAreas, areaId]
    onAreaSelect(newSelection)
  }

  return (
    <div className="relative w-full max-w-md mx-auto">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-80 border-2 border-blue-200 rounded-lg bg-blue-50"
      >
        {/* Simple body outline */}
        <path
          d="M50 5 L55 15 L60 25 L65 35 L70 45 L65 55 L60 65 L55 75 L50 85 L50 95 L45 85 L40 75 L35 65 L30 55 L35 45 L40 35 L35 25 L40 15 L45 15 Z"
          fill="#E3F2FD"
          stroke="#1976D2"
          strokeWidth="0.5"
        />
        
        {/* Interactive areas */}
        {bodyAreas.map((area) => (
          <g key={area.id}>
            <circle
              cx={area.x}
              cy={area.y}
              r="8"
              fill={selectedAreas.includes(area.id) ? '#FF5722' : '#2196F3'}
              stroke={selectedAreas.includes(area.id) ? '#D32F2F' : '#1565C0'}
              strokeWidth="2"
              className="cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => handleAreaClick(area.id)}
            />
            <text
              x={area.x}
              y={area.y + 15}
              textAnchor="middle"
              fontSize="6"
              fill="#1976D2"
              className="pointer-events-none font-medium"
            >
              {area.label}
            </text>
          </g>
        ))}
      </svg>
      
      <div className="mt-4 text-center text-sm text-gray-600">
        {locale === 'es' 
          ? 'Haga clic en las áreas donde siente dolor'
          : 'Click on areas where you feel pain'
        }
      </div>
    </div>
  )
}

export default function DiagnosticQuiz({ locale = 'en', className, onComplete }: DiagnosticQuizProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [results, setResults] = useState<QuizResult[] | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const { openModal } = useAppointmentModal()

  const currentQuestion = diagnosticQuestions[currentStep]
  const isLastQuestion = currentStep === diagnosticQuestions.length - 1
  const progress = ((currentStep + 1) / diagnosticQuestions.length) * 100

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }))
  }

  const handleNext = async () => {
    if (isLastQuestion) {
      setIsProcessing(true)
      
      // Create patient assessment
      const assessment: PatientAssessment = {
        answers,
        results: [],
        riskFactors: answers.red_flags || [],
        symptoms: answers.pain_triggers || [],
        duration: answers.pain_duration || '',
        intensity: answers.pain_intensity || 0,
        location: Array.isArray(answers.primary_location) ? answers.primary_location : [answers.primary_location],
        functionalImpact: answers.functional_impact?.length || 0,
        redFlags: answers.red_flags || []
      }

      // Analyze symptoms using AI engine
      const diagnosticResults = diagnosticEngine.analyzeSymptoms(assessment)
      
      setTimeout(() => {
        setResults(diagnosticResults)
        setIsProcessing(false)
        setShowResults(true)
        onComplete?.(diagnosticResults)
      }, 2000) // Simulate processing time for better UX
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const renderQuestion = () => {
    if (!currentQuestion) return null

    const questionText = currentQuestion.question[locale as 'en' | 'es']

    switch (currentQuestion.type) {
      case 'location':
        return (
          <div className="space-y-6">
            {currentQuestion.bodyMap ? (
              <RealisticBodyMap
                selectedAreas={answers[currentQuestion.id] || []}
                onAreaSelect={(areas) => handleAnswer(currentQuestion.id, areas)}
                locale={locale}
                className="mx-auto"
              />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {currentQuestion.options?.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleAnswer(currentQuestion.id, option.id)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      answers[currentQuestion.id] === option.id
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {option.label[locale as 'en' | 'es']}
                  </button>
                ))}
              </div>
            )}
          </div>
        )

      case 'single':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(currentQuestion.id, option.id)}
                className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                  answers[currentQuestion.id] === option.id
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full border-2 mr-3 ${
                    answers[currentQuestion.id] === option.id
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300'
                  }`} />
                  {option.label[locale as 'en' | 'es']}
                </div>
              </button>
            ))}
          </div>
        )

      case 'multiple':
        return (
          <div className="space-y-3">
            {currentQuestion.options?.map((option) => {
              const isSelected = (answers[currentQuestion.id] || []).includes(option.id)
              return (
                <button
                  key={option.id}
                  onClick={() => {
                    const current = answers[currentQuestion.id] || []
                    const updated = isSelected
                      ? current.filter((id: string) => id !== option.id)
                      : [...current, option.id]
                    handleAnswer(currentQuestion.id, updated)
                  }}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-900'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-4 h-4 rounded border-2 mr-3 flex items-center justify-center ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {isSelected && <CheckCircle className="w-3 h-3 text-white" />}
                    </div>
                    {option.label[locale as 'en' | 'es']}
                  </div>
                </button>
              )
            })}
          </div>
        )

      case 'scale':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {answers[currentQuestion.id] || 0}
              </div>
              <div className="text-sm text-gray-600">
                {locale === 'es' ? 'Nivel de dolor' : 'Pain level'}
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={answers[currentQuestion.id] || 0}
              onChange={(e) => handleAnswer(currentQuestion.id, parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>{locale === 'es' ? 'Sin dolor' : 'No pain'}</span>
              <span>{locale === 'es' ? 'Dolor severo' : 'Severe pain'}</span>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return 'text-red-600 bg-red-100'
      case 'high': return 'text-orange-600 bg-orange-100'
      case 'moderate': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-green-600 bg-green-100'
    }
  }

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'urgent': return <AlertTriangle className="w-5 h-5" />
      case 'high': return <TrendingUp className="w-5 h-5" />
      case 'moderate': return <Clock className="w-5 h-5" />
      default: return <CheckCircle className="w-5 h-5" />
    }
  }

  if (showResults && results) {
    return (
      <div className={`max-w-4xl mx-auto ${className}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Results Header */}
          <Card variant="medical">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle level={1} className="text-2xl md:text-3xl">
                {locale === 'es' ? 'Sus Resultados de Evaluación' : 'Your Assessment Results'}
              </CardTitle>
              <p className="text-gray-600 mt-2">
                {locale === 'es' 
                  ? 'Basado en sus respuestas, aquí están sus posibles condiciones:'
                  : 'Based on your responses, here are your possible conditions:'
                }
              </p>
            </CardHeader>
          </Card>

          {/* Condition Results */}
          <div className="space-y-4">
            {results.map((result, index) => (
              <motion.div
                key={result.condition}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card variant="medical">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {diagnosticEngine['conditionDatabase'][result.condition]?.name[locale as 'en' | 'es']}
                        </h3>
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <div className="w-full bg-gray-200 rounded-full h-2 mr-3" style={{ width: '100px' }}>
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-1000"
                                style={{ width: `${result.probability}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium">
                              {Math.round(result.probability)}% {locale === 'es' ? 'coincidencia' : 'match'}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center ${getUrgencyColor(result.urgency)}`}>
                        {getUrgencyIcon(result.urgency)}
                        <span className="ml-1 capitalize">{result.urgency}</span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                          <Stethoscope className="w-4 h-4 mr-2" />
                          {locale === 'es' ? 'Especialistas Recomendados' : 'Recommended Specialists'}
                        </h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          {result.recommendedSpecialists.map((specialist, idx) => (
                            <li key={idx} className="capitalize">{specialist.replace('-', ' ')}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {locale === 'es' ? 'Próximos Pasos' : 'Next Steps'}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {result.nextSteps[locale as 'en' | 'es']}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <HealthcareButton 
              onClick={openModal}
              size="lg" 
              priority="high"
              icon={<User className="w-5 h-5" />}
              className="!text-white !important"
            >
              {locale === 'es' ? 'Programar Consulta' : 'Schedule Consultation'}
            </HealthcareButton>
            <HealthcareButton 
              variant="outline" 
              size="lg"
              onClick={() => {
                setCurrentStep(0)
                setAnswers({})
                setResults(null)
                setShowResults(false)
              }}
            >
              {locale === 'es' ? 'Tomar Otra Evaluación' : 'Take Another Assessment'}
            </HealthcareButton>
          </div>

          {/* Disclaimer */}
          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-4 text-center">
              <p className="text-sm text-yellow-800">
                <AlertTriangle className="w-4 h-4 inline mr-1" />
                {locale === 'es' 
                  ? 'Esta evaluación es solo para fines informativos y no reemplaza el consejo médico profesional.'
                  : 'This assessment is for informational purposes only and does not replace professional medical advice.'
                }
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  if (isProcessing) {
    return (
      <div className={`max-w-2xl mx-auto text-center py-16 ${className}`}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-6"
        />
        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
          {locale === 'es' ? 'Analizando Sus Síntomas...' : 'Analyzing Your Symptoms...'}
        </h3>
        <p className="text-gray-600">
          {locale === 'es' 
            ? 'Nuestro motor de diagnóstico de IA está procesando sus respuestas'
            : 'Our AI diagnostic engine is processing your responses'
          }
        </p>
      </div>
    )
  }

  return (
    <div className={`max-w-3xl mx-auto ${className}`}>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">
            {locale === 'es' ? 'Progreso' : 'Progress'}
          </span>
          <span className="text-sm font-medium text-gray-500">
            {currentStep + 1} / {diagnosticQuestions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card variant="medical">
            <CardHeader>
              <CardTitle level={2} className="text-xl md:text-2xl">
                {currentQuestion?.question[locale as 'en' | 'es']}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderQuestion()}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <HealthcareButton
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 0}
          icon={<ChevronLeft className="w-4 h-4" />}
        >
          {locale === 'es' ? 'Anterior' : 'Previous'}
        </HealthcareButton>

        <HealthcareButton
          onClick={handleNext}
          disabled={!answers[currentQuestion?.id]}
          icon={<ChevronRight className="w-4 h-4" />}
          priority="high"
        >
          {isLastQuestion 
            ? (locale === 'es' ? 'Ver Resultados' : 'Get Results')
            : (locale === 'es' ? 'Siguiente' : 'Next')
          }
        </HealthcareButton>
      </div>
    </div>
  )
}