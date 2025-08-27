import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Navigation, Star, Award, Stethoscope } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'
import { notFound } from 'next/navigation'
import { 
  dfwCities, 
  orthopedicConditions, 
  treatmentOptions,
  getCityData,
  getConditionData,
  getTreatmentData,
  generatePageTitle,
  generatePageDescription,
  type City,
  type Condition,
  type Treatment
} from '@/lib/seo/local-seo-data'

interface LocalSeoPageProps {
  params: Promise<{ 
    locale: string
    city: string
    segments?: string[]
  }>
}

export async function generateStaticParams() {
  const params: Array<{ locale: string; city: string; segments?: string[] }> = []
  const locales = ['en', 'es']
  
  // Generate all valid combinations
  locales.forEach(locale => {
    dfwCities.forEach(city => {
      // City only pages
      params.push({ locale, city: city.slug })
      
      // City + condition pages
      orthopedicConditions.forEach(condition => {
        params.push({ 
          locale, 
          city: city.slug, 
          segments: [condition.slug] 
        })
        
        // City + condition + treatment pages
        condition.treatments.forEach(treatmentSlug => {
          const treatment = treatmentOptions.find(t => t.slug === treatmentSlug)
          if (treatment) {
            params.push({ 
              locale, 
              city: city.slug, 
              segments: [condition.slug, treatment.slug] 
            })
          }
        })
      })
      
      // City + treatment pages
      treatmentOptions.forEach(treatment => {
        params.push({ 
          locale, 
          city: city.slug, 
          segments: [treatment.slug] 
        })
      })
    })
  })
  
  return params
}

export async function generateMetadata({ params }: LocalSeoPageProps): Promise<Metadata> {
  const { locale, city: citySlug, segments } = await params
  
  const cityData = getCityData(citySlug)
  if (!cityData) {
    return { title: 'Page Not Found' }
  }
  
  let conditionData: Condition | undefined
  let treatmentData: Treatment | undefined
  
  if (segments && segments.length >= 1) {
    // Check if first segment is a condition or treatment
    conditionData = getConditionData(segments[0])
    if (!conditionData) {
      treatmentData = getTreatmentData(segments[0])
    }
    
    // If we have a second segment, it could be a treatment
    if (segments.length >= 2 && conditionData) {
      treatmentData = getTreatmentData(segments[1])
    }
  }
  
  const title = generatePageTitle(cityData, conditionData, treatmentData, locale)
  const description = generatePageDescription(cityData, conditionData, treatmentData, locale)
  
  // Generate structured keywords
  const keywords = [
    ...cityData.keywords,
    ...(conditionData?.keywords[locale as 'en' | 'es'] || []),
    ...(treatmentData?.keywords[locale as 'en' | 'es'] || []),
    `orthopedic ${cityData.name}`,
    `joint specialist ${cityData.name}`,
    `bone doctor ${cityData.name}`,
    cityData.county,
    ...cityData.zipCodes.map(zip => `orthopedic ${zip}`),
    ...cityData.neighborhoods.map(neighborhood => `orthopedic ${neighborhood}`)
  ].filter(Boolean)

  return {
    title,
    description,
    keywords: keywords.join(', '),
    openGraph: {
      title,
      description,
      type: 'website',
    },
    alternates: {
      canonical: `/${locale}/${citySlug}${segments ? '/' + segments.join('/') : ''}`,
    },
  }
}

