import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../globals.css'
import { cn } from '@/lib/utils'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { locales } from '@/lib/i18n'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { AnalyticsProvider } from '@/components/analytics/AnalyticsProvider'
import { PrivacyCompliance } from '@/components/analytics/PrivacyCompliance'
import { AppointmentModalProvider } from '@/contexts/AppointmentModalContext'

const inter = Inter({ subsets: ['latin'] })

interface LocaleLayoutProps {
  children: React.ReactNode
  params: { locale: string }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'hero' })
  
  const title = locale === 'es' 
    ? 'DFW Joint Brand - Atención Ortopédica Especializada en Dallas-Fort Worth'
    : 'DFW Joint Brand - Expert Orthopedic Care in Dallas-Fort Worth'
    
  const description = locale === 'es'
    ? 'Alivio en la misma semana para dolor de rodilla, hombro, cadera, codo, mano/muñeca y pie/tobillo en DFW. Especialistas ortopédicos con entrenamiento de fellowship.'
    : 'Same-week relief for knee, shoulder, hip, elbow, hand/wrist, and foot/ankle pain across DFW. Fellowship-trained orthopedic specialists with conservative-first approach.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'cirujano ortopédico, dolor de rodilla, dolor de hombro, reemplazo de cadera, Dallas, Fort Worth, Plano, Frisco, reemplazo articular, medicina deportiva'
      : 'orthopedic surgeon, knee pain, shoulder pain, hip replacement, Dallas, Fort Worth, Plano, Frisco, joint replacement, sports medicine',
    authors: [{ name: 'DFW Joint Brand' }],
    creator: 'DFW Joint Brand',
    publisher: 'DFW Joint Brand',
    metadataBase: new URL('https://dfwjoint.com'),
    alternates: {
      canonical: locale === 'es' ? '/es' : '/',
      languages: {
        'en-US': '/',
        'es-US': '/es',
      },
    },
    openGraph: {
      title: locale === 'es' ? 'DFW Joint Brand - Atención Ortopédica Especializada' : 'DFW Joint Brand - Expert Orthopedic Care',
      description,
      url: locale === 'es' ? 'https://dfwjoint.com/es' : 'https://dfwjoint.com',
      siteName: 'DFW Joint Brand',
      images: [
        {
          url: '/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: locale === 'es' ? 'es_US' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: locale === 'es' ? 'DFW Joint Brand - Atención Ortopédica Especializada' : 'DFW Joint Brand - Expert Orthopedic Care',
      description,
      images: ['/images/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
    },
  }
}

export default async function LocaleLayout({
  children,
  params
}: LocaleLayoutProps) {
  const { locale } = await params
  
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) notFound()

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages()

  return (
    <html lang={locale} className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0f172a" />
        <link rel="alternate" hrefLang="en" href="https://dfwjoint.com" />
        <link rel="alternate" hrefLang="es" href="https://dfwjoint.com/es" />
        <link rel="alternate" hrefLang="x-default" href="https://dfwjoint.com" />
        
        {/* Analytics Scripts */}
        {process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  
                  // HIPAA-compliant default consent
                  gtag('consent', 'default', {
                    'ad_storage': 'denied',
                    'analytics_storage': 'denied',
                    'functionality_storage': 'granted',
                    'personalization_storage': 'denied',
                    'security_storage': 'granted',
                    'wait_for_update': 500,
                  });
                  
                  gtag('config', '${process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}', {
                    anonymize_ip: true,
                    allow_google_signals: false,
                    allow_ad_personalization_signals: false
                  });
                `,
              }}
            />
          </>
        )}
        
        {process.env.NEXT_PUBLIC_GTM_CONTAINER_ID && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_CONTAINER_ID}');
              `,
            }}
          />
        )}
      </head>
      <body className={cn(
        inter.className,
        'min-h-screen bg-background font-sans antialiased'
      )}>
        <NextIntlClientProvider messages={messages}>
          <AnalyticsProvider locale={locale}>
            <AppointmentModalProvider locale={locale}>
              <div className="relative flex min-h-screen flex-col">
                <Header locale={locale} />
                <main className="flex-1">{children}</main>
                <Footer locale={locale} />
                <PrivacyCompliance />
              </div>
            </AppointmentModalProvider>
          </AnalyticsProvider>
          
          {/* Schema.org JSON-LD */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'MedicalOrganization',
                name: 'DFW Joint Brand',
                description: locale === 'es' 
                  ? 'Atención ortopédica especializada en condiciones de rodilla, hombro, cadera, codo, mano/muñeca y pie/tobillo'
                  : 'Expert orthopedic care specializing in knee, shoulder, hip, elbow, hand/wrist, and foot/ankle conditions',
                url: locale === 'es' ? 'https://dfwjoint.com/es' : 'https://dfwjoint.com',
                logo: 'https://dfwjoint.com/images/logo.png',
                telephone: '(214) 555-0100',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Dallas',
                  addressRegion: 'TX',
                  addressCountry: 'US',
                },
                medicalSpecialty: [
                  locale === 'es' ? 'Cirugía Ortopédica' : 'Orthopedic Surgery',
                  locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine',
                  locale === 'es' ? 'Reemplazo Articular' : 'Joint Replacement',
                  locale === 'es' ? 'Cirugía de Mano' : 'Hand Surgery',
                  locale === 'es' ? 'Cirugía de Pie y Tobillo' : 'Foot and Ankle Surgery'
                ],
                availableService: [
                  {
                    '@type': 'MedicalProcedure',
                    name: locale === 'es' ? 'Cirugía de Reemplazo de Rodilla' : 'Knee Replacement Surgery'
                  },
                  {
                    '@type': 'MedicalProcedure',
                    name: locale === 'es' ? 'Artroscopia de Hombro' : 'Shoulder Arthroscopy'
                  },
                  {
                    '@type': 'MedicalProcedure',
                    name: locale === 'es' ? 'Cirugía de Reemplazo de Cadera' : 'Hip Replacement Surgery'
                  }
                ]
              }),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}