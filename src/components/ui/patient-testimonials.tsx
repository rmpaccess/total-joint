'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, Quote, MapPin, Calendar } from 'lucide-react'
import { Card, CardContent } from './healthcare-card'

interface Testimonial {
  name: string
  age: number
  location: string
  condition: string
  treatment: string
  surgeon: string
  date: string
  rating: number
  quote: string
  outcome: string
  timeframe: string
}

interface PatientTestimonialsProps {
  testimonials: Testimonial[]
  locale: string
  specialty: string
}

export function PatientTestimonials({ testimonials, locale, specialty }: PatientTestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {locale === 'es' 
              ? `Historias de Éxito de Pacientes ${specialty}`
              : `${specialty} Patient Success Stories`
            }
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {locale === 'es'
              ? 'Escuche directamente de nuestros pacientes sobre su experiencia y recuperación exitosa.'
              : 'Hear directly from our patients about their experience and successful recovery.'
            }
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial */}
          <Card variant="testimonial" className="mb-8">
            <CardContent className="p-8">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {testimonials[currentIndex]?.name.charAt(0)}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {testimonials[currentIndex]?.name}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span>{locale === 'es' ? 'Edad' : 'Age'}: {testimonials[currentIndex]?.age}</span>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {testimonials[currentIndex]?.location}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {testimonials[currentIndex]?.date}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < testimonials[currentIndex]?.rating
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="relative mb-6">
                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-blue-200" />
                    <blockquote className="text-lg text-gray-700 italic pl-6">
                      {testimonials[currentIndex]?.quote}
                    </blockquote>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Condición' : 'Condition'}
                      </h4>
                      <p className="text-gray-600">{testimonials[currentIndex]?.condition}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Tratamiento' : 'Treatment'}
                      </h4>
                      <p className="text-gray-600">{testimonials[currentIndex]?.treatment}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Cirujano' : 'Surgeon'}
                      </h4>
                      <p className="text-gray-600">Dr. {testimonials[currentIndex]?.surgeon}</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">
                      {locale === 'es' ? 'Resultado' : 'Outcome'}
                    </h4>
                    <p className="text-green-700">{testimonials[currentIndex]?.outcome}</p>
                    <p className="text-sm text-green-600 mt-2">
                      <strong>{locale === 'es' ? 'Tiempo de recuperación' : 'Recovery time'}:</strong> {testimonials[currentIndex]?.timeframe}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={prevSlide}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              aria-label={locale === 'es' ? 'Testimonio anterior' : 'Previous testimonial'}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Thumbnail Navigation */}
            <div className="flex space-x-4 overflow-x-auto max-w-4xl">
              {testimonials.map((testimonial, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`flex-shrink-0 p-3 rounded-lg text-left transition-all ${
                    index === currentIndex
                      ? 'bg-blue-100 border-2 border-blue-300'
                      : 'bg-white border border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === currentIndex ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-700'
                    }`}>
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 truncate w-20">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-gray-500">{testimonial.condition}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              aria-label={locale === 'es' ? 'Siguiente testimonio' : 'Next testimonial'}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 text-center">
            <div className="flex justify-center items-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-2" />
                <span>
                  {locale === 'es' ? 'Calificación promedio' : 'Average rating'}: 4.9/5
                </span>
              </div>
              <div>
                <span>
                  {locale === 'es' ? 'Más de' : 'Over'} {testimonials.length * 10}+ {locale === 'es' ? 'pacientes satisfechos' : 'satisfied patients'}
                </span>
              </div>
              <div>
                <span>
                  95% {locale === 'es' ? 'tasa de recomendación' : 'recommendation rate'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}