export default async function LocalSeoPage({ params }: LocalSeoPageProps) {
  const { locale, city: citySlug, segments } = await params
  
  const cityData = getCityData(citySlug)
  if (!cityData) {
    notFound()
  }
  
  let conditionData: Condition | undefined
  let treatmentData: Treatment | undefined
  
  if (segments && segments.length >= 1) {
    // Check if first segment is a condition or treatment
    conditionData = getConditionData(segments[0])
    if (!conditionData) {
      treatmentData = getTreatmentData(segments[0])
    }
    
    // If we have a second segment, it could be a treatment
    if (segments.length >= 2 && conditionData) {
      treatmentData = getTreatmentData(segments[1])
    }
  }
  
  // Validate that the combination makes sense
  if (conditionData && treatmentData) {
    if (!conditionData.treatments.includes(treatmentData.slug)) {
      notFound()
    }
  }
  
  const pageTitle = generatePageTitle(cityData, conditionData, treatmentData, locale)
  const pageDescription = generatePageDescription(cityData, conditionData, treatmentData, locale)
  
  // Get related conditions and treatments
  const relatedConditions = conditionData 
    ? orthopedicConditions.filter(c => c.bodyPart === conditionData!.bodyPart && c.slug !== conditionData!.slug)
    : orthopedicConditions.slice(0, 4)
    
  const relatedTreatments = treatmentData
    ? treatmentOptions.filter(t => 
        t.bodyParts.includes(conditionData?.bodyPart || treatmentData!.bodyParts[0]) && 
        t.slug !== treatmentData!.slug
      )
    : treatmentOptions.slice(0, 4)
  
  // Get nearby cities for local SEO
  const nearbyCities = dfwCities.filter(city => 
    city.slug !== cityData.slug && city.county === cityData.county
  ).slice(0, 6)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {pageTitle}
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              {pageDescription}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Programar Cita' : 'Schedule Appointment'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>
            
            {/* Local Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Ubicado en' : 'Located in'}</p>
                <p className="text-sm text-blue-200">{cityData.name}, {cityData.county}</p>
              </div>
              <div className="text-center">
                <Clock className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Citas Mismo Día' : 'Same-Day Appointments'}</p>
                <p className="text-sm text-blue-200">{locale === 'es' ? 'Disponible' : 'Available'}</p>
              </div>
              <div className="text-center">
                <Award className="w-8 h-8 text-blue-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Especialistas Certificados' : 'Board-Certified Specialists'}</p>
                <p className="text-sm text-blue-200">{locale === 'es' ? 'Expertos locales' : 'Local experts'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Medical Content Section */}
      {(conditionData || treatmentData) && (
        <>
          {/* Overview Section */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
                  {conditionData && treatmentData ? (
                    locale === 'es' 
                      ? `${treatmentData.name[locale]} para ${conditionData.name[locale]} en ${cityData.name}`
                      : `${treatmentData.name[locale]} for ${conditionData.name[locale]} in ${cityData.name}`
                  ) : conditionData ? (
                    locale === 'es'
                      ? `Tratamiento Especializado para ${conditionData.name[locale]} en ${cityData.name}`
                      : `Expert ${conditionData.name[locale]} Treatment in ${cityData.name}`
                  ) : treatmentData ? (
                    locale === 'es'
                      ? `${treatmentData.name[locale]} Especializado en ${cityData.name}`
                      : `Expert ${treatmentData.name[locale]} in ${cityData.name}`
                  ) : ''}
                </h2>
                
                {/* Comprehensive Overview */}
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  {conditionData && treatmentData && treatmentData.slug === 'knee-replacement' && conditionData.slug === 'knee-pain' && (
                    <div className="space-y-6">
                      <p>
                        {locale === 'es' 
                          ? `El reemplazo de rodilla es un procedimiento quirúrgico altamente efectivo para tratar el dolor de rodilla severo y la pérdida de función en pacientes de ${cityData.name}. Nuestros cirujanos ortopédicos certificados utilizan técnicas avanzadas y tecnología de vanguardia para restaurar la movilidad y mejorar significativamente la calidad de vida.`
                          : `Knee replacement is a highly effective surgical procedure for treating severe knee pain and loss of function in ${cityData.name} patients. Our board-certified orthopedic surgeons use advanced techniques and cutting-edge technology to restore mobility and significantly improve quality of life.`
                        }
                      </p>
                      <p>
                        {locale === 'es'
                          ? `Durante el procedimiento, las superficies articulares dañadas del fémur (hueso del muslo) y la tibia (hueso de la espinilla) son cuidadosamente removidas y reemplazadas con componentes protésicos de alta calidad. Estos implantes están diseñados para durar décadas y proporcionar movimiento natural sin dolor.`
                          : `During the procedure, damaged joint surfaces of the femur (thighbone) and tibia (shinbone) are carefully removed and replaced with high-quality prosthetic components. These implants are designed to last for decades and provide natural, pain-free movement.`
                        }
                      </p>
                    </div>
                  )}
                  
                  {conditionData && !treatmentData && conditionData.slug === 'knee-pain' && (
                    <div className="space-y-6">
                      <p>
                        {locale === 'es'
                          ? `El dolor de rodilla es una de las quejas ortopédicas más comunes que afecta a residentes de ${cityData.name} de todas las edades. Desde lesiones deportivas hasta artritis degenerativa, el dolor de rodilla puede limitar significativamente las actividades diarias y la movilidad general.`
                          : `Knee pain is one of the most common orthopedic complaints affecting ${cityData.name} residents of all ages. From sports injuries to degenerative arthritis, knee pain can significantly limit daily activities and overall mobility.`
                        }
                      </p>
                      <p>
                        {locale === 'es'
                          ? `La articulación de la rodilla es una estructura compleja que incluye huesos (fémur, tibia y rótula), cartílago, ligamentos, tendones y líquido sinovial. Cuando cualquiera de estos componentes se daña o se inflama, puede resultar en dolor, rigidez e hinchazón.`
                          : `The knee joint is a complex structure including bones (femur, tibia, and patella), cartilage, ligaments, tendons, and synovial fluid. When any of these components become damaged or inflamed, it can result in pain, stiffness, and swelling.`
                        }
                      </p>
                    </div>
                  )}
                  
                  {treatmentData && !conditionData && treatmentData.slug === 'knee-replacement' && (
                    <div className="space-y-6">
                      <p>
                        {locale === 'es'
                          ? `El reemplazo de rodilla, también conocido como artroplastia de rodilla, es uno de los procedimientos ortopédicos más exitosos en medicina moderna. En ${cityData.name}, nuestros especialistas realizan tanto reemplazos totales como parciales de rodilla, dependiendo de la extensión del daño articular.`
                          : `Knee replacement, also known as knee arthroplasty, is one of the most successful orthopedic procedures in modern medicine. In ${cityData.name}, our specialists perform both total and partial knee replacements, depending on the extent of joint damage.`
                        }
                      </p>
                      <p>
                        {locale === 'es'
                          ? `Los implantes modernos de rodilla están fabricados con materiales biocompatibles de alta calidad, incluyendo aleaciones de titanio y polietileno altamente reticulado. Estos materiales proporcionan durabilidad excepcional y biocompatibilidad, con tasas de éxito superiores al 95% a los 10 años.`
                          : `Modern knee implants are manufactured from high-quality biocompatible materials, including titanium alloys and highly cross-linked polyethylene. These materials provide exceptional durability and biocompatibility, with success rates exceeding 95% at 10 years.`
                        }
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Detailed Medical Information */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Condition Deep Dive */}
                {conditionData && (
                  <Card variant="medical">
                    <CardHeader>
                      <CardTitle level={2}>
                        {locale === 'es' ? 'Comprenda Su Condición' : 'Understanding Your Condition'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Symptoms */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                          <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                          {locale === 'es' ? 'Síntomas y Signos' : 'Symptoms & Signs'}
                        </h4>
                        <ul className="space-y-3">
                          {conditionData.commonSymptoms[locale as 'en' | 'es'].map((symptom, idx) => (
                            <li key={idx} className="text-gray-600 flex items-start">
                              <CheckCircle className="w-4 h-4 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                              <span>{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* When to See a Doctor */}
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                        <h5 className="font-semibold text-red-900 mb-2">
                          {locale === 'es' ? 'Cuándo Buscar Atención Médica' : 'When to Seek Medical Care'}
                        </h5>
                        <ul className="text-sm text-red-800 space-y-1">
                          {(locale === 'es' ? [
                            'Dolor que persiste por más de una semana',
                            'Hinchazón significativa o deformidad visible',
                            'Incapacidad para soportar peso en la articulación',
                            'Rigidez matutina que dura más de 30 minutos',
                            'Síntomas que interfieren con el sueño'
                          ] : [
                            'Pain that persists for more than one week',
                            'Significant swelling or visible deformity',
                            'Inability to bear weight on the joint',
                            'Morning stiffness lasting more than 30 minutes',
                            'Symptoms that interfere with sleep'
                          ]).map((warning, idx) => (
                            <li key={idx} className="flex items-start">
                              <span className="w-1 h-1 bg-red-600 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                              {warning}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {/* Risk Factors */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          {locale === 'es' ? 'Factores de Riesgo' : 'Risk Factors'}
                        </h4>
                        <div className="grid grid-cols-1 gap-2 text-sm text-gray-600">
                          {(conditionData.slug === 'knee-pain' ? 
                            (locale === 'es' ? [
                              'Edad avanzada (>50 años)',
                              'Sobrepeso u obesidad',
                              'Historial de lesiones deportivas',
                              'Actividades de alto impacto repetitivas',
                              'Genética familiar de artritis'
                            ] : [
                              'Advanced age (>50 years)',
                              'Overweight or obesity',
                              'History of sports injuries',
                              'Repetitive high-impact activities',
                              'Family history of arthritis'
                            ]) : locale === 'es' ? [
                              'Factores específicos de la condición',
                              'Edad y género',
                              'Nivel de actividad física',
                              'Historial médico previo'
                            ] : [
                              'Condition-specific factors',
                              'Age and gender',
                              'Physical activity level',
                              'Previous medical history'
                            ]
                          ).map((factor, idx) => (
                            <div key={idx} className="flex items-center">
                              <Activity className="w-3 h-3 text-orange-500 mr-2 flex-shrink-0" />
                              {factor}
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
                
                {/* Treatment Deep Dive */}
                {treatmentData && (
                  <Card variant="medical">
                    <CardHeader>
                      <CardTitle level={2}>
                        {locale === 'es' ? 'Su Opción de Tratamiento' : 'Your Treatment Option'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Recovery Timeline */}
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                          <Clock className="w-5 h-5 mr-2" />
                          {locale === 'es' ? 'Cronograma de Recuperación' : 'Recovery Timeline'}
                        </h4>
                        <div className="text-sm text-green-800 space-y-2">
                          <div className="flex justify-between">
                            <span className="font-medium">
                              {locale === 'es' ? 'Recuperación Típica:' : 'Typical Recovery:'}
                            </span>
                            <span>
                              {treatmentData.recoveryTime.min}-{treatmentData.recoveryTime.max} {
                                treatmentData.recoveryTime.unit === 'weeks' ? 
                                (locale === 'es' ? 'semanas' : 'weeks') :
                                (locale === 'es' ? 'días' : 'days')
                              }
                            </span>
                          </div>
                          {treatmentData.slug === 'knee-replacement' && (
                            <>
                              <div className="border-t border-green-300 pt-2 space-y-1">
                                <div className="flex justify-between">
                                  <span>{locale === 'es' ? 'Hospital:' : 'Hospital stay:'}</span>
                                  <span>{locale === 'es' ? '1-3 días' : '1-3 days'}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>{locale === 'es' ? 'Caminar:' : 'Walking:'}</span>
                                  <span>{locale === 'es' ? 'Mismo día' : 'Same day'}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>{locale === 'es' ? 'Conducir:' : 'Driving:'}</span>
                                  <span>{locale === 'es' ? '2-6 semanas' : '2-6 weeks'}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>{locale === 'es' ? 'Actividad total:' : 'Full activity:'}</span>
                                  <span>{locale === 'es' ? '3-6 meses' : '3-6 months'}</span>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Procedure Details */}
                      {treatmentData.slug === 'knee-replacement' && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">
                            {locale === 'es' ? 'Detalles del Procedimiento' : 'Procedure Details'}
                          </h4>
                          <div className="space-y-3 text-sm text-gray-600">
                            <div className="flex items-start">
                              <User className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                              <span>
                                {locale === 'es' 
                                  ? 'Anestesia general o espinal según las necesidades del paciente'
                                  : 'General or spinal anesthesia based on patient needs'
                                }
                              </span>
                            </div>
                            <div className="flex items-start">
                              <Clock className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                              <span>
                                {locale === 'es' 
                                  ? 'Duración típica del procedimiento: 1-2 horas'
                                  : 'Typical procedure duration: 1-2 hours'
                                }
                              </span>
                            </div>
                            <div className="flex items-start">
                              <Activity className="w-4 h-4 text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                              <span>
                                {locale === 'es' 
                                  ? 'Técnicas mínimamente invasivas cuando sea apropiado'
                                  : 'Minimally invasive techniques when appropriate'
                                }
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {/* Success Rates */}
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                          <Award className="w-5 h-5 mr-2" />
                          {locale === 'es' ? 'Tasas de Éxito' : 'Success Rates'}
                        </h4>
                        <div className="text-sm text-blue-800">
                          {treatmentData.slug === 'knee-replacement' && (
                            <div className="space-y-1">
                              <div>{locale === 'es' ? '• >95% satisfacción del paciente a los 10 años' : '• >95% patient satisfaction at 10 years'}</div>
                              <div>{locale === 'es' ? '• >90% de implantes funcionando a los 15 años' : '• >90% implants functioning at 15 years'}</div>
                              <div>{locale === 'es' ? '• Mejora significativa del dolor en >98% de casos' : '• Significant pain improvement in >98% of cases'}</div>
                            </div>
                          )}
                          {treatmentData.category === 'minimally-invasive' && (
                            <div className="space-y-1">
                              <div>{locale === 'es' ? '• Recuperación más rápida que cirugía abierta' : '• Faster recovery than open surgery'}</div>
                              <div>{locale === 'es' ? '• Menor riesgo de infección' : '• Lower infection risk'}</div>
                              <div>{locale === 'es' ? '• Cicatrices mínimas' : '• Minimal scarring'}</div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Conditions Treated */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">
                          {locale === 'es' ? 'Condiciones Tratadas' : 'Conditions Treated'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {treatmentData.conditions.map((conditionSlug, idx) => {
                            const condition = getConditionData(conditionSlug)
                            return condition ? (
                              <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                                {condition.name[locale as 'en' | 'es']}
                              </span>
                            ) : null
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Location Specific Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Atención en ' : 'Care in '}{cityData.name}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es' 
                ? `Brindamos atención ortopédica especializada a los residentes de ${cityData.name} y las comunidades circundantes.`
                : `We provide expert orthopedic care to residents of ${cityData.name} and surrounding communities.`
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle level={3}>
                  {locale === 'es' ? 'Ubicación Conveniente' : 'Convenient Location'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' 
                    ? `Ubicado estratégicamente para servir a ${cityData.name} y áreas cercanas.`
                    : `Strategically located to serve ${cityData.name} and nearby areas.`
                  }
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium">{locale === 'es' ? 'Servimos:' : 'We serve:'}</p>
                  {cityData.neighborhoods.slice(0, 3).map((neighborhood, idx) => (
                    <p key={idx} className="text-sm text-gray-500">{neighborhood}</p>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle level={3}>
                  {locale === 'es' ? 'Acceso Rápido' : 'Quick Access'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' 
                    ? 'Citas el mismo día disponibles para casos urgentes.'
                    : 'Same-day appointments available for urgent cases.'
                  }
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    {locale === 'es' ? 'Horarios:' : 'Hours:'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {locale === 'es' ? 'Lun-Vie: 7AM-7PM' : 'Mon-Fri: 7AM-7PM'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {locale === 'es' ? 'Sábado: 8AM-4PM' : 'Saturday: 8AM-4PM'}
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardHeader>
                <Stethoscope className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle level={3}>
                  {locale === 'es' ? 'Especialistas Locales' : 'Local Specialists'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' 
                    ? 'Cirujanos certificados que conocen la comunidad local.'
                    : 'Board-certified surgeons who know the local community.'
                  }
                </p>
                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    {locale === 'es' ? 'Especialidades:' : 'Specialties:'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {locale === 'es' ? 'Reemplazo Articular' : 'Joint Replacement'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Conditions or Treatments */}
      {(relatedConditions.length > 0 || relatedTreatments.length > 0) && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {locale === 'es' ? 'Servicios Relacionados' : 'Related Services'}
              </h2>
              <p className="text-lg text-gray-600">
                {locale === 'es' 
                  ? `Otros servicios ortopédicos disponibles en ${cityData.name}`
                  : `Other orthopedic services available in ${cityData.name}`
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedConditions.slice(0, 2).map(condition => (
                <Card key={condition.slug} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle level={4} className="text-lg">
                      {condition.name[locale as 'en' | 'es']}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4">
                      {condition.commonSymptoms[locale as 'en' | 'es'].slice(0, 2).join(', ')}
                    </p>
                    <HealthcareButton size="sm" className="w-full">
                      {locale === 'es' ? 'Ver Más' : 'Learn More'}
                    </HealthcareButton>
                  </CardContent>
                </Card>
              ))}
              
              {relatedTreatments.slice(0, 2).map(treatment => (
                <Card key={treatment.slug} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle level={4} className="text-lg">
                      {treatment.name[locale as 'en' | 'es']}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4">
                      {locale === 'es' 
                        ? `Recuperación: ${treatment.recoveryTime.min}-${treatment.recoveryTime.max} ${treatment.recoveryTime.unit === 'weeks' ? 'semanas' : 'días'}`
                        : `Recovery: ${treatment.recoveryTime.min}-${treatment.recoveryTime.max} ${treatment.recoveryTime.unit}`
                      }
                    </p>
                    <HealthcareButton size="sm" className="w-full">
                      {locale === 'es' ? 'Ver Detalles' : 'View Details'}
                    </HealthcareButton>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nearby Cities */}
      {nearbyCities.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {locale === 'es' ? 'También Servimos' : 'We Also Serve'}
              </h2>
              <p className="text-lg text-gray-600">
                {locale === 'es' 
                  ? 'Ciudades cercanas en el área metropolitana de DFW'
                  : 'Nearby cities in the DFW metropolitan area'
                }
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {nearbyCities.map(city => (
                <Card key={city.slug} className="text-center hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-gray-900">{city.name}</h4>
                    <p className="text-sm text-gray-500">{city.county}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Appointment Booking */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Cita Hoy' : 'Schedule Your Appointment Today'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es' 
                ? `Obtenga la atención ortopédica experta que necesita en ${cityData.name}`
                : `Get the expert orthopedic care you need in ${cityData.name}`
              }
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}