/**
 * Local SEO Data Structure
 * Defines the matrix of cities, conditions, and treatments for programmatic page generation
 */

export interface City {
  slug: string
  name: string
  county: string
  population: number
  coordinates: {
    lat: number
    lng: number
  }
  zipCodes: string[]
  neighborhoods: string[]
  keywords: string[]
}

export interface Condition {
  slug: string
  name: {
    en: string
    es: string
  }
  category: 'joint' | 'sports' | 'injury' | 'chronic'
  bodyPart: 'knee' | 'hip' | 'shoulder' | 'elbow' | 'hand-wrist' | 'foot-ankle' | 'spine'
  treatments: string[]
  keywords: {
    en: string[]
    es: string[]
  }
  commonSymptoms: {
    en: string[]
    es: string[]
  }
}

export interface Treatment {
  slug: string
  name: {
    en: string
    es: string
  }
  category: 'surgical' | 'non-surgical' | 'minimally-invasive' | 'injection'
  conditions: string[]
  bodyParts: string[]
  keywords: {
    en: string[]
    es: string[]
  }
  averageCost: number
  recoveryTime: {
    min: number
    max: number
    unit: 'days' | 'weeks' | 'months'
  }
}

// DFW Cities for Local SEO
export const dfwCities: City[] = [
  {
    slug: 'dallas',
    name: 'Dallas',
    county: 'Dallas County',
    population: 1345000,
    coordinates: { lat: 32.7767, lng: -96.7970 },
    zipCodes: ['75201', '75202', '75203', '75204', '75205', '75206', '75207', '75208', '75209', '75210'],
    neighborhoods: ['Downtown', 'Deep Ellum', 'Bishop Arts', 'Uptown', 'Knox-Henderson', 'Lakewood'],
    keywords: ['Dallas orthopedic', 'Dallas joint specialist', 'Dallas sports medicine']
  },
  {
    slug: 'plano',
    name: 'Plano',
    county: 'Collin County',
    population: 295000,
    coordinates: { lat: 32.1540, lng: -96.8230 },
    zipCodes: ['75023', '75024', '75025', '75026', '75074', '75075'],
    neighborhoods: ['West Plano', 'East Plano', 'Legacy West', 'Willow Bend'],
    keywords: ['Plano orthopedic', 'Plano joint replacement', 'Plano sports medicine']
  },
  {
    slug: 'frisco',
    name: 'Frisco',
    county: 'Collin County',
    population: 210000,
    coordinates: { lat: 33.1507, lng: -96.8236 },
    zipCodes: ['75033', '75034', '75035', '75036'],
    neighborhoods: ['Frisco Square', 'The Star', 'Preston Center', 'Stonebriar'],
    keywords: ['Frisco orthopedic', 'Frisco joint doctor', 'Frisco sports medicine']
  },
  {
    slug: 'mckinney',
    name: 'McKinney',
    county: 'Collin County',
    population: 210000,
    coordinates: { lat: 33.1972, lng: -96.6397 },
    zipCodes: ['75069', '75070', '75071'],
    neighborhoods: ['Historic Downtown', 'Craig Ranch', 'Stonebridge Ranch'],
    keywords: ['McKinney orthopedic', 'McKinney joint specialist', 'McKinney bone doctor']
  },
  {
    slug: 'allen',
    name: 'Allen',
    county: 'Collin County',
    population: 110000,
    coordinates: { lat: 33.1031, lng: -96.6706 },
    zipCodes: ['75013', '75002'],
    neighborhoods: ['Watters Creek', 'Twin Creeks', 'Bethany'],
    keywords: ['Allen orthopedic', 'Allen joint replacement', 'Allen sports medicine']
  },
  {
    slug: 'richardson',
    name: 'Richardson',
    county: 'Dallas County',
    population: 120000,
    coordinates: { lat: 32.9483, lng: -96.7299 },
    zipCodes: ['75080', '75081', '75082', '75083'],
    neighborhoods: ['Canyon Creek', 'Northrich', 'Richland College Area'],
    keywords: ['Richardson orthopedic', 'Richardson joint doctor', 'Richardson sports medicine']
  },
  {
    slug: 'garland',
    name: 'Garland',
    county: 'Dallas County',
    population: 240000,
    coordinates: { lat: 32.9126, lng: -96.6389 },
    zipCodes: ['75040', '75041', '75042', '75043', '75044'],
    neighborhoods: ['Downtown Garland', 'Firewheel', 'Duck Creek'],
    keywords: ['Garland orthopedic', 'Garland joint specialist', 'Garland bone doctor']
  },
  {
    slug: 'irving',
    name: 'Irving',
    county: 'Dallas County',
    population: 240000,
    coordinates: { lat: 32.8140, lng: -96.9489 },
    zipCodes: ['75038', '75039', '75060', '75061', '75062', '75063'],
    neighborhoods: ['Las Colinas', 'Valley Ranch', 'Downtown Irving'],
    keywords: ['Irving orthopedic', 'Las Colinas joint doctor', 'Irving sports medicine']
  },
  {
    slug: 'addison',
    name: 'Addison',
    county: 'Dallas County',
    population: 16000,
    coordinates: { lat: 32.9618, lng: -96.8293 },
    zipCodes: ['75001'],
    neighborhoods: ['Addison Circle', 'Village on the Parkway'],
    keywords: ['Addison orthopedic', 'Addison joint specialist', 'Addison sports medicine']
  },
  {
    slug: 'carrollton',
    name: 'Carrollton',
    county: 'Denton County',
    population: 140000,
    coordinates: { lat: 32.9537, lng: -96.8903 },
    zipCodes: ['75006', '75007', '75010'],
    neighborhoods: ['Hebron', 'Indian Creek', 'Castle Hills'],
    keywords: ['Carrollton orthopedic', 'Carrollton joint doctor', 'Carrollton sports medicine']
  },
  {
    slug: 'grapevine',
    name: 'Grapevine',
    county: 'Tarrant County',
    population: 54000,
    coordinates: { lat: 32.9343, lng: -97.0781 },
    zipCodes: ['76051', '76092'],
    neighborhoods: ['Historic Downtown', 'GrapevineMain', 'Lakeview'],
    keywords: ['Grapevine orthopedic', 'Grapevine joint specialist', 'Grapevine sports medicine']
  },
  {
    slug: 'southlake',
    name: 'Southlake',
    county: 'Tarrant County',
    population: 32000,
    coordinates: { lat: 32.9412, lng: -97.1342 },
    zipCodes: ['76092'],
    neighborhoods: ['Southlake Town Square', 'Timarron', 'Carillon'],
    keywords: ['Southlake orthopedic', 'Southlake joint doctor', 'Southlake sports medicine']
  },
  {
    slug: 'arlington',
    name: 'Arlington',
    county: 'Tarrant County',
    population: 400000,
    coordinates: { lat: 32.7357, lng: -97.1081 },
    zipCodes: ['76001', '76002', '76003', '76004', '76005', '76006', '76010', '76011', '76012', '76013', '76014', '76015', '76016', '76017', '76018', '76019'],
    neighborhoods: ['Entertainment District', 'Pantego', 'Dalworthington Gardens'],
    keywords: ['Arlington orthopedic', 'Arlington joint specialist', 'Arlington sports medicine']
  },
  {
    slug: 'fort-worth',
    name: 'Fort Worth',
    county: 'Tarrant County',
    population: 920000,
    coordinates: { lat: 32.7555, lng: -97.3308 },
    zipCodes: ['76101', '76102', '76103', '76104', '76105', '76106', '76107', '76108', '76109', '76110'],
    neighborhoods: ['Downtown', 'Sundance Square', 'Cultural District', 'West 7th', 'TCU'],
    keywords: ['Fort Worth orthopedic', 'Fort Worth joint specialist', 'Fort Worth sports medicine']
  },
  {
    slug: 'keller',
    name: 'Keller',
    county: 'Tarrant County',
    population: 49000,
    coordinates: { lat: 32.9342, lng: -97.2515 },
    zipCodes: ['76244', '76248'],
    neighborhoods: ['Bear Creek', 'Sonoma Verde', 'Johnson Road'],
    keywords: ['Keller orthopedic', 'Keller joint doctor', 'Keller sports medicine']
  },
  {
    slug: 'mesquite',
    name: 'Mesquite',
    county: 'Dallas County',
    population: 150000,
    coordinates: { lat: 32.7668, lng: -96.5992 },
    zipCodes: ['75149', '75150', '75181'],
    neighborhoods: ['Town East', 'Paschall', 'Franklin'],
    keywords: ['Mesquite orthopedic', 'Mesquite joint specialist', 'Mesquite bone doctor']
  }
]

