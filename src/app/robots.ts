import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://dfwjoint.com'
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/*',
          '/api/*',
          '/private/*',
          '/*?*utm_*', // Disallow URLs with UTM parameters to prevent duplicate content
          '/*?*fbclid*', // Disallow Facebook click IDs
          '/*?*gclid*', // Disallow Google click IDs
          '/*?*_ga*', // Disallow Google Analytics parameters
          '/patient-portal/*', // Disallow patient portal pages
          '/hipaa/*', // Disallow HIPAA documents
          '/forms/submitted/*', // Disallow form submission pages
          '/search?*', // Disallow search result pages
          '/preview/*', // Disallow preview pages
        ],
      },
      {
        userAgent: 'GPTBot',
        disallow: '/', // Disallow AI training on medical content
      },
      {
        userAgent: 'Google-Extended',
        disallow: '/', // Disallow Bard training on medical content
      },
      {
        userAgent: 'CCBot',
        disallow: '/', // Disallow Common Crawl (used by ChatGPT)
      },
      {
        userAgent: 'anthropic-ai',
        disallow: '/', // Disallow Claude training
      },
      {
        userAgent: 'Claude-Web',
        disallow: '/', // Disallow Claude training
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}