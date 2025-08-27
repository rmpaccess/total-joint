/**
 * Privacy Compliance Component
 * HIPAA-compliant privacy controls and consent management
 */

'use client'

import React, { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/healthcare-card'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Shield, Eye, EyeOff, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PrivacySettings {
  analytics: boolean
  marketing: boolean
  functional: boolean
  necessary: boolean // Always true for healthcare sites
}

const PRIVACY_STORAGE_KEY = 'dfw-joint-privacy-settings'
const CONSENT_VERSION = '1.0'

export const PrivacyCompliance: React.FC<{ className?: string }> = ({ className }) => {
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState<PrivacySettings>({
    analytics: false,
    marketing: false,
    functional: true,
    necessary: true
  })

  useEffect(() => {
    // Check if user has already consented
    const savedSettings = localStorage.getItem(PRIVACY_STORAGE_KEY)
    
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings)
        if (parsed.version === CONSENT_VERSION) {
          setSettings(parsed.settings)
          return
        }
      } catch (error) {
        console.error('Error parsing privacy settings:', error)
      }
    }
    
    // Show banner if no valid consent found
    setShowBanner(true)
  }, [])

  const saveSettings = (newSettings: PrivacySettings) => {
    setSettings(newSettings)
    localStorage.setItem(PRIVACY_STORAGE_KEY, JSON.stringify({
      settings: newSettings,
      timestamp: Date.now(),
      version: CONSENT_VERSION
    }))
    
    // Update analytics providers based on settings
    updateAnalyticsProviders(newSettings)
    setShowBanner(false)
  }

  const updateAnalyticsProviders = (privacySettings: PrivacySettings) => {
    // Dynamically enable/disable analytics based on user preferences
    if (typeof window !== 'undefined') {
      // GA4 Consent Mode
      if (window.gtag) {
        window.gtag('consent', 'update', {
          ad_storage: privacySettings.marketing ? 'granted' : 'denied',
          analytics_storage: privacySettings.analytics ? 'granted' : 'denied',
          functionality_storage: privacySettings.functional ? 'granted' : 'denied',
          personalization_storage: 'denied', // Always denied for HIPAA
          security_storage: 'granted', // Always granted for security
        })
      }

      // CallRail privacy settings
      if (window.CallRail && !privacySettings.marketing) {
        window.CallRail('config', { 
          disable_tracking: true,
          anonymize_calls: true 
        })
      }

      // Facebook Pixel
      if (window.fbq && !privacySettings.marketing) {
        window.fbq('consent', 'revoke')
      }
    }
  }

  const acceptAll = () => {
    saveSettings({
      analytics: true,
      marketing: true,
      functional: true,
      necessary: true
    })
  }

  const acceptNecessary = () => {
    saveSettings({
      analytics: false,
      marketing: false,
      functional: true,
      necessary: true
    })
  }

  const toggleSetting = (key: keyof PrivacySettings) => {
    if (key === 'necessary') return // Can't disable necessary cookies
    
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  if (!showBanner && !showSettings) return null

  return (
    <>
      {/* Privacy Banner */}
      {showBanner && (
        <div className={cn(
          'fixed bottom-0 left-0 right-0 z-50 bg-white shadow-2xl border-t-2 border-blue-600',
          className
        )}>
          <div className="max-w-7xl mx-auto p-4">
            <Card variant="medical" className="shadow-none border-0">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 mb-2">
                      Your Privacy & HIPAA Compliance
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      We respect your privacy and comply with HIPAA regulations. We use cookies and similar technologies 
                      to improve our website functionality and provide you with better healthcare information. 
                      You can choose which types of cookies to allow.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <HealthcareButton
                        onClick={acceptAll}
                        variant="primary"
                        size="sm"
                      >
                        Accept All
                      </HealthcareButton>
                      <HealthcareButton
                        onClick={acceptNecessary}
                        variant="secondary"
                        size="sm"
                      >
                        Necessary Only
                      </HealthcareButton>
                      <HealthcareButton
                        onClick={() => setShowSettings(true)}
                        variant="outline"
                        size="sm"
                      >
                        Customize Settings
                      </HealthcareButton>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Privacy Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <Card variant="medical" className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-blue-600" />
                  Privacy Settings
                </h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-slate-400 hover:text-slate-600"
                  aria-label="Close privacy settings"
                >
                  ×
                </button>
              </div>

              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">HIPAA Compliance Notice</h3>
                  <p className="text-sm text-blue-800">
                    As a healthcare website, we maintain strict privacy standards. 
                    We never collect, store, or share personal health information through analytics tools.
                  </p>
                </div>

                {/* Necessary Cookies */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-900">Necessary Cookies</h4>
                      <p className="text-sm text-slate-600">
                        Required for basic website functionality and security.
                      </p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm text-green-600 mr-2">Always Active</span>
                      <div className="w-10 h-6 bg-green-100 rounded-full relative">
                        <div className="w-4 h-4 bg-green-600 rounded-full absolute top-1 right-1"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Functional Cookies */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-900">Functional Cookies</h4>
                      <p className="text-sm text-slate-600">
                        Enable enhanced functionality like appointment booking and city selection.
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSetting('functional')}
                      className="relative"
                      aria-label="Toggle functional cookies"
                    >
                      <div className={cn(
                        'w-10 h-6 rounded-full transition-colors',
                        settings.functional ? 'bg-green-600' : 'bg-slate-300'
                      )}>
                        <div className={cn(
                          'w-4 h-4 bg-white rounded-full absolute top-1 transition-transform',
                          settings.functional ? 'translate-x-5' : 'translate-x-1'
                        )}></div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Analytics Cookies */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-900">Analytics Cookies</h4>
                      <p className="text-sm text-slate-600">
                        Help us understand website usage to improve our services (HIPAA-compliant).
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSetting('analytics')}
                      className="relative"
                      aria-label="Toggle analytics cookies"
                    >
                      <div className={cn(
                        'w-10 h-6 rounded-full transition-colors',
                        settings.analytics ? 'bg-green-600' : 'bg-slate-300'
                      )}>
                        <div className={cn(
                          'w-4 h-4 bg-white rounded-full absolute top-1 transition-transform',
                          settings.analytics ? 'translate-x-5' : 'translate-x-1'
                        )}></div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Marketing Cookies */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-900">Marketing Cookies</h4>
                      <p className="text-sm text-slate-600">
                        Used for call tracking and advertising measurement (no personal health data).
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSetting('marketing')}
                      className="relative"
                      aria-label="Toggle marketing cookies"
                    >
                      <div className={cn(
                        'w-10 h-6 rounded-full transition-colors',
                        settings.marketing ? 'bg-green-600' : 'bg-slate-300'
                      )}>
                        <div className={cn(
                          'w-4 h-4 bg-white rounded-full absolute top-1 transition-transform',
                          settings.marketing ? 'translate-x-5' : 'translate-x-1'
                        )}></div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200">
                <HealthcareButton
                  onClick={() => saveSettings(settings)}
                  variant="primary"
                  className="flex-1"
                >
                  Save Preferences
                </HealthcareButton>
                <HealthcareButton
                  onClick={() => setShowSettings(false)}
                  variant="outline"
                >
                  Cancel
                </HealthcareButton>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}

// Privacy Policy Link Component
export const PrivacyPolicyLink: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <a
      href="/privacy-policy"
      className={cn(
        'text-sm text-slate-600 hover:text-slate-800 underline inline-flex items-center gap-1',
        className
      )}
    >
      <Shield className="w-3 h-3" />
      Privacy Policy
    </a>
  )
}

// Global privacy settings access
declare global {
  interface Window {
    gtag: any
    fbq: any
    CallRail: any
  }
}

export { type PrivacySettings }