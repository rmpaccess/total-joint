'use client'

import { useState } from 'react'
import { Play, Clock, User, BookOpen, ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './healthcare-card'
import { HealthcareButton } from './healthcare-button'

interface Video {
  id: string
  title: string
  description: string
  duration: string
  thumbnail: string
  category: string
  surgeon?: string
  views?: string
  featured?: boolean
}

interface EducationalVideosProps {
  videos: Video[]
  locale: string
  specialty: string
}

export function EducationalVideos({ videos, locale, specialty }: EducationalVideosProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(videos[0] || null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { id: 'all', label: locale === 'es' ? 'Todos' : 'All' },
    { id: 'anatomy', label: locale === 'es' ? 'Anatomía' : 'Anatomy' },
    { id: 'conditions', label: locale === 'es' ? 'Condiciones' : 'Conditions' },
    { id: 'treatments', label: locale === 'es' ? 'Tratamientos' : 'Treatments' },
    { id: 'recovery', label: locale === 'es' ? 'Recuperación' : 'Recovery' },
    { id: 'exercises', label: locale === 'es' ? 'Ejercicios' : 'Exercises' }
  ]

  const filteredVideos = selectedCategory === 'all' 
    ? videos 
    : videos.filter(video => video.category === selectedCategory)

  const featuredVideos = videos.filter(video => video.featured)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {locale === 'es' 
              ? `Videos Educativos sobre ${specialty}`
              : `Educational Videos About ${specialty}`
            }
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {locale === 'es'
              ? 'Aprenda sobre su condición, opciones de tratamiento y proceso de recuperación directamente de nuestros especialistas.'
              : 'Learn about your condition, treatment options, and recovery process directly from our specialists.'
            }
          </p>
        </div>

        {/* Featured Video Section */}
        {featuredVideos.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {locale === 'es' ? 'Video Destacado' : 'Featured Video'}
            </h3>
            <Card variant="medical" className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="relative">
                  <div className="aspect-video bg-gray-900 rounded-lg relative overflow-hidden">
                    <img 
                      src={featuredVideos[0].thumbnail} 
                      alt={featuredVideos[0].title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <button className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                        <Play className="w-6 h-6 text-white ml-1" />
                      </button>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                      {featuredVideos[0].duration}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">
                    {featuredVideos[0].title}
                  </h4>
                  <p className="text-gray-600 mb-6">
                    {featuredVideos[0].description}
                  </p>
                  {featuredVideos[0].surgeon && (
                    <div className="flex items-center mb-4">
                      <User className="w-4 h-4 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">
                        Dr. {featuredVideos[0].surgeon}
                      </span>
                    </div>
                  )}
                  <HealthcareButton
                    icon={<Play className="w-4 h-4" />}
                    priority="high"
                  >
                    {locale === 'es' ? 'Ver Video' : 'Watch Video'}
                  </HealthcareButton>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredVideos.map((video) => (
            <Card key={video.id} variant="interactive" className="overflow-hidden cursor-pointer hover:scale-[1.02]">
              <div className="relative">
                <div className="aspect-video bg-gray-200">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-all flex items-center justify-center">
                    <button className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <Play className="w-4 h-4 text-white ml-0.5" />
                    </button>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                  {video.featured && (
                    <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      {locale === 'es' ? 'Destacado' : 'Featured'}
                    </div>
                  )}
                </div>
              </div>
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {video.title}
                </h4>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  {video.surgeon && (
                    <div className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      <span>Dr. {video.surgeon}</span>
                    </div>
                  )}
                  {video.views && (
                    <span>{video.views} {locale === 'es' ? 'vistas' : 'views'}</span>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Learning Resources CTA */}
        <Card variant="medical" className="bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {locale === 'es' 
                ? '¿Necesita Más Información?'
                : 'Need More Information?'
              }
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              {locale === 'es'
                ? 'Nuestro centro de recursos para pacientes incluye guías detalladas, ejercicios de recuperación y herramientas de preparación para cirugía.'
                : 'Our patient resource center includes detailed guides, recovery exercises, and surgery preparation tools.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <HealthcareButton
                size="lg"
                icon={<BookOpen className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Centro de Recursos' : 'Resource Center'}
              </HealthcareButton>
              <HealthcareButton
                variant="outline"
                size="lg"
                icon={<ChevronRight className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Programar Consulta' : 'Schedule Consultation'}
              </HealthcareButton>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}