// Orthopedic Conditions for SEO
export const orthopedicConditions: Condition[] = [
  {
    slug: 'knee-pain',
    name: { en: 'Knee Pain', es: 'Dolor de Rodilla' },
    category: 'joint',
    bodyPart: 'knee',
    treatments: ['knee-replacement', 'arthroscopy', 'injections', 'physical-therapy'],
    keywords: {
      en: ['knee pain', 'knee injury', 'knee arthritis', 'knee specialist', 'knee doctor'],
      es: ['dolor de rodilla', 'lesión de rodilla', 'artritis de rodilla', 'especialista en rodilla']
    },
    commonSymptoms: {
      en: ['Pain when walking', 'Stiffness', 'Swelling', 'Limited range of motion', 'Clicking sounds'],
      es: ['Dolor al caminar', 'Rigidez', 'Hinchazón', 'Rango limitado de movimiento', 'Sonidos de clic']
    }
  },
  {
    slug: 'hip-pain',
    name: { en: 'Hip Pain', es: 'Dolor de Cadera' },
    category: 'joint',
    bodyPart: 'hip',
    treatments: ['hip-replacement', 'anterior-hip-approach', 'injections', 'physical-therapy'],
    keywords: {
      en: ['hip pain', 'hip injury', 'hip arthritis', 'hip replacement', 'hip specialist'],
      es: ['dolor de cadera', 'lesión de cadera', 'artritis de cadera', 'reemplazo de cadera']
    },
    commonSymptoms: {
      en: ['Groin pain', 'Hip stiffness', 'Limping', 'Pain with movement', 'Reduced mobility'],
      es: ['Dolor en la ingle', 'Rigidez de cadera', 'Cojera', 'Dolor con movimiento', 'Movilidad reducida']
    }
  },
  {
    slug: 'shoulder-pain',
    name: { en: 'Shoulder Pain', es: 'Dolor de Hombro' },
    category: 'joint',
    bodyPart: 'shoulder',
    treatments: ['rotator-cuff-repair', 'shoulder-replacement', 'arthroscopy', 'injections'],
    keywords: {
      en: ['shoulder pain', 'rotator cuff', 'shoulder injury', 'shoulder specialist', 'shoulder doctor'],
      es: ['dolor de hombro', 'manguito rotador', 'lesión de hombro', 'especialista en hombro']
    },
    commonSymptoms: {
      en: ['Shoulder ache', 'Limited overhead motion', 'Weakness', 'Night pain', 'Catching sensation'],
      es: ['Dolor de hombro', 'Movimiento limitado por encima', 'Debilidad', 'Dolor nocturno', 'Sensación de enganche']
    }
  },
  {
    slug: 'arthritis',
    name: { en: 'Arthritis', es: 'Artritis' },
    category: 'chronic',
    bodyPart: 'knee', // Can affect multiple joints
    treatments: ['joint-replacement', 'injections', 'physical-therapy', 'medication-management'],
    keywords: {
      en: ['arthritis', 'joint arthritis', 'osteoarthritis', 'rheumatoid arthritis', 'arthritis treatment'],
      es: ['artritis', 'artritis articular', 'osteoartritis', 'artritis reumatoide', 'tratamiento de artritis']
    },
    commonSymptoms: {
      en: ['Joint pain', 'Stiffness', 'Swelling', 'Reduced range of motion', 'Joint tenderness'],
      es: ['Dolor articular', 'Rigidez', 'Hinchazón', 'Rango de movimiento reducido', 'Sensibilidad articular']
    }
  },
  {
    slug: 'sports-injuries',
    name: { en: 'Sports Injuries', es: 'Lesiones Deportivas' },
    category: 'sports',
    bodyPart: 'knee', // Can affect multiple areas
    treatments: ['arthroscopy', 'acl-repair', 'meniscus-repair', 'sports-medicine'],
    keywords: {
      en: ['sports injury', 'athlete injury', 'sports medicine', 'ACL tear', 'meniscus tear'],
      es: ['lesión deportiva', 'lesión de atleta', 'medicina deportiva', 'desgarro de ACL', 'desgarro de menisco']
    },
    commonSymptoms: {
      en: ['Sudden pain', 'Swelling', 'Instability', 'Loss of function', 'Bruising'],
      es: ['Dolor súbito', 'Hinchazón', 'Inestabilidad', 'Pérdida de función', 'Moretones']
    }
  }
]

