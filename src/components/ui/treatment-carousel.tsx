'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Calendar, Clock, User, Activity } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './healthcare-card'
import { HealthcareButton } from './healthcare-button'

interface TreatmentOption {
  title: string
  description: string
  duration: string
  recovery: string
  success_rate?: string
  indications: string[]
  benefits: string[]
  process: string[]
  icon?: string
}

interface TreatmentCarouselProps {
  treatments: TreatmentOption[]
  locale: string
  specialty: string
}

export function TreatmentCarousel({ treatments, locale, specialty }: TreatmentCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % treatments.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + treatments.length) % treatments.length)
  }

  const currentTreatment = treatments[currentIndex]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {locale === 'es' 
              ? `Opciones de Tratamiento para ${specialty}` 
              : `${specialty} Treatment Options`
            }
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {locale === 'es'
              ? 'Exploramos todas las opciones de tratamiento, desde terapias conservadoras hasta procedimientos quirúrgicos avanzados.'
              : 'We explore all treatment options, from conservative therapies to advanced surgical procedures.'
            }
          </p>
        </div>

        <div className="relative">
          {/* Carousel Navigation */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={prevSlide}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              aria-label={locale === 'es' ? 'Tratamiento anterior' : 'Previous treatment'}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <div className="flex space-x-2">
              {treatments.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                  aria-label={`${locale === 'es' ? 'Ir a tratamiento' : 'Go to treatment'} ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              aria-label={locale === 'es' ? 'Siguiente tratamiento' : 'Next treatment'}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Treatment Details */}
          <Card variant="medical" className="min-h-[600px]">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  {currentTreatment.icon && <span className="text-3xl mr-3">{currentTreatment.icon}</span>}
                  {currentTreatment.title}
                </CardTitle>
                <span className="text-sm text-gray-500">
                  {currentIndex + 1} / {treatments.length}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 text-lg mb-8">{currentTreatment.description}</p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Key Info */}
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-500">
                          {locale === 'es' ? 'Duración' : 'Duration'}
                        </p>
                        <p className="font-semibold">{currentTreatment.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Activity className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-500">
                          {locale === 'es' ? 'Recuperación' : 'Recovery'}
                        </p>
                        <p className="font-semibold">{currentTreatment.recovery}</p>
                      </div>
                    </div>
                  </div>

                  {currentTreatment.success_rate && (
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">
                        {locale === 'es' ? 'Tasa de Éxito' : 'Success Rate'}
                      </h4>
                      <p className="text-green-700">{currentTreatment.success_rate}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Indicaciones' : 'Indications'}
                    </h4>
                    <ul className="space-y-2">
                      {currentTreatment.indications.map((indication, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{indication}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column - Benefits & Process */}
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Beneficios' : 'Benefits'}
                    </h4>
                    <ul className="space-y-2">
                      {currentTreatment.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0" />
                          <span className="text-gray-700">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Proceso' : 'Process'}
                    </h4>
                    <ol className="space-y-3">
                      {currentTreatment.process.map((step, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0 mt-0.5">
                            {index + 1}
                          </div>
                          <span className="text-gray-700">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t">
                <HealthcareButton
                  size="lg"
                  icon={<Calendar className="w-5 h-5" />}
                  priority="high"
                  className="flex-1"
                >
                  {locale === 'es' ? 'Consultar Tratamiento' : 'Discuss Treatment'}
                </HealthcareButton>
                <HealthcareButton
                  variant="outline"
                  size="lg"
                  icon={<User className="w-5 h-5" />}
                  className="flex-1"
                >
                  {locale === 'es' ? 'Ver Especialistas' : 'Find Specialists'}
                </HealthcareButton>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}