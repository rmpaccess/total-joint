import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, DollarSign, CreditCard, FileText, Shield, Calculator } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'

interface InsurancePricingPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: InsurancePricingPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Seguros y Precios | Cirugía Ortopédica DFW'
    : 'Insurance & Pricing | DFW Orthopedic Surgery'
    
  const description = locale === 'es'
    ? 'Información transparente sobre seguros aceptados y precios para cirugía ortopédica en DFW. Medicare, Medicaid, seguros privados y opciones de pago.'
    : 'Transparent information about accepted insurance and pricing for orthopedic surgery in DFW. Medicare, Medicaid, private insurance and payment options.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'seguro ortopédico Dallas, precios cirugía rodilla, costo reemplazo cadera, Medicare ortopédico, Medicaid cirugía'
      : 'Dallas orthopedic insurance, knee surgery pricing, hip replacement cost, orthopedic Medicare, surgery Medicaid',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function InsurancePricingPage({ params }: InsurancePricingPageProps) {
  const { locale } = await params

  const acceptedInsurance = [
    {
      category: locale === 'es' ? 'Seguros del Gobierno' : 'Government Insurance',
      icon: <Shield className="w-8 h-8" />,
      plans: [
        'Medicare (Parts A, B, C)',
        'Medicaid',
        'TRICARE',
        'VA Benefits',
        'State Employee Plans'
      ],
      coverage: locale === 'es' ? '80-100% servicios cubiertos' : '80-100% covered services',
      notes: locale === 'es' 
        ? 'Pre-autorización puede requerirse para algunos procedimientos'
        : 'Pre-authorization may be required for some procedures'
    },
    {
      category: locale === 'es' ? 'Seguros Privados Mayores' : 'Major Private Insurance',
      icon: <CreditCard className="w-8 h-8" />,
      plans: [
        'Aetna',
        'Blue Cross Blue Shield',
        'Cigna',
        'United Healthcare',
        'Humana'
      ],
      coverage: locale === 'es' ? 'Según plan individual' : 'Based on individual plan',
      notes: locale === 'es'
        ? 'Verificación de beneficios antes de servicios recomendada'
        : 'Benefits verification before services recommended'
    },
    {
      category: locale === 'es' ? 'Planes de Salud Locales' : 'Local Health Plans',
      icon: <FileText className="w-8 h-8" />,
      plans: [
        'Baylor Scott & White Health Plan',
        'Community Health Choice',
        'Texas Health Plans',
        'Scott & White Insurance',
        'Kelsey Care Advantage'
      ],
      coverage: locale === 'es' ? 'Variable según plan' : 'Variable by plan',
      notes: locale === 'es'
        ? 'Cobertura específica disponible por teléfono'
        : 'Specific coverage available by phone'
    },
    {
      category: locale === 'es' ? 'Seguros de Compensación Laboral' : 'Workers\' Compensation',
      icon: <Activity className="w-8 h-8" />,
      plans: [
        'Texas Mutual Insurance',
        'Travelers',
        'The Hartford',
        'Liberty Mutual',
        'All other WC carriers'
      ],
      coverage: locale === 'es' ? '100% servicios autorizados' : '100% authorized services',
      notes: locale === 'es'
        ? 'Autorización previa requerida de ajustador'
        : 'Prior authorization required from adjuster'
    }
  ]

  const cashPricingBundles = [
    {
      procedure: locale === 'es' ? 'Reemplazo Total de Rodilla' : 'Total Knee Replacement',
      facilityFee: '$18,000 - $22,000',
      surgeonFee: '$8,000 - $12,000',
      anesthesiaFee: '$1,500 - $2,000',
      totalRange: '$27,500 - $36,000',
      includes: locale === 'es'
        ? ['Cirugía', 'Hospitalization (1-2 días)', 'Implante estándar', 'Anestesia', 'Cuidados básicos post-op']
        : ['Surgery', 'Hospitalization (1-2 days)', 'Standard implant', 'Anesthesia', 'Basic post-op care'],
      notIncludes: locale === 'es'
        ? ['Complicaciones', 'Implantes especiales', 'Terapia física extendida']
        : ['Complications', 'Special implants', 'Extended physical therapy']
    },
    {
      procedure: locale === 'es' ? 'Reemplazo Total de Cadera' : 'Total Hip Replacement',
      facilityFee: '$16,000 - $20,000',
      surgeonFee: '$7,500 - $11,000',
      anesthesiaFee: '$1,500 - $2,000',
      totalRange: '$25,000 - $33,000',
      includes: locale === 'es'
        ? ['Cirugía', 'Hospitalización (1-2 días)', 'Implante estándar', 'Anestesia', 'Cuidados básicos post-op']
        : ['Surgery', 'Hospitalization (1-2 days)', 'Standard implant', 'Anesthesia', 'Basic post-op care'],
      notIncludes: locale === 'es'
        ? ['Complicaciones', 'Abordaje anterior especializado', 'Terapia física extendida']
        : ['Complications', 'Specialized anterior approach', 'Extended physical therapy']
    },
    {
      procedure: locale === 'es' ? 'Artroscopia de Rodilla' : 'Knee Arthroscopy',
      facilityFee: '$8,000 - $12,000',
      surgeonFee: '$4,000 - $6,000',
      anesthesiaFee: '$800 - $1,200',
      totalRange: '$12,800 - $19,200',
      includes: locale === 'es'
        ? ['Cirugía', 'Centro ambulatorio', 'Anestesia', 'Cuidados post-op día cirugía']
        : ['Surgery', 'Outpatient center', 'Anesthesia', 'Day of surgery post-op care'],
      notIncludes: locale === 'es'
        ? ['Complicaciones', 'Injertos especiales', 'Terapia física']
        : ['Complications', 'Special grafts', 'Physical therapy']
    },
    {
      procedure: locale === 'es' ? 'Cirugía de Hombro (Artroscópica)' : 'Shoulder Surgery (Arthroscopic)',
      facilityFee: '$10,000 - $14,000',
      surgeonFee: '$5,000 - $8,000',
      anesthesiaFee: '$1,000 - $1,500',
      totalRange: '$16,000 - $23,500',
      includes: locale === 'es'
        ? ['Cirugía', 'Centro ambulatorio', 'Anestesia', 'Cuidados post-op día cirugía']
        : ['Surgery', 'Outpatient center', 'Anesthesia', 'Day of surgery post-op care'],
      notIncludes: locale === 'es'
        ? ['Complicaciones', 'Injertos especiales', 'Bloqueos nerviosos adicionales']
        : ['Complications', 'Special grafts', 'Additional nerve blocks']
    }
  ]

  const financingOptions = [
    {
      provider: 'CareCredit',
      description: locale === 'es'
        ? 'Tarjeta de crédito médica con opciones de pago sin interés'
        : 'Medical credit card with interest-free payment options',
      terms: locale === 'es'
        ? ['6, 12, 18 meses sin interés', 'Aprobación inmediata', 'Límites altos disponibles']
        : ['6, 12, 18 months no interest', 'Immediate approval', 'High limits available'],
      qualification: locale === 'es' ? 'Crédito promedio requerido' : 'Average credit required',
      applicationTime: locale === 'es' ? '5 minutos en línea' : '5 minutes online'
    },
    {
      provider: 'Prosper Healthcare',
      description: locale === 'es'
        ? 'Préstamos médicos con tasas competitivas y términos flexibles'
        : 'Medical loans with competitive rates and flexible terms',
      terms: locale === 'es'
        ? ['2-7 años de término', 'Tasas desde 5.99% APR', 'Sin penalidades por pago adelantado']
        : ['2-7 year terms', 'Rates from 5.99% APR', 'No prepayment penalties'],
      qualification: locale === 'es' ? 'Buen crédito preferido' : 'Good credit preferred',
      applicationTime: locale === 'es' ? '10 minutos en línea' : '10 minutes online'
    },
    {
      provider: locale === 'es' ? 'Plan de Pagos Interno' : 'In-House Payment Plan',
      description: locale === 'es'
        ? 'Planes de pago personalizados directamente con nuestra oficina'
        : 'Customized payment plans directly with our office',
      terms: locale === 'es'
        ? ['Hasta 24 meses', 'Sin verificación de crédito', '0% interés con pagos puntuales']
        : ['Up to 24 months', 'No credit check', '0% interest with on-time payments'],
      qualification: locale === 'es' ? 'Todas las situaciones de crédito' : 'All credit situations',
      applicationTime: locale === 'es' ? 'Discutir durante consulta' : 'Discuss during consultation'
    }
  ]

  const typicalOutOfPocketCosts = [
    {
      insuranceType: 'Medicare + Supplement',
      consultation: '$0-50',
      imaging: '$50-200',
      surgery: '$500-2,000',
      physicalTherapy: '$20-50/visita',
      totalEstimate: '$570-2,300'
    },
    {
      insuranceType: locale === 'es' ? 'Seguro Privado (PPO)' : 'Private Insurance (PPO)',
      consultation: '$25-75',
      imaging: '$100-500',
      surgery: '$2,000-8,000',
      physicalTherapy: '$30-60/visita',
      totalEstimate: '$2,155-8,635'
    },
    {
      insuranceType: locale === 'es' ? 'Plan Deducible Alto' : 'High Deductible Plan',
      consultation: '$200-400',
      imaging: '$500-1,500',
      surgery: '$5,000-15,000',
      physicalTherapy: '$80-120/visita',
      totalEstimate: '$5,780-17,020'
    }
  ]

  const costTransparencyPolicy = [
    {
      commitment: locale === 'es' ? 'Estimados Escritos' : 'Written Estimates',
      description: locale === 'es'
        ? 'Proporcionamos estimados detallados por escrito para todos los procedimientos antes del tratamiento'
        : 'We provide detailed written estimates for all procedures before treatment',
      guarantee: locale === 'es' ? 'Sin cargos sorpresa' : 'No surprise charges'
    },
    {
      commitment: locale === 'es' ? 'Verificación de Beneficios' : 'Benefits Verification',
      description: locale === 'es'
        ? 'Verificamos su cobertura de seguro y le explicamos sus beneficios antes de cualquier procedimiento'
        : 'We verify your insurance coverage and explain your benefits before any procedure',
      guarantee: locale === 'es' ? 'Comprenda sus costos' : 'Understand your costs'
    },
    {
      commitment: locale === 'es' ? 'Opciones de Pago Flexibles' : 'Flexible Payment Options',
      description: locale === 'es'
        ? 'Ofrecemos múltiples opciones de pago y financiamiento para hacer el cuidado accesible'
        : 'We offer multiple payment and financing options to make care accessible',
      guarantee: locale === 'es' ? 'Cuidado asequible' : 'Affordable care'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 to-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Seguros y Precios Transparentes'
                : 'Transparent Insurance & Pricing'
              }
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Información clara sobre seguros aceptados, precios justos y opciones de financiamiento. Nuestro compromiso es hacer el cuidado ortopédico accesible para todos.'
                : 'Clear information about accepted insurance, fair pricing and financing options. Our commitment is to make orthopedic care accessible to everyone.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calculator className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Verificar Beneficios' : 'Verify Benefits'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>
            
            {/* Key Commitments */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <Shield className="w-8 h-8 text-green-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Sin Sorpresas' : 'No Surprises'}</p>
                <p className="text-sm text-green-200">{locale === 'es' ? 'Estimados por adelantado' : 'Upfront estimates'}</p>
              </div>
              <div className="text-center">
                <CreditCard className="w-8 h-8 text-green-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Opciones Flexibles' : 'Flexible Options'}</p>
                <p className="text-sm text-green-200">{locale === 'es' ? 'Planes de pago' : 'Payment plans'}</p>
              </div>
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-300 mx-auto mb-2" />
                <p className="font-semibold">{locale === 'es' ? 'Todos los Seguros' : 'All Insurance'}</p>
                <p className="text-sm text-green-200">{locale === 'es' ? 'Mayoría aceptados' : 'Most accepted'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accepted Insurance */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Seguros Aceptados' : 'Accepted Insurance'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Aceptamos la mayoría de los planes de seguro para hacer nuestros servicios accesibles.'
                : 'We accept most insurance plans to make our services accessible.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {acceptedInsurance.map((insurance, index) => (
              <Card key={index} variant="medical" className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 p-3 bg-green-100 rounded-lg text-green-600 mr-4">
                      {insurance.icon}
                    </div>
                    <div>
                      <CardTitle level={2}>{insurance.category}</CardTitle>
                      <p className="text-green-600 font-medium">{insurance.coverage}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Planes Incluidos:' : 'Plans Included:'}
                    </h4>
                    <ul className="space-y-2">
                      {insurance.plans.map((plan, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                          {plan}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <p className="text-sm text-gray-600">
                      <strong>{locale === 'es' ? 'Nota:' : 'Note:'}</strong> {insurance.notes}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cash Pricing Bundles */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Precios en Efectivo Transparentes' : 'Transparent Cash Pricing'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Paquetes todo incluido con precios claros para pacientes que pagan en efectivo.'
                : 'All-inclusive packages with clear pricing for cash-paying patients.'
              }
            </p>
          </div>
          
          <div className="space-y-8">
            {cashPricingBundles.map((bundle, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-6">{bundle.procedure}</h3>
                      
                      <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">{locale === 'es' ? 'Honorario de Instalación:' : 'Facility Fee:'}</span>
                          <span className="font-semibold text-gray-900">{bundle.facilityFee}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">{locale === 'es' ? 'Honorario de Cirujano:' : 'Surgeon Fee:'}</span>
                          <span className="font-semibold text-gray-900">{bundle.surgeonFee}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">{locale === 'es' ? 'Honorario de Anestesia:' : 'Anesthesia Fee:'}</span>
                          <span className="font-semibold text-gray-900">{bundle.anesthesiaFee}</span>
                        </div>
                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-900">{locale === 'es' ? 'Total Estimado:' : 'Estimated Total:'}</span>
                            <span className="text-2xl font-bold text-green-600">{bundle.totalRange}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">
                            {locale === 'es' ? 'Incluye:' : 'Includes:'}
                          </h4>
                          <ul className="space-y-2">
                            {bundle.includes.map((item, idx) => (
                              <li key={idx} className="text-gray-600 text-sm flex items-center">
                                <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">
                            {locale === 'es' ? 'No Incluye:' : 'Does Not Include:'}
                          </h4>
                          <ul className="space-y-2">
                            {bundle.notIncludes.map((item, idx) => (
                              <li key={idx} className="text-gray-600 text-sm flex items-center">
                                <AlertCircle className="w-4 h-4 text-orange-500 mr-2 flex-shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Card className="max-w-2xl mx-auto bg-green-50 border-green-200">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'es' ? 'Descuentos por Pago en Efectivo' : 'Cash Payment Discounts'}
                </h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    {locale === 'es'
                      ? '• 10% de descuento para pago completo por adelantado'
                      : '• 10% discount for full payment in advance'}
                  </p>
                  <p>
                    {locale === 'es'
                      ? '• 5% de descuento para pago dentro de 30 días'
                      : '• 5% discount for payment within 30 days'}
                  </p>
                  <p>
                    {locale === 'es'
                      ? '• Precios incluyen todo excepto complicaciones imprevistas'
                      : '• Prices include everything except unforeseen complications'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Opciones de Financiamiento' : 'Financing Options'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Múltiples opciones de financiamiento para hacer su cuidado ortopédico más accesible.'
                : 'Multiple financing options to make your orthopedic care more accessible.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {financingOptions.map((option, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CreditCard className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <CardTitle level={2}>{option.provider}</CardTitle>
                  <p className="text-green-600 font-medium text-sm">{option.applicationTime}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-gray-600">{option.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      {locale === 'es' ? 'Términos Disponibles:' : 'Available Terms:'}
                    </h4>
                    <ul className="space-y-2">
                      {option.terms.map((term, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex items-center justify-center">
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                          {term}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <p className="text-sm">
                      <strong>{locale === 'es' ? 'Calificación:' : 'Qualification:'}</strong>
                      <br />
                      <span className="text-gray-600">{option.qualification}</span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Out of Pocket Costs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Costos Típicos de Bolsillo' : 'Typical Out-of-Pocket Costs'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Estimados típicos de lo que podría pagar de su bolsillo por tipo de seguro.'
                : 'Typical estimates of what you might pay out-of-pocket by insurance type.'
              }
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Tipo de Seguro' : 'Insurance Type'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Consulta' : 'Consultation'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Imaging</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Cirugía' : 'Surgery'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Fisioterapia' : 'Physical Therapy'}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                    {locale === 'es' ? 'Total Estimado' : 'Estimated Total'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {typicalOutOfPocketCosts.map((cost, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{cost.insuranceType}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{cost.consultation}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{cost.imaging}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{cost.surgery}</td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">{cost.physicalTherapy}</td>
                    <td className="px-6 py-4 text-center text-sm font-semibold text-green-600">{cost.totalEstimate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-8 text-center">
            <Card className="max-w-4xl mx-auto">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {locale === 'es' ? 'Factores que Afectan los Costos' : 'Factors Affecting Costs'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>{locale === 'es' ? 'Deducible:' : 'Deductible:'}</strong>
                    <br />
                    {locale === 'es' ? 'Cantidad que debe pagar antes de cobertura' : 'Amount you pay before coverage'}
                  </div>
                  <div>
                    <strong>{locale === 'es' ? 'Coaseguro:' : 'Coinsurance:'}</strong>
                    <br />
                    {locale === 'es' ? 'Porcentaje que paga de servicios cubiertos' : 'Percentage you pay of covered services'}
                  </div>
                  <div>
                    <strong>{locale === 'es' ? 'Copago:' : 'Copay:'}</strong>
                    <br />
                    {locale === 'es' ? 'Cantidad fija por visita o servicio' : 'Fixed amount per visit or service'}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Cost Transparency Policy */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Nuestro Compromiso de Transparencia' : 'Our Transparency Commitment'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nos comprometemos a la transparencia completa en precios y costos de atención.'
                : 'We are committed to complete transparency in pricing and care costs.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {costTransparencyPolicy.map((policy, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow">
                <CardHeader>
                  <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <CardTitle level={3}>{policy.commitment}</CardTitle>
                  <p className="text-green-600 font-medium">{policy.guarantee}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{policy.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact for Benefits Verification */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Verificación de Beneficios Gratuita' : 'Free Benefits Verification'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Llame hoy para verificar sus beneficios y obtener un estimado personalizado'
                : 'Call today to verify your benefits and get a personalized estimate'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6">
                <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Verificación por Teléfono' : 'Phone Verification'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' ? 'Llame para verificación inmediata' : 'Call for immediate verification'}
                </p>
                <HealthcareButton icon={<Phone className="w-4 h-4" />}>
                  (214) 555-0100
                </HealthcareButton>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Calculator className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Estimado Personalizado' : 'Personalized Estimate'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {locale === 'es' ? 'Programe consulta para estimado detallado' : 'Schedule consultation for detailed estimate'}
                </p>
                <HealthcareButton icon={<Calendar className="w-4 h-4" />}>
                  {locale === 'es' ? 'Programar Consulta' : 'Schedule Consultation'}
                </HealthcareButton>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}