// Treatment Options for SEO
export const treatmentOptions: Treatment[] = [
  {
    slug: 'knee-replacement',
    name: { en: 'Knee Replacement', es: 'Reemplazo de Rodilla' },
    category: 'surgical',
    conditions: ['knee-pain', 'arthritis'],
    bodyParts: ['knee'],
    keywords: {
      en: ['knee replacement', 'total knee replacement', 'partial knee replacement', 'knee surgery'],
      es: ['reemplazo de rodilla', 'reemplazo total de rodilla', 'reemplazo parcial de rodilla', 'cirugía de rodilla']
    },
    averageCost: 35000,
    recoveryTime: { min: 6, max: 12, unit: 'weeks' }
  },
  {
    slug: 'hip-replacement',
    name: { en: 'Hip Replacement', es: 'Reemplazo de Cadera' },
    category: 'surgical',
    conditions: ['hip-pain', 'arthritis'],
    bodyParts: ['hip'],
    keywords: {
      en: ['hip replacement', 'total hip replacement', 'hip surgery', 'anterior hip approach'],
      es: ['reemplazo de cadera', 'reemplazo total de cadera', 'cirugía de cadera', 'abordaje anterior de cadera']
    },
    averageCost: 40000,
    recoveryTime: { min: 8, max: 16, unit: 'weeks' }
  },
  {
    slug: 'shoulder-replacement',
    name: { en: 'Shoulder Replacement', es: 'Reemplazo de Hombro' },
    category: 'surgical',
    conditions: ['shoulder-pain', 'arthritis'],
    bodyParts: ['shoulder'],
    keywords: {
      en: ['shoulder replacement', 'shoulder surgery', 'rotator cuff repair', 'shoulder arthroscopy'],
      es: ['reemplazo de hombro', 'cirugía de hombro', 'reparación de manguito rotador', 'artroscopia de hombro']
    },
    averageCost: 30000,
    recoveryTime: { min: 12, max: 24, unit: 'weeks' }
  },
  {
    slug: 'arthroscopy',
    name: { en: 'Arthroscopy', es: 'Artroscopia' },
    category: 'minimally-invasive',
    conditions: ['knee-pain', 'shoulder-pain', 'sports-injuries'],
    bodyParts: ['knee', 'shoulder', 'hip'],
    keywords: {
      en: ['arthroscopy', 'minimally invasive surgery', 'keyhole surgery', 'arthroscopic repair'],
      es: ['artroscopia', 'cirugía mínimamente invasiva', 'cirugía de ojo de cerradura', 'reparación artroscópica']
    },
    averageCost: 8000,
    recoveryTime: { min: 2, max: 8, unit: 'weeks' }
  },
  {
    slug: 'injections',
    name: { en: 'Joint Injections', es: 'Inyecciones Articulares' },
    category: 'injection',
    conditions: ['arthritis', 'knee-pain', 'hip-pain', 'shoulder-pain'],
    bodyParts: ['knee', 'hip', 'shoulder', 'elbow'],
    keywords: {
      en: ['joint injections', 'cortisone shots', 'steroid injections', 'hyaluronic acid'],
      es: ['inyecciones articulares', 'inyecciones de cortisona', 'inyecciones de esteroides', 'ácido hialurónico']
    },
    averageCost: 500,
    recoveryTime: { min: 1, max: 3, unit: 'days' }
  }
]

