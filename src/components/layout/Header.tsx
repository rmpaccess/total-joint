'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Phone, Menu, X, MapPin, Calendar, Globe } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useAppointmentModal } from '@/contexts/AppointmentModalContext'

interface HeaderProps {
  locale: string
}

export default function Header({ locale }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const t = useTranslations('navigation')
  const { openModal } = useAppointmentModal()

  const navigation = [
    { name: t('conditions'), href: `/${locale}/conditions` },
    { name: t('treatments'), href: `/${locale}/treatments` },
    { name: t('providers'), href: `/${locale}/providers` },
    { name: t('locations'), href: `/${locale}/locations` },
    { name: t('diagnosticQuiz'), href: `/${locale}/diagnostic-quiz` },
    { name: t('ptRehab'), href: `/${locale}/pt-rehab` },
    { name: t('imaging'), href: `/${locale}/imaging` },
    { name: t('patientResources'), href: `/${locale}/patient-resources` },
    { name: t('insurance'), href: `/${locale}/insurance` },
    { name: t('about'), href: `/${locale}/about` },
  ]

  const toggleLanguage = () => {
    const newLocale = locale === 'en' ? 'es' : 'en'
    const currentPath = pathname.replace(`/${locale}`, '')
    window.location.href = `/${newLocale}${currentPath}`
  }

  return (
    <>
      {/* Top Bar */}
      <div className="bg-blue-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:+14695551234" className="hover:text-blue-200">
                  (469) 555-1234
                </a>
              </div>
              <div className="hidden sm:flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>15 DFW Locations</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center hover:text-blue-200 transition-colors"
              >
                <Globe className="w-4 h-4 mr-1" />
                {locale === 'en' ? 'Español' : 'English'}
              </button>
              <Button 
                onClick={openModal}
                size="sm" 
                variant="outline" 
                className="text-white border-white hover:bg-white hover:text-blue-900 text-xs"
              >
                <Calendar className="w-3 h-3 mr-1" />
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 gap-12 xl:gap-16">
            {/* Logo */}
            <div className="flex items-center flex-shrink-0">
              <Link href={`/${locale}`} className="flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">DFW</span>
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-900">DFW Joint Brand</div>
                  <div className="text-sm text-gray-600">Expert Orthopedic Care</div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 2xl:space-x-10 flex-1 justify-center">
              {navigation.slice(0, 5).map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-gray-700 hover:text-blue-600 font-medium transition-colors text-sm xl:text-base whitespace-nowrap ${
                    pathname === item.href ? 'text-blue-600 border-b-2 border-blue-600 pb-1' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* More Menu */}
              <div className="relative group">
                <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors flex items-center text-sm xl:text-base whitespace-nowrap">
                  More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-2">
                    {navigation.slice(5).map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden sm:flex items-center space-x-4 flex-shrink-0">
              <a 
                href="tel:+14695551234"
                className="call-now-btn inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all h-9 rounded-md px-3 border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-400"
                onClick={(e) => {
                  // Ensure the link works by preventing any default interference
                  e.stopPropagation()
                  window.location.href = 'tel:+14695551234'
                }}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </a>
              <Button 
                onClick={openModal}
                variant="medical" 
                size="sm"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book Appointment
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4 pb-2 space-y-2">
                <a 
                  href="tel:+14695551234"
                  className="w-full call-now-btn-mobile inline-flex items-center justify-center text-sm font-medium py-2 px-4 border border-gray-300 rounded-md bg-white text-gray-900 transition-all hover:bg-gray-50 hover:border-gray-400"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.location.href = 'tel:+14695551234'
                  }}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call (469) 555-1234
                </a>
                <Button 
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    openModal()
                  }}
                  variant="medical" 
                  className="w-full"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}