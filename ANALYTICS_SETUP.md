# Analytics & Tracking Setup

This document outlines the complete analytics and tracking implementation for the DFW Joint Brand healthcare website.

## Overview

The analytics system is designed with HIPAA compliance in mind, tracking healthcare-specific conversions and patient interactions while protecting sensitive information.

## Providers Configured

### 1. Google Analytics 4 (GA4)
- **Purpose**: Website traffic, user behavior, and conversion tracking
- **HIPAA Compliance**: Enabled with IP anonymization and restricted data processing
- **Configuration**: `NEXT_PUBLIC_GA4_MEASUREMENT_ID`

### 2. Google Tag Manager (GTM)
- **Purpose**: Centralized tag management and advanced event tracking
- **Features**: Custom healthcare events, enhanced ecommerce, conversion funnel tracking
- **Configuration**: `NEXT_PUBLIC_GTM_CONTAINER_ID`

### 3. CallRail
- **Purpose**: Dynamic call tracking and phone conversion attribution
- **Features**: Traffic source-based number swapping, call recording, lead scoring
- **Configuration**: Multiple tracking numbers per traffic source

## Healthcare-Specific Tracking

### Primary Conversions
1. **Appointment Bookings** (Value: $150)
   - Online form submissions
   - Phone call appointments
   - Walk-in registrations

2. **Phone Calls** (Value: $75)
   - Qualified calls >60 seconds
   - Traffic source attribution
   - Location-specific tracking

3. **Form Submissions** (Value: $50)
   - Contact forms
   - Consultation requests
   - Diagnostic quiz completions

### Engagement Tracking
- Treatment page interactions
- Provider profile views
- City selector usage
- Diagnostic quiz completions
- Resource downloads

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
# Analytics Configuration
NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GA4_SERVER_SIDE=false
NEXT_PUBLIC_GTM_CONTAINER_ID=GTM-XXXXXXX
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=123456789012345
GOOGLE_SITE_VERIFICATION=your-google-site-verification-code

# Call Tracking - CallRail
NEXT_PUBLIC_CALLRAIL_ACCOUNT_ID=your-callrail-account-id
NEXT_PUBLIC_DEFAULT_PHONE=(214) 555-0100
NEXT_PUBLIC_CALLRAIL_ORGANIC=(214) 555-0101
NEXT_PUBLIC_CALLRAIL_PAID=(214) 555-0102
NEXT_PUBLIC_CALLRAIL_SOCIAL=(214) 555-0103
NEXT_PUBLIC_CALLRAIL_DIRECT=(214) 555-0104
CALLRAIL_API_KEY=your-callrail-api-key

# Conversion Tracking
NEXT_PUBLIC_CONVERSION_TRACKING_ENABLED=true
NEXT_PUBLIC_ENHANCED_ECOMMERCE_ENABLED=true
```

## Implementation Examples

### Basic Page Tracking
```tsx
import { useAnalytics } from '@/hooks/useAnalytics'

export default function TreatmentPage() {
  const analytics = useAnalytics()
  
  useEffect(() => {
    analytics.trackPageView({
      path: '/treatments/knee-replacement',
      title: 'Knee Replacement Surgery',
      pageType: 'treatment',
      condition: 'knee',
      treatment: 'joint-replacement'
    })
  }, [])
}
```

### Appointment Booking Tracking
```tsx
import { analytics } from '@/lib/analytics'

const handleAppointmentSubmit = async (appointmentData) => {
  // Submit appointment
  const appointment = await submitAppointment(appointmentData)
  
  // Track conversion
  analytics.trackAppointmentBooking({
    appointmentId: appointment.id,
    condition: appointmentData.condition,
    locationId: appointmentData.locationId,
    providerId: appointmentData.providerId,
    appointmentType: 'initial',
    bookingMethod: 'online',
    value: 150
  })
}
```

### Phone Call Tracking
```tsx
import { TrackingPhone } from '@/components/analytics/TrackingPhone'

<TrackingPhone 
  callType="appointment"
  locationId="dallas-main"
  className="text-lg font-semibold"