// Generate SEO page combinations
export const generateSeoPageMatrix = () => {
  const pages: Array<{
    slug: string
    city: string
    condition?: string
    treatment?: string
    type: 'city' | 'city-condition' | 'city-treatment' | 'city-condition-treatment'
  }> = []

  // City-only pages (already exist)
  dfwCities.forEach(city => {
    pages.push({
      slug: `${city.slug}`,
      city: city.slug,
      type: 'city'
    })
  })

  // City + Condition pages
  dfwCities.forEach(city => {
    orthopedicConditions.forEach(condition => {
      pages.push({
        slug: `${city.slug}/${condition.slug}`,
        city: city.slug,
        condition: condition.slug,
        type: 'city-condition'
      })
    })
  })

  // City + Treatment pages
  dfwCities.forEach(city => {
    treatmentOptions.forEach(treatment => {
      pages.push({
        slug: `${city.slug}/${treatment.slug}`,
        city: city.slug,
        treatment: treatment.slug,
        type: 'city-treatment'
      })
    })
  })

  // City + Condition + Treatment pages (most specific)
  dfwCities.forEach(city => {
    orthopedicConditions.forEach(condition => {
      condition.treatments.forEach(treatmentSlug => {
        const treatment = treatmentOptions.find(t => t.slug === treatmentSlug)
        if (treatment) {
          pages.push({
            slug: `${city.slug}/${condition.slug}/${treatment.slug}`,
            city: city.slug,
            condition: condition.slug,
            treatment: treatment.slug,
            type: 'city-condition-treatment'
          })
        }
      })
    })
  })

  return pages
}

