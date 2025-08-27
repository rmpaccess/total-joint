/**
 * AI-Powered Diagnostic Quiz Engine
 * Intelligent patient assessment and specialist routing system
 */

export interface QuizQuestion {
  id: string
  type: 'single' | 'multiple' | 'scale' | 'location' | 'duration' | 'intensity'
  question: {
    en: string
    es: string
  }
  options?: {
    id: string
    label: {
      en: string
      es: string
    }
    weight: number
    conditions: string[]
  }[]
  bodyMap?: boolean
  required: boolean
  skipLogic?: {
    condition: string
    skipTo: string
  }[]
}

export interface QuizResult {
  condition: string
  probability: number
  urgency: 'low' | 'moderate' | 'high' | 'urgent'
  recommendedSpecialists: string[]
  recommendedTreatments: string[]
  nextSteps: {
    en: string
    es: string
  }
  followUpQuestions?: string[]
}

export interface PatientAssessment {
  answers: Record<string, any>
  results: QuizResult[]
  riskFactors: string[]
  symptoms: string[]
  duration: string
  intensity: number
  location: string[]
  functionalImpact: number
  redFlags: string[]
}

// Advanced diagnostic questions with medical logic
export const diagnosticQuestions: QuizQuestion[] = [
  {
    id: 'primary_location',
    type: 'location',
    bodyMap: true,
    question: {
      en: 'Where are you experiencing pain or discomfort? (Click on the body diagram)',
      es: '¿Dónde experimenta dolor o molestias? (Haga clic en el diagrama del cuerpo)'
    },
    options: [
      {
        id: 'knee',
        label: { en: 'Knee', es: 'Rodilla' },
        weight: 1.0,
        conditions: ['knee-pain', 'arthritis', 'meniscus-tear', 'acl-injury']
      },
      {
        id: 'shoulder',
        label: { en: 'Shoulder', es: 'Hombro' },
        weight: 1.0,
        conditions: ['rotator-cuff', 'shoulder-impingement', 'frozen-shoulder']
      },
      {
        id: 'hip',
        label: { en: 'Hip', es: 'Cadera' },
        weight: 1.0,
        conditions: ['hip-arthritis', 'labral-tear', 'hip-impingement']
      },
      {
        id: 'elbow',
        label: { en: 'Elbow', es: 'Codo' },
        weight: 1.0,
        conditions: ['tennis-elbow', 'golfers-elbow', 'elbow-arthritis']
      },
      {
        id: 'wrist',
        label: { en: 'Wrist/Hand', es: 'Muñeca/Mano' },
        weight: 1.0,
        conditions: ['carpal-tunnel', 'trigger-finger', 'wrist-arthritis']
      },
      {
        id: 'ankle',
        label: { en: 'Foot/Ankle', es: 'Pie/Tobillo' },
        weight: 1.0,
        conditions: ['plantar-fasciitis', 'ankle-sprain', 'achilles-tendinitis']
      }
    ],
    required: true
  },
  {
    id: 'pain_duration',
    type: 'single',
    question: {
      en: 'How long have you been experiencing this pain?',
      es: '¿Cuánto tiempo ha estado experimentando este dolor?'
    },
    options: [
      {
        id: 'acute',
        label: { en: 'Less than 1 week (sudden onset)', es: 'Menos de 1 semana (inicio súbito)' },
        weight: 0.8,
        conditions: ['acute-injury', 'sprain', 'strain']
      },
      {
        id: 'subacute',
        label: { en: '1 week to 3 months', es: '1 semana a 3 meses' },
        weight: 1.0,
        conditions: ['overuse-injury', 'tendinitis', 'bursitis']
      },
      {
        id: 'chronic',
        label: { en: 'More than 3 months', es: 'Más de 3 meses' },
        weight: 1.2,
        conditions: ['arthritis', 'chronic-pain', 'degenerative-changes']
      },
      {
        id: 'progressive',
        label: { en: 'Getting gradually worse over time', es: 'Empeorando gradualmente con el tiempo' },
        weight: 1.1,
        conditions: ['progressive-arthritis', 'tendon-degeneration']
      }
    ],
    required: true
  },
  {
    id: 'pain_intensity',
    type: 'scale',
    question: {
      en: 'On a scale of 1-10, how would you rate your pain at its worst?',
      es: 'En una escala del 1 al 10, ¿cómo calificaría su dolor en su peor momento?'
    },
    required: true
  },
  {
    id: 'pain_triggers',
    type: 'multiple',
    question: {
      en: 'What makes your pain worse? (Select all that apply)',
      es: '¿Qué empeora su dolor? (Seleccione todas las que correspondan)'
    },
    options: [
      {
        id: 'movement',
        label: { en: 'Movement or activity', es: 'Movimiento o actividad' },
        weight: 0.9,
        conditions: ['mechanical-pain', 'joint-dysfunction']
      },
      {
        id: 'rest',
        label: { en: 'Rest or inactivity', es: 'Descanso o inactividad' },
        weight: 1.1,
        conditions: ['inflammatory-arthritis', 'stiffness']
      },
      {
        id: 'weather',
        label: { en: 'Weather changes', es: 'Cambios climáticos' },
        weight: 1.0,
        conditions: ['arthritis', 'chronic-condition']
      },
      {
        id: 'morning',
        label: { en: 'Morning stiffness', es: 'Rigidez matutina' },
        weight: 1.2,
        conditions: ['rheumatoid-arthritis', 'osteoarthritis']
      },
      {
        id: 'repetitive',
        label: { en: 'Repetitive motions', es: 'Movimientos repetitivos' },
        weight: 1.0,
        conditions: ['overuse-syndrome', 'tendinitis']
      }
    ],
    required: true
  },
  {
    id: 'functional_impact',
    type: 'multiple',
    question: {
      en: 'Which activities are difficult or impossible for you? (Select all that apply)',
      es: '¿Qué actividades son difíciles o imposibles para usted? (Seleccione todas las que correspondan)'
    },
    options: [
      {
        id: 'walking',
        label: { en: 'Walking or climbing stairs', es: 'Caminar o subir escaleras' },
        weight: 1.2,
        conditions: ['knee-arthritis', 'hip-arthritis', 'severe-pain']
      },
      {
        id: 'lifting',
        label: { en: 'Lifting objects overhead', es: 'Levantar objetos por encima de la cabeza' },
        weight: 1.1,
        conditions: ['shoulder-impingement', 'rotator-cuff-tear']
      },
      {
        id: 'sleeping',
        label: { en: 'Sleeping through the night', es: 'Dormir toda la noche' },
        weight: 1.3,
        conditions: ['severe-arthritis', 'inflammatory-condition']
      },
      {
        id: 'gripping',
        label: { en: 'Gripping or grasping objects', es: 'Agarrar o sujetar objetos' },
        weight: 1.1,
        conditions: ['carpal-tunnel', 'arthritis', 'tendinitis']
      },
      {
        id: 'sports',
        label: { en: 'Sports or recreational activities', es: 'Deportes o actividades recreativas' },
        weight: 0.9,
        conditions: ['sports-injury', 'overuse-injury']
      }
    ],
    required: true
  },
  {
    id: 'red_flags',
    type: 'multiple',
    question: {
      en: 'Have you experienced any of these symptoms? (Select all that apply)',
      es: '¿Ha experimentado alguno de estos síntomas? (Seleccione todos los que correspondan)'
    },
    options: [
      {
        id: 'numbness',
        label: { en: 'Numbness or tingling', es: 'Entumecimiento u hormigueo' },
        weight: 1.5,
        conditions: ['nerve-compression', 'carpal-tunnel', 'radiculopathy']
      },
      {
        id: 'weakness',
        label: { en: 'Muscle weakness', es: 'Debilidad muscular' },
        weight: 1.4,
        conditions: ['nerve-injury', 'severe-tear', 'neurological']
      },
      {
        id: 'swelling',
        label: { en: 'Significant swelling', es: 'Hinchazón significativa' },
        weight: 1.2,
        conditions: ['acute-injury', 'infection', 'inflammatory-arthritis']
      },
      {
        id: 'deformity',
        label: { en: 'Visible deformity', es: 'Deformidad visible' },
        weight: 1.6,
        conditions: ['fracture', 'dislocation', 'severe-injury']
      },
      {
        id: 'fever',
        label: { en: 'Fever or systemic symptoms', es: 'Fiebre o síntomas sistémicos' },
        weight: 2.0,
        conditions: ['infection', 'inflammatory-disease']
      }
    ],
    required: true
  },
  {
    id: 'previous_treatment',
    type: 'multiple',
    question: {
      en: 'What treatments have you already tried? (Select all that apply)',
      es: '¿Qué tratamientos ya ha probado? (Seleccione todos los que correspondan)'
    },
    options: [
      {
        id: 'rest',
        label: { en: 'Rest and activity modification', es: 'Descanso y modificación de actividad' },
        weight: 0.9,
        conditions: ['conservative-management']
      },
      {
        id: 'medications',
        label: { en: 'Over-the-counter pain medications', es: 'Medicamentos para el dolor sin receta' },
        weight: 1.0,
        conditions: ['pain-management']
      },
      {
        id: 'physical_therapy',
        label: { en: 'Physical therapy', es: 'Fisioterapia' },
        weight: 1.1,
        conditions: ['rehabilitation']
      },
      {
        id: 'injections',
        label: { en: 'Steroid injections', es: 'Inyecciones de esteroides' },
        weight: 1.3,
        conditions: ['advanced-treatment']
      },
      {
        id: 'surgery',
        label: { en: 'Previous surgery', es: 'Cirugía previa' },
        weight: 1.5,
        conditions: ['surgical-history']
      }
    ],
    required: true
  }
]