>
  Call Now
</TrackingPhone>
```

## HIPAA Compliance Features

### Data Sanitization
- Automatic PII filtering for all events
- Whitelisted parameters only
- No patient information in analytics

### Consent Management
- Default analytics consent: denied
- Functionality consent: granted
- User-controlled privacy settings

### Allowed Data Points
- Page views and navigation
- Treatment/condition interests
- Location preferences
- Appointment booking (anonymized)
- Phone call conversions
- Traffic sources and UTM parameters

### Prohibited Data
- Patient names or contact information
- Medical history or conditions (specific)
- Insurance information
- Any personally identifiable information

## Event Tracking Implementation

### Custom Events Available
```typescript
// Appointment booking
analytics.trackAppointmentBooking(data)

// Form submission
analytics.trackFormSubmission(data)

// Phone call
analytics.trackPhoneCall(data)

// Quiz completion
analytics.trackQuizCompletion(data)

// Treatment engagement
analytics.trackTreatmentEngagement(data)

// Provider profile view
analytics.trackProviderProfile(data)

// City selector
analytics.trackCitySelector(data)
```

### Enhanced Ecommerce
```typescript
// Service view
analytics.trackServiceView({
  id: 'knee-consultation',
  name: 'Knee Consultation',
  category: 'consultation',
  price: 150,
  locationId: 'dallas-main'
})

// Begin consultation booking
analytics.trackConsultationBegin([{
  id: 'knee-consultation',
  name: 'Knee Consultation',
  category: 'consultation',
  price: 150
}])
```

## CallRail Integration

### Dynamic Number Insertion
- Automatic phone number swapping based on traffic source
- Organic search: (214) 555-0101
- Paid ads: (214) 555-0102
- Social media: (214) 555-0103
- Direct visits: (214) 555-0104

### Call Event Tracking
```typescript
// Automatic tracking on tel: link clicks
<a href="tel:+12145550100" data-location-id="dallas">
  (214) 555-0100
</a>

// Manual call tracking
analytics.trackPhoneCall({
  callType: 'appointment',
  locationId: 'dallas-main',
  duration: 120 // seconds
})
```

## Testing & Verification

### Development Testing
1. Enable GTM Preview mode
2. Check browser console for tracking events
3. Verify CallRail number insertion
4. Test form submission tracking

### Production Verification
1. GA4 Real-time reports
2. GTM debug mode
3. CallRail call logs
4. Conversion tracking in Google Ads

## Performance Considerations

- All analytics scripts load asynchronously
- CallRail script loads after initial page render
- Event tracking is batched to minimize impact
- Server-side tracking option available for GA4

## Privacy & Security

### HIPAA Requirements Met
✅ No PII collection
✅ Data anonymization
✅ Consent management
✅ Audit trail capability
✅ Data retention controls

### Security Measures
- Environment variables for sensitive keys
- Client-side key rotation capability
- Error boundaries for analytics failures
- Graceful degradation when analytics unavailable

## Troubleshooting

### Common Issues
1. **Analytics not loading**: Check environment variables
2. **Events not firing**: Verify provider initialization
3. **Phone numbers not swapping**: Check CallRail account ID
4. **GTM events missing**: Verify container ID and tags

### Debug Mode
Set `NODE_ENV=development` to enable:
- Console logging for all events
- GTM preview mode compatibility
- Detailed error messages
- Test mode for GA4

## Analytics Dashboard

Access the built-in analytics dashboard at `/admin/analytics` (requires authentication) to view:
- Real-time conversion tracking
- Call analytics summary
- Traffic source performance
- Form completion rates
- Patient engagement metrics

## Maintenance

### Regular Tasks
- Monthly: Review conversion tracking accuracy
- Quarterly: Update CallRail numbers if needed
- Annually: Audit HIPAA compliance implementation
- As needed: Update tracking for new features

### Performance Monitoring
- Page load impact of analytics scripts
- Event tracking success rates
- CallRail API response times
- GTM container load performance