// Utility functions for SEO data
export const getCityData = (slug: string): City | undefined => {
  return dfwCities.find(city => city.slug === slug)
}

export const getConditionData = (slug: string): Condition | undefined => {
  return orthopedicConditions.find(condition => condition.slug === slug)
}

export const getTreatmentData = (slug: string): Treatment | undefined => {
  return treatmentOptions.find(treatment => treatment.slug === slug)
}

export const generatePageTitle = (
  city: City,
  condition?: Condition,
  treatment?: Treatment,
  locale: string = 'en'
): string => {
  const lang = locale as 'en' | 'es'
  
  if (condition && treatment) {
    return `${treatment.name[lang]} for ${condition.name[lang]} in ${city.name}, TX`
  }
  
  if (condition) {
    return `${condition.name[lang]} Treatment in ${city.name}, TX`
  }
  
  if (treatment) {
    return `${treatment.name[lang]} in ${city.name}, TX`
  }
  
  return `Orthopedic Care in ${city.name}, TX`
}

export const generatePageDescription = (
  city: City,
  condition?: Condition,
  treatment?: Treatment,
  locale: string = 'en'
): string => {
  const lang = locale as 'en' | 'es'
  
  if (condition && treatment) {
    return lang === 'es' 
      ? `${treatment.name[lang]} especializado para ${condition.name[lang]} en ${city.name}. Cirujanos certificados, tecnología avanzada, citas el mismo día disponibles.`
      : `Expert ${treatment.name[lang]} for ${condition.name[lang]} in ${city.name}. Board-certified surgeons, advanced technology, same-day appointments available.`
  }
  
  if (condition) {
    return lang === 'es'
      ? `Tratamiento especializado para ${condition.name[lang]} en ${city.name}. Diagnóstico preciso, opciones de tratamiento avanzadas, alivio del dolor.`
      : `Expert ${condition.name[lang]} treatment in ${city.name}. Precise diagnosis, advanced treatment options, pain relief.`
  }
  
  if (treatment) {
    return lang === 'es'
      ? `${treatment.name[lang]} en ${city.name}. Cirujanos especializados, tecnología de vanguardia, recuperación optimizada.`
      : `${treatment.name[lang]} in ${city.name}. Specialist surgeons, cutting-edge technology, optimized recovery.`
  }
  
  return lang === 'es'
    ? `Atención ortopédica especializada en ${city.name}. Tratamiento de rodilla, cadera, hombro y más. Citas el mismo día.`
    : `Expert orthopedic care in ${city.name}. Knee, hip, shoulder treatment and more. Same-day appointments.`
}