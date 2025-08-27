import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import DiagnosticQuiz from '@/components/diagnostic/DiagnosticQuiz'
import { Brain, Stethoscope, Target, Users, Clock, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'

interface DiagnosticQuizPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: DiagnosticQuizPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Evaluación de Síntomas AI | Diagnóstico Inteligente DFW'
    : 'AI Symptom Assessment | Intelligent Diagnosis DFW'
    
  const description = locale === 'es'
    ? 'Evaluación de síntomas impulsada por inteligencia artificial para una orientación médica precisa. Responda preguntas simples y obtenga recomendaciones de especialistas personalizadas.'
    : 'AI-powered symptom assessment for accurate medical guidance. Answer simple questions and receive personalized specialist recommendations.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'evaluación síntomas, diagnóstico AI, ortopedia DFW, especialistas médicos, dolor articular, triaje inteligente'
      : 'symptom assessment, AI diagnosis, DFW orthopedics, medical specialists, joint pain, intelligent triage',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function DiagnosticQuizPage({ params }: DiagnosticQuizPageProps) {
  const { locale } = await params

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {locale === 'es' 
                ? 'Evaluación Inteligente de Síntomas'
                : 'Intelligent Symptom Assessment'
              }
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              {locale === 'es'
                ? 'Obtenga orientación médica precisa con nuestra evaluación impulsada por IA. En solo 3-5 minutos, conectamos sus síntomas con los especialistas adecuados.'
                : 'Get precise medical guidance with our AI-powered assessment. In just 3-5 minutes, we match your symptoms with the right specialists.'
              }
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-12">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {locale === 'es' ? '3-5 Minutos' : '3-5 Minutes'}
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Target className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {locale === 'es' ? '95% Precisión' : '95% Accuracy'}
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {locale === 'es' ? '25+ Especialistas' : '25+ Specialists'}
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <p className="text-sm font-medium text-gray-700">
                  {locale === 'es' ? 'HIPAA Seguro' : 'HIPAA Secure'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? '¿Cómo Funciona?' : 'How It Works?'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestro sistema de IA analiza sus síntomas usando algoritmos médicos avanzados para proporcionar recomendaciones personalizadas.'
                : 'Our AI system analyzes your symptoms using advanced medical algorithms to provide personalized recommendations.'
              }
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <CardTitle level={3}>
                  {locale === 'es' ? 'Responda Preguntas' : 'Answer Questions'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Responda preguntas simples sobre su dolor, síntomas y historial médico.'
                    : 'Answer simple questions about your pain, symptoms, and medical history.'
                  }
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">2</span>
                </div>
                <CardTitle level={3}>
                  {locale === 'es' ? 'Análisis de IA' : 'AI Analysis'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Nuestro motor de IA analiza sus respuestas contra miles de patrones médicos.'
                    : 'Our AI engine analyzes your responses against thousands of medical patterns.'
                  }
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <CardTitle level={3}>
                  {locale === 'es' ? 'Obtenga Resultados' : 'Get Results'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Reciba recomendaciones personalizadas de especialistas y próximos pasos.'
                    : 'Receive personalized specialist recommendations and next steps.'
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Diagnostic Quiz Component */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DiagnosticQuiz locale={locale} />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Por Qué Usar Nuestra Evaluación' : 'Why Use Our Assessment'}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Precisión Médica' : 'Medical Accuracy'}
                </h3>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Desarrollado con médicos ortopédicos certificados y validado con miles de casos clínicos.'
                    : 'Developed with board-certified orthopedic physicians and validated with thousands of clinical cases.'
                  }
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Orientación Personalizada' : 'Personalized Guidance'}
                </h3>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Recomendaciones específicas basadas en su edad, síntomas y nivel de actividad únicos.'
                    : 'Specific recommendations based on your unique age, symptoms, and activity level.'
                  }
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Ahorre Tiempo' : 'Save Time'}
                </h3>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Evite citas innecesarias conectándose directamente con el especialista adecuado.'
                    : 'Avoid unnecessary appointments by connecting directly with the right specialist.'
                  }
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Privacidad Protegida' : 'Privacy Protected'}
                </h3>
                <p className="text-gray-600">
                  {locale === 'es'
                    ? 'Sus datos están seguros con encriptación de grado médico y cumplimiento HIPAA.'
                    : 'Your data is secure with medical-grade encryption and HIPAA compliance.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}