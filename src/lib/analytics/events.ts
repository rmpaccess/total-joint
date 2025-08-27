/**
 * Analytics Event Definitions
 * Standardized event tracking for healthcare conversions and interactions
 */

// Core conversion events
export interface AppointmentBookingEvent {
  event: 'appointment_booking'
  event_category: 'conversion'
  event_label: string
  value: number
  currency: 'USD'
  location_id?: string
  condition: string
  provider_specialty?: string
  appointment_type: 'initial' | 'follow_up' | 'urgent_care'
  booking_method: 'online' | 'phone' | 'walk_in'
  city: string
  traffic_source?: string
}

export interface FormSubmissionEvent {
  event: 'form_submission'
  event_category: 'lead_generation'
  event_label: string
  form_type: 'contact' | 'appointment' | 'quiz' | 'consultation'
  location_id?: string
  condition?: string
  step_completed?: number
  total_steps?: number
  city: string
}

export interface PhoneCallEvent {
  event: 'phone_call'
  event_category: 'conversion'
  event_label: string
  call_type: 'appointment' | 'information' | 'urgent'
  tracking_number: string
  location_id?: string
  traffic_source?: string
  city: string
}

export interface QuizCompletionEvent {
  event: 'diagnostic_quiz_completion'
  event_category: 'engagement'
  event_label: string
  quiz_type: string
  score?: number
  condition_suggested?: string
  location_suggested?: string
  city: string
}

// Engagement tracking events
export interface PageViewEvent {
  event: 'page_view'
  page_title: string
  page_location: string
  page_type: 'home' | 'condition' | 'treatment' | 'provider' | 'location' | 'other'
  condition?: string
  treatment?: string
  provider_id?: string
  location_id?: string
  city?: string
  locale: string
}

export interface TreatmentEngagementEvent {
  event: 'treatment_engagement'
  event_category: 'engagement'
  event_label: string
  treatment_type: string
  interaction_type: 'view_details' | 'view_providers' | 'view_locations' | 'book_appointment'
  time_on_page?: number
  scroll_depth?: number
  city: string
}

export interface ProviderProfileEvent {
  event: 'provider_profile_view'
  event_category: 'engagement'
  event_label: string
  provider_id: string
  provider_specialty: string
  location_id: string
  interaction_type: 'view_profile' | 'view_availability' | 'book_appointment'
  city: string
}

export interface CitySelectorEvent {
  event: 'city_selector_use'
  event_category: 'navigation'
  event_label: string
  selected_city: string
  previous_city?: string
  selection_method: 'dropdown' | 'map' | 'auto_detect'
}

// Enhanced ecommerce events for healthcare
export interface HealthcareEcommerceEvent {
  event: 'purchase' | 'begin_checkout' | 'add_to_cart'
  event_category: 'ecommerce'
  currency: 'USD'
  value: number
  items: Array<{
    item_id: string
    item_name: string
    item_category: 'consultation' | 'treatment' | 'surgery'
    item_category2?: string
    price: number
    quantity: number
    location_id?: string
    provider_id?: string
  }>
  transaction_id?: string
  coupon?: string
}

// UTM and traffic source tracking
export interface TrafficSourceEvent {
  event: 'session_start'
  traffic_source: 'organic' | 'paid' | 'social' | 'direct' | 'referral' | 'email'
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  referrer?: string
  city?: string
}

// Error and performance tracking
export interface ErrorTrackingEvent {
  event: 'exception'
  event_category: 'error'
  description: string
  fatal: boolean
  page_location: string
  user_agent?: string
}

export interface PerformanceEvent {
  event: 'timing_complete'
  event_category: 'performance'
  name: string
  value: number
  page_type?: string
}

// Type union for all events
export type AnalyticsEvent = 
  | AppointmentBookingEvent
  | FormSubmissionEvent
  | PhoneCallEvent
  | QuizCompletionEvent
  | PageViewEvent
  | TreatmentEngagementEvent
  | ProviderProfileEvent
  | CitySelectorEvent
  | HealthcareEcommerceEvent
  | TrafficSourceEvent
  | ErrorTrackingEvent
  | PerformanceEvent

// Event value calculations for healthcare conversions
export const getEventValue = (eventType: string, data?: any): number => {
  const values = {
    appointment_booking: 150, // Average value of a booked appointment
    phone_call: 75, // Value of a qualified phone call
    form_submission: 50, // Value of a lead form submission
    diagnostic_quiz_completion: 25, // Value of quiz completion
    provider_profile_view: 10, // Value of provider engagement
    treatment_engagement: 15 // Value of treatment page engagement
  }
  
  return values[eventType as keyof typeof values] || 0
}

// Event priority for conversion optimization
export const getEventPriority = (eventType: string): 'high' | 'medium' | 'low' => {
  const priorities = {
    appointment_booking: 'high',
    phone_call: 'high',
    form_submission: 'high',
    diagnostic_quiz_completion: 'medium',
    treatment_engagement: 'medium',
    provider_profile_view: 'medium',
    page_view: 'low',
    session_start: 'low'
  }
  
  return priorities[eventType as keyof typeof priorities] || 'low'
}