// AI-powered diagnostic logic engine
export class DiagnosticEngine {
  private readonly conditionDatabase = {
    'knee-pain': {
      name: { en: 'Knee Pain', es: 'Dolor de Rodilla' },
      specialists: ['orthopedic-knee', 'sports-medicine'],
      treatments: ['physical-therapy', 'injections', 'arthroscopy', 'knee-replacement'],
      urgencyFactors: ['severe-pain', 'mechanical-symptoms', 'locking'],
      baseWeight: 1.0
    },
    'rotator-cuff': {
      name: { en: 'Rotator Cuff Injury', es: 'Lesión del Manguito Rotador' },
      specialists: ['orthopedic-shoulder', 'sports-medicine'],
      treatments: ['physical-therapy', 'injections', 'arthroscopy', 'rotator-cuff-repair'],
      urgencyFactors: ['weakness', 'night-pain', 'functional-loss'],
      baseWeight: 1.0
    },
    'hip-arthritis': {
      name: { en: 'Hip Arthritis', es: 'Artritis de Cadera' },
      specialists: ['orthopedic-hip', 'joint-replacement'],
      treatments: ['physical-therapy', 'injections', 'hip-replacement'],
      urgencyFactors: ['severe-functional-loss', 'sleep-disruption'],
      baseWeight: 1.0
    },
    'carpal-tunnel': {
      name: { en: 'Carpal Tunnel Syndrome', es: 'Síndrome del Túnel Carpiano' },
      specialists: ['hand-surgeon', 'orthopedic-upper-extremity'],
      treatments: ['splinting', 'injections', 'carpal-tunnel-release'],
      urgencyFactors: ['severe-numbness', 'muscle-weakness', 'thenar-atrophy'],
      baseWeight: 1.0
    }
  }

