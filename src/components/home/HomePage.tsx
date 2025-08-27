'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Phone, MapPin, Calendar, Clock, Star, Award, Users, Shield } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useAppointmentModal } from '@/contexts/AppointmentModalContext'
import Link from 'next/link'

interface HomePageProps {
  locale: string
}

export default function HomePage({ locale }: HomePageProps) {
  const t = useTranslations()
  const router = useRouter()
  const { openModal } = useAppointmentModal()
  
  const jointConditions = [
    { key: 'knee', icon: '🦵', path: 'knee' },
    { key: 'shoulder', icon: '💪', path: 'shoulder' },
    { key: 'hip', icon: '🦴', path: 'hip' },
    { key: 'elbow', icon: '🎾', path: 'elbow' },
    { key: 'handWrist', icon: '✋', path: 'hand-wrist' },
    { key: 'footAnkle', icon: '🦶', path: 'foot-ankle' }
  ]

  const handleLearnMore = (path: string) => {
    router.push(`/${locale}/conditions/${path}`)
  }

  const handleCallNow = () => {
    window.location.href = 'tel:+12145550100'
  }
  
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 to-slate-900 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              {t('hero.headline')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
              {t('hero.subheadline')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={openModal}
                size="lg" 
                variant="medical" 
                className="text-lg px-8 py-4 !text-white !important"
              >
                <Calendar className="w-5 h-5 mr-2" />
                {t('hero.bookAppointment')}
              </Button>
              <Button 
                onClick={handleCallNow}
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-slate-900"
              >
                <Phone className="w-5 h-5 mr-2" />
                {t('hero.call', { phone: '(214) 555-0100' })}
              </Button>
            </div>
            
            <div className="mt-12 flex justify-center items-center space-x-8 text-sm">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <span>{t('hero.patientRating')}</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-gray-400" />
              <div className="flex items-center">
                <Shield className="w-4 h-4 text-green-400 mr-1" />
                <span>{t('hero.hipaaCompliant')}</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-gray-400" />
              <div className="flex items-center">
                <MapPin className="w-4 h-4 text-blue-400 mr-1" />
                <span>{t('hero.locations', { count: '15' })}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Joint Conditions Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('conditions.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('conditions.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jointConditions.map((joint, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="text-4xl mb-2">{joint.icon}</div>
                  <CardTitle className="text-xl">{t(`conditions.${joint.key}.title`)}</CardTitle>
                  <CardDescription>{t(`conditions.${joint.key}.description`)}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {t.raw(`conditions.${joint.key}.conditions`).map((condition: string, i: number) => (
                      <li key={i} className="flex items-center">
                        <div className="w-1 h-1 bg-blue-600 rounded-full mr-2" />
                        {condition}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    onClick={() => handleLearnMore(joint.path)}
                    className="w-full mt-4" 
                    variant="outline"
                  >
                    {t('conditions.learnMore')}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Approach Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('treatment.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('treatment.subtitle')}
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
            {[
              { key: 'selfCare', step: '1' },
              { key: 'injections', step: '2' },
              { key: 'minimally', step: '3' },
              { key: 'replacement', step: '4' }
            ].map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center max-w-xs relative">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mb-4">
                  {step.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{t(`treatment.steps.${step.key}.title`)}</h3>
                <p className="text-gray-600 text-sm">{t(`treatment.steps.${step.key}.description`)}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute left-full top-6 w-8 h-0.5 bg-gray-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('whyChoose.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('whyChoose.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { key: 'expertise', icon: Award },
              { key: 'technology', icon: Star },
              { key: 'locations', icon: MapPin },
              { key: 'support', icon: Users }
            ].map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <IconComponent className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">{t(`whyChoose.${feature.key}.title`)}</h3>
                    <p className="text-gray-600 text-sm">{t(`whyChoose.${feature.key}.description`)}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('cta.title')}
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            {t('cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={openModal}
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-4 bg-white text-blue-900 border-white hover:bg-blue-50 !text-blue-900 !important"
            >
              <Calendar className="w-5 h-5 mr-2" />
              {t('cta.scheduleConsultation')}
            </Button>
            <Button 
              onClick={handleCallNow}
              size="lg" 
              className="text-lg px-8 py-4 bg-blue-800 hover:bg-blue-700 text-white !text-white !important"
            >
              <Phone className="w-5 h-5 mr-2" />
              {t('cta.callNow')}
            </Button>
          </div>
          
          <div className="mt-8 text-blue-200 text-sm">
            <Clock className="w-4 h-4 inline mr-1" />
            {t('cta.availability')}
          </div>
        </div>
      </section>
    </div>
  )
}