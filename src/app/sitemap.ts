import { MetadataRoute } from 'next'
import { generateSeoPageMatrix, dfwCities, orthopedicConditions, treatmentOptions } from '@/lib/seo/local-seo-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dfwjoint.com'
  const pages = generateSeoPageMatrix()
  
  const sitemapEntries: MetadataRoute.Sitemap = [
    // Main pages
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages: {
          en: baseUrl,
          es: `${baseUrl}/es`,
        },
      },
    },
    // Conditions pages
    {
      url: `${baseUrl}/conditions`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/conditions`,
          es: `${baseUrl}/es/conditions`,
        },
      },
    },
    // Treatments pages
    {
      url: `${baseUrl}/treatments`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/treatments`,
          es: `${baseUrl}/es/treatments`,
        },
      },
    },
    // Locations main page
    {
      url: `${baseUrl}/locations`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/locations`,
          es: `${baseUrl}/es/locations`,
        },
      },
    },
    // Providers page
    {
      url: `${baseUrl}/providers`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/providers`,
          es: `${baseUrl}/es/providers`,
        },
      },
    },
    // Other important pages
    {
      url: `${baseUrl}/diagnostic-quiz`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/diagnostic-quiz`,
          es: `${baseUrl}/es/diagnostic-quiz`,
        },
      },
    },
    {
      url: `${baseUrl}/physical-therapy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/physical-therapy`,
          es: `${baseUrl}/es/physical-therapy`,
        },
      },
    },
    {
      url: `${baseUrl}/imaging`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/imaging`,
          es: `${baseUrl}/es/imaging`,
        },
      },
    },
    {
      url: `${baseUrl}/insurance-pricing`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/insurance-pricing`,
          es: `${baseUrl}/es/insurance-pricing`,
        },
      },
    },
    {
      url: `${baseUrl}/patient-resources`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/patient-resources`,
          es: `${baseUrl}/es/patient-resources`,
        },
      },
    },
  ]

  // Add individual condition pages
  orthopedicConditions.forEach(condition => {
    sitemapEntries.push({
      url: `${baseUrl}/conditions/${condition.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/conditions/${condition.slug}`,
          es: `${baseUrl}/es/conditions/${condition.slug}`,
        },
      },
    })
  })

  // Add individual treatment pages
  treatmentOptions.forEach(treatment => {
    sitemapEntries.push({
      url: `${baseUrl}/treatments/${treatment.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          en: `${baseUrl}/treatments/${treatment.slug}`,
          es: `${baseUrl}/es/treatments/${treatment.slug}`,
        },
      },
    })
  })

  // Add programmatic local SEO pages
  const localPages = pages.filter(page => page.type !== 'city') // Exclude city-only pages as they're handled separately
  
  localPages.forEach(page => {
    let priority = 0.5 // Default priority for local pages
    
    // Adjust priority based on page type
    if (page.type === 'city-condition-treatment') {
      priority = 0.6 // Most specific, higher priority
    } else if (page.type === 'city-condition' || page.type === 'city-treatment') {
      priority = 0.5
    }
    
    sitemapEntries.push({
      url: `${baseUrl}/${page.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority,
      alternates: {
        languages: {
          en: `${baseUrl}/${page.slug}`,
          es: `${baseUrl}/es/${page.slug}`,
        },
      },
    })
  })

  // Add main city pages
  dfwCities.forEach(city => {
    sitemapEntries.push({
      url: `${baseUrl}/${city.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/${city.slug}`,
          es: `${baseUrl}/es/${city.slug}`,
        },
      },
    })
  })

  return sitemapEntries
}