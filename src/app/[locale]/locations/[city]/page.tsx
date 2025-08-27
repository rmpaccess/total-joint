import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { dfwLocations, DFWLocation } from '@/data/dfw-locations'
import { LocationPage } from '@/components/locations/LocationPage'

interface LocationPageProps {
  params: Promise<{ locale: string; city: string }>
}

export async function generateStaticParams() {
  const cities = dfwLocations.map(location => location.city.toLowerCase().replace(' ', '-'))
  
  return cities.flatMap((city) => [
    { locale: 'en', city },
    { locale: 'es', city }
  ])
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { locale, city } = await params
  
  // Convert URL city to proper city name and find location
  const cityName = city.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')

  const location = dfwLocations.find(
    loc => loc.city.toLowerCase() === cityName.toLowerCase()
  )

  if (!location) {
    return {
      title: 'Location Not Found',
      description: 'The requested location could not be found.'
    }
  }

  const title = location.seoData.metaTitle
  const description = location.seoData.metaDescription
  
  return {
    title,
    description,
    keywords: [
      ...location.seoData.keywords,
      ...location.seoData.localKeywords,
      ...location.seoData.nearMeKeywords
    ].join(', '),
    openGraph: {
      title,
      description,
      url: `https://totaljointortho.com/${locale}/locations/${city}`,
      siteName: 'Total Joint Orthopedics',
      images: [
        {
          url: `/images/locations/${location.id}-hero.jpg`,
          width: 1200,
          height: 630,
          alt: `${location.name} - Orthopedic Surgery Center`,
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/images/locations/${location.id}-hero.jpg`],
    },
    alternates: {
      canonical: `https://totaljointortho.com/${locale}/locations/${city}`,
      languages: {
        'en': `/en/locations/${city}`,
        'es': `/es/locations/${city}`,
      },
    },
    other: {
      'geo.region': 'US-TX',
      'geo.placename': `${location.city}, Texas`,
      'geo.position': `${location.coordinates.lat};${location.coordinates.lng}`,
      'ICBM': `${location.coordinates.lat}, ${location.coordinates.lng}`,
    },
  }
}

export default async function CityLocationPage({ params }: LocationPageProps) {
  const { locale, city } = await params
  
  // Convert URL city to proper city name and find location
  const cityName = city.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ')

  const location = dfwLocations.find(
    loc => loc.city.toLowerCase() === cityName.toLowerCase()
  )
  
  if (!location) {
    notFound()
  }
  
  // Find nearby locations (within reasonable distance)
  const nearbyLocations = dfwLocations
    .filter(loc => loc.id !== location.id)
    .filter(loc => {
      // Simple distance calculation - within ~20 miles
      const distance = Math.sqrt(
        Math.pow(loc.coordinates.lat - location.coordinates.lat, 2) +
        Math.pow(loc.coordinates.lng - location.coordinates.lng, 2)
      ) * 69 // Rough conversion to miles
      return distance < 20
    })
    .sort((a, b) => {
      // Sort by distance
      const distanceA = Math.sqrt(
        Math.pow(a.coordinates.lat - location.coordinates.lat, 2) +
        Math.pow(a.coordinates.lng - location.coordinates.lng, 2)
      )
      const distanceB = Math.sqrt(
        Math.pow(b.coordinates.lat - location.coordinates.lat, 2) +
        Math.pow(b.coordinates.lng - location.coordinates.lng, 2)
      )
      return distanceA - distanceB
    })
    .slice(0, 3)

  const isSpanish = locale === 'es'

  return (
    <LocationPage 
      location={location} 
      nearbyLocations={nearbyLocations}
      isSpanish={isSpanish}
    />
  )
}