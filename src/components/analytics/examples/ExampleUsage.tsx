/**
 * Example Analytics Integration Usage
 * Demonstrates how to integrate analytics tracking throughout the application
 */

'use client'

import React from 'react'
import { useAnalytics } from '@/hooks/useAnalytics'
import { TrackingPhone, TrackingSMS } from '@/components/analytics/TrackingPhone'
import { 
  BookAppointmentButton, 
  ViewTreatmentButton, 
  ViewProviderButton,
  QuizButton 
} from '@/components/analytics/TrackingButton'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'

// Example: Treatment page with analytics
export const ExampleTreatmentPage: React.FC = () => {
  const { trackTreatmentEngagement } = useAnalytics()

  React.useEffect(() => {
    // Track page view when component mounts
    trackTreatmentEngagement({
      treatmentType: 'knee-replacement',
      interactionType: 'view_details'
    })
  }, [trackTreatmentEngagement])

  const handleVideoPlay = () => {
    trackTreatmentEngagement({
      treatmentType: 'knee-replacement',
      interactionType: 'view_details',
      timeOnPage: Date.now()
    })
  }

  return (
    <div className="space-y-6">
      <Card variant="medical">
        <CardHeader>
          <CardTitle>Knee Replacement Surgery</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4">
            Our knee replacement procedure uses the latest minimally invasive techniques...
          </p>
          
          {/* Treatment engagement button */}
          <ViewTreatmentButton
            treatmentType="knee-replacement"
            interactionType="view_details"
          >
            Learn More About Knee Replacement
          </ViewTreatmentButton>
          
          {/* Appointment booking with specific context */}
          <BookAppointmentButton
            condition="knee-pain"
            appointmentType="initial"
            className="ml-4"
          >
            Book Knee Consultation
          </BookAppointmentButton>

          {/* Tracked phone number */}
          <div className="mt-4">
            <p>Call us directly: </p>
            <TrackingPhone 
              callType="appointment" 
              showIcon 
              variant="button"
              className="mt-2"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Example: Provider profile with analytics
export const ExampleProviderProfile: React.FC = () => {
  const { trackProviderProfile } = useAnalytics()

  React.useEffect(() => {
    trackProviderProfile({
      providerId: 'dr-smith',
      providerSpecialty: 'orthopedic-surgery',
      locationId: 'dallas-main',
      interactionType: 'view_profile'
    })
  }, [trackProviderProfile])

  const handleAvailabilityClick = () => {
    trackProviderProfile({
      providerId: 'dr-smith',
      providerSpecialty: 'orthopedic-surgery',
      locationId: 'dallas-main',
      interactionType: 'view_availability'
    })
  }

  return (
    <Card variant="medical">
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">Dr. John Smith, MD</h3>
        <p className="text-slate-600 mb-4">Orthopedic Surgery Specialist</p>
        
        <div className="space-y-3">
          <ViewProviderButton
            providerId="dr-smith"
            providerSpecialty="orthopedic-surgery"
            locationId="dallas-main"
            interactionType="view_profile"
          >
            View Full Profile
          </ViewProviderButton>
          
          <button 
            onClick={handleAvailabilityClick}
            className="text-blue-600 hover:text-blue-800 underline"
          >
            Check Availability
          </button>
          
          <BookAppointmentButton
            condition="general"
            providerId="dr-smith"
            locationId="dallas-main"
          >
            Book with Dr. Smith
          </BookAppointmentButton>
        </div>
      </CardContent>
    </Card>
  )
}

// Example: City selector with analytics
export const ExampleCitySelector: React.FC = () => {
  const { trackCitySelector } = useAnalytics()
  const [selectedCity, setSelectedCity] = React.useState('Dallas')

  const cities = ['Dallas', 'Plano', 'Fort Worth', 'Frisco', 'Allen']

  const handleCityChange = (newCity: string) => {
    trackCitySelector({
      selectedCity: newCity,
      previousCity: selectedCity,
      selectionMethod: 'dropdown'
    })
    setSelectedCity(newCity)
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold">Select Your City</h3>
      <select 
        value={selectedCity}
        onChange={(e) => handleCityChange(e.target.value)}
        className="border border-slate-300 rounded-lg px-3 py-2"
      >
        {cities.map(city => (
          <option key={city} value={city}>{city}</option>
        ))}
      </select>
      
      <p className="text-sm text-slate-600">
        Selected: {selectedCity} - <TrackingPhone callType="information" />
      </p>
    </div>
  )
}

// Example: Diagnostic quiz with analytics
export const ExampleDiagnosticQuiz: React.FC = () => {
  const { trackQuizCompletion } = useAnalytics()
  const [currentQuestion, setCurrentQuestion] = React.useState(0)
  const [score, setScore] = React.useState(0)

  const questions = [
    { question: 'Do you experience knee pain?', weight: 2 },
    { question: 'Is the pain worse in the morning?', weight: 1 },
    { question: 'Does activity make it worse?', weight: 2 }
  ]

  const handleAnswer = (points: number) => {
    const newScore = score + points
    setScore(newScore)
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Quiz completed
      const finalScore = newScore
      let suggestedCondition = 'general-consultation'
      
      if (finalScore >= 4) {
        suggestedCondition = 'knee-pain'
      } else if (finalScore >= 2) {
        suggestedCondition = 'joint-consultation'
      }

      trackQuizCompletion({
        quizType: 'knee-pain-assessment',
        score: finalScore,
        conditionSuggested: suggestedCondition,
        locationSuggested: 'dallas-main'
      })
    }
  }

  const isCompleted = currentQuestion >= questions.length

  return (
    <Card variant="medical">
      <CardHeader>
        <CardTitle>Knee Pain Assessment</CardTitle>
      </CardHeader>
      <CardContent>
        {!isCompleted ? (
          <div className="space-y-4">
            <div className="mb-4">
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
              <p className="text-sm text-slate-600 mt-2">
                Question {currentQuestion + 1} of {questions.length}
              </p>
            </div>
            
            <h4 className="text-lg font-semibold mb-4">
              {questions[currentQuestion].question}
            </h4>
            
            <div className="space-y-2">
              <button
                onClick={() => handleAnswer(questions[currentQuestion].weight)}
                className="w-full text-left p-3 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer(0)}
                className="w-full text-left p-3 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                No
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <h4 className="text-lg font-semibold text-green-600">Assessment Complete!</h4>
            <p>Based on your responses, we recommend scheduling a consultation.</p>
            
            <BookAppointmentButton
              condition="knee-pain"
              appointmentType="initial"
              className="mt-4"
            >
              Schedule Consultation
            </BookAppointmentButton>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Example: Contact form with analytics
export const ExampleContactForm: React.FC = () => {
  const { trackFormSubmission } = useAnalytics()
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Track form submission
    trackFormSubmission({
      formType: 'contact',
      formId: 'general-contact-form'
    })

    // Handle form submission logic here
    console.log('Form submitted:', formData)
  }

  return (
    <Card variant="medical">
      <CardHeader>
        <CardTitle>Contact Us</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Message
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              rows={4}
              className="w-full border border-slate-300 rounded-lg px-3 py-2"
              required
            />
          </div>
          
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Send Message
          </button>
          
          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-sm text-slate-600 mb-2">Prefer to call?</p>
            <TrackingPhone 
              callType="information"
              showIcon
              variant="button"
            />
            <p className="text-sm text-slate-600 mt-2">Or send us a text:</p>
            <TrackingSMS 
              message="I have a question about your services"
              className="text-sm"
            />
          </div>
        </form>
      </CardContent>
    </Card>
  )
}