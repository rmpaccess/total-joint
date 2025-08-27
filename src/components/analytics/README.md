# DFW Joint Brand Analytics & Conversion Tracking

This directory contains a comprehensive analytics and conversion tracking system designed specifically for healthcare websites, with full HIPAA compliance and privacy controls.

## Features

- **Google Analytics 4 (GA4)** with enhanced ecommerce events
- **CallRail Integration** for dynamic number insertion and call tracking
- **Google Tag Manager (GTM)** for centralized tag management
- **HIPAA-Compliant** tracking with privacy controls
- **Conversion Tracking** for appointments, forms, phone calls, and SMS
- **Event Tracking** for user interactions and engagement
- **Privacy Compliance** with consent management
- **Analytics Dashboard** for KPI monitoring

## Quick Start

### 1. Environment Setup

Create a `.env.local` file with your analytics credentials:

```bash
# Google Analytics 4
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA4_SERVER_SIDE=true

# Google Tag Manager
NEXT_PUBLIC_GTM_CONTAINER_ID=GTM-XXXXXXX

# CallRail
NEXT_PUBLIC_CALLRAIL_ACCOUNT_ID=123456789
NEXT_PUBLIC_DEFAULT_PHONE=(214) 555-0100
NEXT_PUBLIC_CALLRAIL_ORGANIC=(214) 555-0101
NEXT_PUBLIC_CALLRAIL_PAID=(214) 555-0102
NEXT_PUBLIC_CALLRAIL_SOCIAL=(214) 555-0103
NEXT_PUBLIC_CALLRAIL_DIRECT=(214) 555-0104

# Facebook Pixel (optional)
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=123456789012345
```

### 2. Basic Integration

Wrap your app with the AnalyticsProvider:

```tsx
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider'
import { PrivacyCompliance } from '@/components/analytics/PrivacyCompliance'

function App({ children, locale }) {
  return (
    <AnalyticsProvider locale={locale}>
      {children}
      <PrivacyCompliance />
    </AnalyticsProvider>
  )
}
```

### 3. Track Events

Use the analytics hooks in your components:

```tsx
import { useAnalytics } from '@/hooks/useAnalytics'

function MyComponent() {
  const { trackAppointmentBooking, trackFormSubmission } = useAnalytics()

  const handleBooking = () => {
    trackAppointmentBooking({
      condition: 'knee-pain',
      appointmentType: 'initial',
      bookingMethod: 'online',
      locationId: 'dallas-main'
    })
  }

  return (
    <button onClick={handleBooking}>
      Book Appointment
    </button>
  )
}
```

## Components

### Core Components

#### AnalyticsProvider
Provides analytics context throughout the application.

```tsx
<AnalyticsProvider locale="en" city="Dallas" userId="user123">
  {children}
</AnalyticsProvider>
```

#### PrivacyCompliance
HIPAA-compliant privacy banner and settings management.

```tsx
<PrivacyCompliance />
```

### Tracking Components

#### TrackingPhone
Dynamic phone number with CallRail integration.

```tsx
<TrackingPhone 
  callType="appointment" 
  locationId="dallas-main"
  showIcon 
  variant="button"
/>
```

#### TrackingButton
Button components with built-in analytics tracking.

```tsx
<BookAppointmentButton
  condition="knee-pain"
  locationId="dallas-main"
  appointmentType="initial"
>
  Book Appointment
</BookAppointmentButton>
```

#### AnalyticsDashboard
Internal KPI dashboard for monitoring performance.

```tsx
<AnalyticsDashboard isInternal={true} />
```

## Event Tracking

### Conversion Events

#### Appointment Bookings (Primary KPI)
```tsx
trackAppointmentBooking({
  appointmentId: 'appt_123',
  condition: 'knee-pain',
  locationId: 'dallas-main',
  providerId: 'dr-smith',
  appointmentType: 'initial',
  bookingMethod: 'online',
  value: 150
})
```

#### Phone Calls
```tsx
trackPhoneCall({
  callType: 'appointment',
  trackingNumber: '(214) 555-0101',
  locationId: 'dallas-main',
  duration: 180
})
```

#### Form Submissions
```tsx
trackFormSubmission({
  formType: 'contact',
  formId: 'contact-form-main',
  locationId: 'dallas-main',
  condition: 'knee-pain'
})
```

### Engagement Events

