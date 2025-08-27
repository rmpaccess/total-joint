'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Search, Filter, Star, Award, Users, Stethoscope } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { useAppointmentModal } from '@/contexts/AppointmentModalContext'

interface Provider {
  id: number
  name: string
  title: string
  image: string
  credentials: string
  education: string
  experience: string
  languages: string[]
  locations: string[]
  specialties: string[]
  jointFocus: string[]
  procedures: string[]
  outcomes: {
    surgeries: string
    satisfaction: string
    [key: string]: string
  }
  bio: string
  videoIntro: string
}

interface FilterOptions {
  joints: { value: string; label: string }[]
  procedures: { value: string; label: string }[]
  locations: { value: string; label: string }[]
  languages: { value: string; label: string }[]
}

interface ProviderDirectoryProps {
  providers: Provider[]
  filterOptions: FilterOptions
  locale: string
}

export default function ProviderDirectory({ providers, filterOptions, locale }: ProviderDirectoryProps) {
  const [selectedFilters, setSelectedFilters] = useState({
    joints: [] as string[],
    procedures: [] as string[],
    locations: [] as string[],
    languages: [] as string[]
  })
  const [showFilters, setShowFilters] = useState(false)
  const { openModal } = useAppointmentModal()

  const handleFilterChange = (category: keyof typeof selectedFilters, value: string) => {
    setSelectedFilters(prev => {
      const current = prev[category]
      const updated = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value]
      
      return {
        ...prev,
        [category]: updated
      }
    })
  }

  const clearAllFilters = () => {
    setSelectedFilters({
      joints: [],
      procedures: [],
      locations: [],
      languages: []
    })
  }

  const filteredProviders = useMemo(() => {
    return providers.filter(provider => {
      // Joint filter
      if (selectedFilters.joints.length > 0) {
        const hasMatchingJoint = provider.jointFocus.some(joint => 
          selectedFilters.joints.includes(joint)
        )
        if (!hasMatchingJoint) return false
      }

      // Procedures filter
      if (selectedFilters.procedures.length > 0) {
        const hasMatchingProcedure = provider.procedures.some(procedure => 
          selectedFilters.procedures.includes(procedure)
        )
        if (!hasMatchingProcedure) return false
      }

      // Locations filter
      if (selectedFilters.locations.length > 0) {
        const hasMatchingLocation = provider.locations.some(location => 
          selectedFilters.locations.includes(location.toLowerCase())
        )
        if (!hasMatchingLocation) return false
      }

      // Languages filter
      if (selectedFilters.languages.length > 0) {
        const hasMatchingLanguage = provider.languages.some(language => 
          selectedFilters.languages.includes(language.toLowerCase())
        )
        if (!hasMatchingLanguage) return false
      }

      return true
    })
  }, [providers, selectedFilters])

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (count, filters) => count + filters.length, 
    0
  )

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Filter className="w-5 h-5 mr-2 text-purple-600" />
              {locale === 'es' ? 'Filtros' : 'Filters'}
              {activeFilterCount > 0 && (
                <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </h3>
            <div className="flex items-center space-x-3">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  {locale === 'es' ? 'Limpiar todo' : 'Clear all'}
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden text-purple-600 hover:text-purple-700"
              >
                {showFilters ? (locale === 'es' ? 'Ocultar' : 'Hide') : (locale === 'es' ? 'Mostrar' : 'Show')}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {(showFilters || window?.innerWidth >= 768) && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6"
            >
              {/* Joint Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <Activity className="w-4 h-4 mr-2 text-purple-600" />
                  {locale === 'es' ? 'Articulación' : 'Joint'}
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {filterOptions.joints.map((joint) => (
                    <label key={joint.value} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.joints.includes(joint.value)}
                        onChange={() => handleFilterChange('joints', joint.value)}
                        className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700 hover:text-gray-900">
                        {joint.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Procedure Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <Stethoscope className="w-4 h-4 mr-2 text-purple-600" />
                  {locale === 'es' ? 'Procedimiento' : 'Procedure'}
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {filterOptions.procedures.map((procedure) => (
                    <label key={procedure.value} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.procedures.includes(procedure.value)}
                        onChange={() => handleFilterChange('procedures', procedure.value)}
                        className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700 hover:text-gray-900">
                        {procedure.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-purple-600" />
                  {locale === 'es' ? 'Ubicación' : 'Location'}
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {filterOptions.locations.map((location) => (
                    <label key={location.value} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.locations.includes(location.value)}
                        onChange={() => handleFilterChange('locations', location.value)}
                        className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700 hover:text-gray-900">
                        {location.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Language Filter */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <Users className="w-4 h-4 mr-2 text-purple-600" />
                  {locale === 'es' ? 'Idioma' : 'Language'}
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {filterOptions.languages.map((language) => (
                    <label key={language.value} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.languages.includes(language.value)}
                        onChange={() => handleFilterChange('languages', language.value)}
                        className="mr-3 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm text-gray-700 hover:text-gray-900">
                        {language.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="text-gray-600">
          {locale === 'es' ? 'Mostrando' : 'Showing'} {filteredProviders.length} {locale === 'es' ? 'de' : 'of'} {providers.length} {locale === 'es' ? 'especialistas' : 'specialists'}
        </div>
        {activeFilterCount > 0 && (
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">
              {locale === 'es' ? 'Filtros activos:' : 'Active filters:'}
            </span>
            <div className="flex flex-wrap gap-1">
              {Object.entries(selectedFilters).map(([category, filters]) =>
                filters.map(filter => {
                  const categoryOptions = filterOptions[category as keyof FilterOptions]
                  const option = categoryOptions.find(opt => opt.value === filter)
                  if (!option) return null
                  
                  return (
                    <span
                      key={`${category}-${filter}`}
                      className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
                    >
                      {option.label}
                      <button
                        onClick={() => handleFilterChange(category as keyof typeof selectedFilters, filter)}
                        className="ml-1 hover:text-purple-900"
                      >
                        ×
                      </button>
                    </span>
                  )
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Providers Grid */}
      <AnimatePresence mode="wait">
        {filteredProviders.length > 0 ? (
          <motion.div
            key="providers-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {filteredProviders.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card variant="medical" className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-10 h-10 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <CardTitle level={2} className="text-xl">{provider.name}</CardTitle>
                        <p className="text-purple-600 font-medium">{provider.title}</p>
                        <p className="text-gray-600 text-sm">{provider.credentials}</p>
                        <div className="flex items-center mt-2 space-x-4">
                          <span className="text-sm font-medium text-green-600">{provider.experience}</span>
                          <span className="text-sm text-gray-500">
                            {provider.languages.join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Especialidades:' : 'Specialties:'}
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {provider.specialties.map((specialty, idx) => (
                          <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Ubicaciones:' : 'Locations:'}
                      </h4>
                      <p className="text-gray-600 text-sm">{provider.locations.join(', ')}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        {locale === 'es' ? 'Resultados:' : 'Outcomes:'}
                      </h4>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-purple-600">{provider.outcomes.surgeries}</div>
                          <div className="text-xs text-gray-500">
                            {locale === 'es' ? 'Cirugías' : 'Surgeries'}
                          </div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-green-600">{provider.outcomes.satisfaction}</div>
                          <div className="text-xs text-gray-500">
                            {locale === 'es' ? 'Satisfacción' : 'Satisfaction'}
                          </div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-blue-600">
                            {provider.outcomes.complications || provider.outcomes.returnToSport || provider.outcomes.precision || provider.outcomes.sameDayDischarge || provider.outcomes.cartilageHealing || provider.outcomes.returnToActivity}
                          </div>
                          <div className="text-xs text-gray-500">
                            {provider.outcomes.complications ? (locale === 'es' ? 'Complicaciones' : 'Complications') :
                             provider.outcomes.returnToSport ? (locale === 'es' ? 'Regreso Deporte' : 'Return Sport') :
                             provider.outcomes.precision ? (locale === 'es' ? 'Precisión' : 'Precision') :
                             provider.outcomes.sameDayDischarge ? (locale === 'es' ? 'Alta Mismo Día' : 'Same Day') :
                             provider.outcomes.cartilageHealing ? (locale === 'es' ? 'Curación' : 'Healing') :
                             (locale === 'es' ? 'Regreso Actividad' : 'Return Activity')}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t">
                      <p className="text-gray-600 text-sm mb-4">{provider.bio}</p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <HealthcareButton 
                          onClick={openModal}
                          size="sm" 
                          className="flex-1 !text-white !important"
                          icon={<Calendar className="w-4 h-4" />}
                        >
                          {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
                        </HealthcareButton>
                        <HealthcareButton 
                          variant="outline" 
                          size="sm"
                          className="flex-1"
                          icon={<User className="w-4 h-4" />}
                        >
                          {locale === 'es' ? 'Ver Perfil Completo' : 'View Full Profile'}
                        </HealthcareButton>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {locale === 'es' ? 'No se encontraron especialistas' : 'No specialists found'}
            </h3>
            <p className="text-gray-600 mb-6">
              {locale === 'es' 
                ? 'Intenta ajustar tus filtros para encontrar más especialistas'
                : 'Try adjusting your filters to find more specialists'
              }
            </p>
            <HealthcareButton onClick={clearAllFilters} variant="outline">
              {locale === 'es' ? 'Limpiar filtros' : 'Clear filters'}
            </HealthcareButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}