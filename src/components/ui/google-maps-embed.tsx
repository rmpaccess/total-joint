'use client'

import { cn } from '@/lib/utils'

interface GoogleMapsEmbedProps {
  address: string
  name?: string
  className?: string
  zoom?: number
  maptype?: 'roadmap' | 'satellite' | 'hybrid' | 'terrain'
}

export default function GoogleMapsEmbed({ 
  address, 
  name, 
  className, 
  zoom = 15,
  maptype = 'roadmap' 
}: GoogleMapsEmbedProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
  
  // If no API key, show fallback
  if (!apiKey || apiKey === 'demo_key') {
    return (
      <div className={cn("relative w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center", className)}>
        <div className="text-center p-6">
          <div className="mb-4">
            <svg className="w-16 h-16 mx-auto text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            {name || 'Location Map'}
          </h3>
          <p className="text-gray-600 mb-4">{address}</p>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            View in Google Maps
          </a>
        </div>
      </div>
    )
  }

  // Create the Google Maps embed URL
  const baseUrl = 'https://www.google.com/maps/embed/v1/place'
  const params = new URLSearchParams({
    key: apiKey,
    q: encodeURIComponent(address),
    zoom: zoom.toString(),
    maptype: maptype
  })

  const embedUrl = `${baseUrl}?${params.toString()}`

  return (
    <div className={cn("relative w-full h-64", className)}>
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Map showing location of ${name || address}`}
        className="rounded-lg"
      />
      
      {/* Fallback/Alternative link */}
      <div className="absolute bottom-2 right-2">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-3 py-1 bg-white/90 text-blue-600 text-sm font-medium rounded-full shadow-lg hover:bg-white transition-colors"
        >
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          Open in Maps
        </a>
      </div>
    </div>
  )
}