  analyzeSymptoms(assessment: PatientAssessment): QuizResult[] {
    const results: QuizResult[] = []
    const answers = assessment.answers

    // Calculate condition probabilities using weighted scoring
    for (const [conditionId, condition] of Object.entries(this.conditionDatabase)) {
      let totalWeight = 0
      let matchScore = 0

      // Analyze each answer for condition relevance
      for (const [questionId, answer] of Object.entries(answers)) {
        const question = diagnosticQuestions.find(q => q.id === questionId)
        if (!question?.options) continue

        if (Array.isArray(answer)) {
          // Multiple selection questions
          answer.forEach(answerId => {
            const option = question.options?.find(opt => opt.id === answerId)
            if (option && option.conditions.includes(conditionId)) {
              matchScore += option.weight
              totalWeight += 1
            }
          })
        } else {
          // Single selection questions
          const option = question.options?.find(opt => opt.id === answer)
          if (option && option.conditions.includes(conditionId)) {
            matchScore += option.weight
            totalWeight += 1
          }
        }
      }

      // Calculate probability with confidence adjustment
      const probability = totalWeight > 0 ? (matchScore / totalWeight) * 100 : 0

      if (probability > 20) { // Only include likely conditions
        // Determine urgency based on red flags and severity
        const urgency = this.calculateUrgency(assessment, conditionId)
        
        results.push({
          condition: conditionId,
          probability: Math.min(probability, 95), // Cap at 95% for medical safety
          urgency,
          recommendedSpecialists: condition.specialists,
          recommendedTreatments: condition.treatments,
          nextSteps: this.generateNextSteps(conditionId, urgency, assessment.answers.primary_location)
        })
      }
    }

    // Sort by probability and return top 3 results
    return results.sort((a, b) => b.probability - a.probability).slice(0, 3)
  }