#### Treatment Page Interactions
```tsx
trackTreatmentEngagement({
  treatmentType: 'knee-replacement',
  interactionType: 'view_details',
  timeOnPage: 45000,
  scrollDepth: 85
})
```

#### Provider Profile Views
```tsx
trackProviderProfile({
  providerId: 'dr-smith',
  providerSpecialty: 'orthopedic-surgery',
  locationId: 'dallas-main',
  interactionType: 'view_profile'
})
```

#### Diagnostic Quiz Completion
```tsx
trackQuizCompletion({
  quizType: 'knee-pain-assessment',
  score: 4,
  conditionSuggested: 'knee-pain',
  locationSuggested: 'dallas-main'
})
```

## HIPAA Compliance

### Data Sanitization
All analytics events are automatically sanitized to remove PII:

```tsx
const hipaaCompliantFields = [
  'event_category',
  'event_label',
  'value',
  'location_id',
  'condition_type',
  'treatment_type',
  'provider_specialty',
  'city',
  'traffic_source'
]
```

### Consent Management
Users can control their privacy settings:

- **Necessary**: Always enabled (security, functionality)
- **Functional**: Enhanced features (appointment booking, city selection)
- **Analytics**: Usage tracking (HIPAA-compliant, no PII)
- **Marketing**: Call tracking, advertising (no health data)

### Default Settings
- IP anonymization enabled
- Google signals disabled
- Ad personalization disabled
- Restricted data processing enabled

## CallRail Integration

### Dynamic Number Insertion
Phone numbers automatically change based on traffic source:

- **Organic**: (214) 555-0101
- **Paid**: (214) 555-0102  
- **Social**: (214) 555-0103
- **Direct**: (214) 555-0104

### Call Quality Tracking
Automatically tracks:
- Call duration
- Call outcome
- Traffic source attribution
- Location attribution

## KPI Tracking

### Primary Metrics
- **Appointments Booked**: Main conversion goal
- **Phone Calls**: Secondary conversion
- **Form Submissions**: Lead generation
- **Cost Per Booking**: ROI measurement

### Location Breakdown
- Performance by city
- Conversion rates by location
- Provider-specific metrics

### Condition Analysis
- Popular conditions
- Conversion rates by condition
- Treatment interest tracking

## Development vs Production

### Development Mode
- Analytics disabled by default
- Console logging enabled
- Test mode for GA4
- Mock data for dashboard

### Production Mode
- Full analytics enabled
- HIPAA compliance active
- Real-time tracking
- Privacy controls required

## Advanced Usage

### Custom Events
Create custom tracking events:

```tsx
import { analytics } from '@/lib/analytics'

// Custom event tracking
analytics.trackTiming('page_load_time', 1200, 'performance')
analytics.trackError('API connection failed', false, 'booking_form')
```

### Server-Side Tracking
For enhanced privacy and accuracy:

```tsx
// Set up server-side GA4 events
// This requires Measurement Protocol implementation
```

### Webhook Integration
Connect with external systems:

```tsx
// CallRail webhook handler
const handleCallCompleted = (callData) => {
  // Process call completion
  // Update CRM
  // Trigger follow-up actions
}
```

## Testing

### Manual Testing
1. Enable analytics in development
2. Complete user flows
3. Verify events in GA4 debug view
4. Test privacy controls

### Automated Testing
```tsx
// Test analytics tracking
import { analytics } from '@/lib/analytics'

test('tracks appointment booking', () => {
  const spy = jest.spyOn(analytics, 'trackAppointmentBooking')
  // Trigger booking action
  expect(spy).toHaveBeenCalledWith(expectedData)
})
```

## Performance Considerations

### Bundle Size
- Analytics providers load asynchronously
- Tree-shaking eliminates unused code
- Lazy loading for dashboard components

### Loading Strategy
- Critical analytics load immediately
- Secondary providers load after page load
- Error boundaries prevent tracking failures from breaking UI

## Support

For questions or issues with the analytics implementation:

1. Check the browser console for error messages
2. Verify environment variables are set correctly
3. Test in GA4 debug mode
4. Review privacy settings in browser

## Migration Guide

### From Universal Analytics
1. Update measurement ID to GA4 format
2. Replace gtag events with new GA4 events  
3. Update custom dimensions mapping
4. Test enhanced ecommerce events

### From Other Platforms
1. Map existing events to our event schema
2. Update conversion tracking setup
3. Migrate historical data if needed
4. Update reporting dashboards