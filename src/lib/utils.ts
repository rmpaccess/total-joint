import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Validation schemas
import { z } from "zod"

export const phoneSchema = z.string().regex(/^\(\d{3}\) \d{3}-\d{4}$/, {
  message: "Phone number must be in format (123) 456-7890"
})

export const leadFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: phoneSchema,
  condition: z.string().min(1, "Please select a condition"),
  locationPreference: z.string().optional(),
  message: z.string().optional(),
  hipaaConsent: z.boolean().refine((val) => val === true, {
    message: "HIPAA consent is required"
  }),
  marketingConsent: z.boolean().default(false)
})

export const appointmentFormSchema = z.object({
  providerId: z.string().optional(),
  locationId: z.string().min(1, "Please select a location"),
  appointmentDate: z.string().min(1, "Please select a date"),
  appointmentTime: z.string().min(1, "Please select a time"),
  reason: z.string().min(10, "Please provide more details about your visit"),
  insurance: z.string().optional(),
  isNewPatient: z.boolean().default(true)
})

// Format phone number as user types
export function formatPhoneNumber(value: string): string {
  // Remove all non-digits
  const phoneNumber = value.replace(/\D/g, '')
  
  // Format as (XXX) XXX-XXXX
  if (phoneNumber.length >= 10) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`
  } else if (phoneNumber.length >= 6) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6)}`
  } else if (phoneNumber.length >= 3) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`
  } else {
    return phoneNumber
  }
}

// SEO utilities
export function generateMetadata(
  title: string,
  description: string,
  path?: string,
  image?: string
) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://dfwjoint.com'
  
  return {
    title: `${title} | DFW Joint Brand - Expert Orthopedic Care`,
    description,
    openGraph: {
      title: `${title} | DFW Joint Brand`,
      description,
      url: path ? `${baseUrl}${path}` : baseUrl,
      siteName: 'DFW Joint Brand',
      images: [
        {
          url: image || '/images/og-default.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | DFW Joint Brand`,
      description,
      images: [image || '/images/og-default.jpg'],
    },
    alternates: {
      canonical: path ? `${baseUrl}${path}` : baseUrl,
      languages: {
        'en-US': path ? `${baseUrl}${path}` : baseUrl,
        'es-US': path ? `${baseUrl}/es${path}` : `${baseUrl}/es`,
      },
    },
  }
}