  private calculateUrgency(assessment: PatientAssessment, conditionId: string): 'low' | 'moderate' | 'high' | 'urgent' {
    const redFlags = assessment.answers.red_flags || []
    const painLevel = assessment.answers.pain_intensity || 0
    const functionalImpact = assessment.answers.functional_impact || []

    // Urgent conditions
    if (redFlags.includes('fever') || redFlags.includes('deformity')) {
      return 'urgent'
    }

    // High urgency
    if (redFlags.includes('weakness') || redFlags.includes('numbness') || painLevel >= 8) {
      return 'high'
    }

    // Moderate urgency
    if (functionalImpact.includes('sleeping') || painLevel >= 6) {
      return 'moderate'
    }

    return 'low'
  }

  private generateNextSteps(conditionId: string, urgency: string, location: string): { en: string; es: string } {
    const baseSteps = {
      urgent: {
        en: `This requires immediate medical attention. Please call (214) 555-0100 or visit our clinic today.`,
        es: `Esto requiere atención médica inmediata. Llame al (214) 555-0100 o visite nuestra clínica hoy.`
      },
      high: {
        en: `We recommend scheduling an appointment within 1-2 weeks for proper evaluation and treatment planning.`,
        es: `Recomendamos programar una cita dentro de 1-2 semanas para una evaluación adecuada y planificación del tratamiento.`
      },
      moderate: {
        en: `Schedule an appointment for a comprehensive evaluation and discuss treatment options.`,
        es: `Programe una cita para una evaluación integral y discuta las opciones de tratamiento.`
      },
      low: {
        en: `Consider conservative treatment and schedule an appointment if symptoms persist or worsen.`,
        es: `Considere el tratamiento conservador y programe una cita si los síntomas persisten o empeoran.`
      }
    }

    return baseSteps[urgency as keyof typeof baseSteps]
  }

  // Generate personalized treatment recommendations
  generateTreatmentPlan(results: QuizResult[], answers: Record<string, any>): {
    immediate: string[]
    shortTerm: string[]
    longTerm: string[]
  } {
    const plan = {
      immediate: [] as string[],
      shortTerm: [] as string[],
      longTerm: [] as string[]
    }

    const topResult = results[0]
    if (!topResult) return plan

    // Immediate care recommendations
    if (topResult.urgency === 'urgent' || topResult.urgency === 'high') {
      plan.immediate.push('Professional medical evaluation')
      plan.immediate.push('Pain management as needed')
    }

    // Short-term treatment options
    if (!answers.previous_treatment?.includes('physical_therapy')) {
      plan.shortTerm.push('Physical therapy evaluation')
    }
    if (!answers.previous_treatment?.includes('medications')) {
      plan.shortTerm.push('Anti-inflammatory medications')
    }

    // Long-term treatment options
    if (topResult.probability > 70) {
      plan.longTerm.push(...topResult.recommendedTreatments)
    }

    return plan
  }
}

export const diagnosticEngine = new DiagnosticEngine()