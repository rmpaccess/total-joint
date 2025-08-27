import { getTranslations } from 'next-intl/server'
import { Metadata } from 'next'
import { HealthcareButton } from '@/components/ui/healthcare-button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/healthcare-card'
import { Calendar, Clock, MapPin, Phone, User, CheckCircle, AlertCircle, Activity, Search, Filter, Star, Award, Users, Stethoscope } from 'lucide-react'
import AppointmentBooking from '@/components/appointments/AppointmentBooking'
import ProviderDirectory from '@/components/providers/ProviderDirectory'

interface ProvidersPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: ProvidersPageProps): Promise<Metadata> {
  const { locale } = await params
  
  const title = locale === 'es'
    ? 'Especialistas Ortopédicos en DFW | Cirujanos Certificados'
    : 'DFW Orthopedic Specialists | Board-Certified Surgeons'
    
  const description = locale === 'es'
    ? 'Directorio de especialistas ortopédicos certificados en DFW. Expertos en reemplazo de rodilla, cadera, hombro, medicina deportiva y cirugía robótica.'
    : 'Directory of board-certified orthopedic specialists in DFW. Experts in knee, hip, shoulder replacement, sports medicine and robotic surgery.'

  return {
    title,
    description,
    keywords: locale === 'es'
      ? 'especialistas ortopédicos DFW, cirujanos certificados Dallas, especialista rodilla, especialista cadera, especialista hombro'
      : 'DFW orthopedic specialists, Dallas board-certified surgeons, knee specialist, hip specialist, shoulder specialist',
    openGraph: {
      title,
      description,
      type: 'website',
    },
  }
}

export default async function ProvidersPage({ params }: ProvidersPageProps) {
  const { locale } = await params

  const filterOptions = {
    joints: [
      { value: 'knee', label: locale === 'es' ? 'Rodilla' : 'Knee' },
      { value: 'hip', label: locale === 'es' ? 'Cadera' : 'Hip' },
      { value: 'shoulder', label: locale === 'es' ? 'Hombro' : 'Shoulder' },
      { value: 'elbow', label: locale === 'es' ? 'Codo' : 'Elbow' },
      { value: 'hand-wrist', label: locale === 'es' ? 'Mano/Muñeca' : 'Hand/Wrist' },
      { value: 'foot-ankle', label: locale === 'es' ? 'Pie/Tobillo' : 'Foot/Ankle' }
    ],
    procedures: [
      { value: 'joint-replacement', label: locale === 'es' ? 'Reemplazo Articular' : 'Joint Replacement' },
      { value: 'arthroscopy', label: locale === 'es' ? 'Artroscopia' : 'Arthroscopy' },
      { value: 'sports-medicine', label: locale === 'es' ? 'Medicina Deportiva' : 'Sports Medicine' },
      { value: 'robotic-surgery', label: locale === 'es' ? 'Cirugía Robótica' : 'Robotic Surgery' },
      { value: 'injections', label: locale === 'es' ? 'Inyecciones' : 'Injections' },
      { value: 'cartilage-restoration', label: locale === 'es' ? 'Restauración Cartílago' : 'Cartilage Restoration' }
    ],
    locations: [
      { value: 'dallas', label: 'Dallas' },
      { value: 'plano', label: 'Plano' },
      { value: 'frisco', label: 'Frisco' },
      { value: 'mckinney', label: 'McKinney' },
      { value: 'allen', label: 'Allen' },
      { value: 'fort-worth', label: 'Fort Worth' }
    ],
    languages: [
      { value: 'english', label: locale === 'es' ? 'Inglés' : 'English' },
      { value: 'spanish', label: locale === 'es' ? 'Español' : 'Spanish' },
      { value: 'korean', label: locale === 'es' ? 'Coreano' : 'Korean' },
      { value: 'mandarin', label: locale === 'es' ? 'Mandarín' : 'Mandarin' }
    ]
  }

  const providers = [
    {
      id: 1,
      name: 'Dr. Michael Rodriguez, MD',
      title: locale === 'es' ? 'Director, Reemplazo de Rodilla y Cadera' : 'Director, Knee & Hip Replacement',
      image: '/providers/dr-rodriguez.jpg',
      credentials: locale === 'es' ? 'Certificado Junta Americana, Fellowship Reconstrucción Articular' : 'American Board Certified, Joint Reconstruction Fellowship',
      education: locale === 'es' ? 'UT Southwestern, Baylor College of Medicine' : 'UT Southwestern, Baylor College of Medicine',
      experience: locale === 'es' ? '15+ años' : '15+ years',
      languages: ['English', 'Spanish'],
      locations: ['Dallas', 'Plano'],
      specialties: locale === 'es'
        ? ['Reemplazo robótico MAKO', 'Abordaje anterior cadera', 'Cirugía de revisión compleja', 'Reemplazo parcial rodilla']
        : ['MAKO robotic replacement', 'Anterior hip approach', 'Complex revision surgery', 'Partial knee replacement'],
      jointFocus: ['knee', 'hip'],
      procedures: ['joint-replacement', 'robotic-surgery'],
      outcomes: {
        surgeries: '2,500+',
        satisfaction: '98%',
        complications: '<1%'
      },
      bio: locale === 'es'
        ? 'Dr. Rodriguez es un líder reconocido en cirugía robótica y reemplazo articular. Ha realizado más de 2,500 procedimientos de reemplazo articular con resultados excepcionales.'
        : 'Dr. Rodriguez is a recognized leader in robotic surgery and joint replacement. He has performed over 2,500 joint replacement procedures with exceptional outcomes.',
      videoIntro: '/videos/dr-rodriguez-intro.mp4'
    },
    {
      id: 2,
      name: 'Dr. Sarah Kim, MD',
      title: locale === 'es' ? 'Especialista en Hombro y Medicina Deportiva' : 'Shoulder & Sports Medicine Specialist',
      image: '/providers/dr-kim.jpg',
      credentials: locale === 'es' ? 'Fellowship Medicina Deportiva, Certificado Artroscopia' : 'Sports Medicine Fellowship, Arthroscopy Certified',
      education: locale === 'es' ? 'Johns Hopkins, Cleveland Clinic' : 'Johns Hopkins, Cleveland Clinic',
      experience: locale === 'es' ? '12+ años' : '12+ years',
      languages: ['English', 'Korean'],
      locations: ['Dallas', 'Frisco'],
      specialties: locale === 'es'
        ? ['Reparación artroscópica manguito rotador', 'Cirugía labrum hombro', 'Reparación ACL', 'Medicina deportiva']
        : ['Arthroscopic rotator cuff repair', 'Shoulder labrum surgery', 'ACL repair', 'Sports medicine'],
      jointFocus: ['shoulder', 'knee'],
      procedures: ['arthroscopy', 'sports-medicine'],
      outcomes: {
        surgeries: '1,800+',
        satisfaction: '97%',
        returnToSport: '95%'
      },
      bio: locale === 'es'
        ? 'Dr. Kim se especializa en cirugía artroscópica de hombro y medicina deportiva. Es reconocida por sus técnicas innovadoras y altas tasas de regreso al deporte.'
        : 'Dr. Kim specializes in arthroscopic shoulder surgery and sports medicine. She is recognized for her innovative techniques and high return-to-sport rates.',
      videoIntro: '/videos/dr-kim-intro.mp4'
    },
    {
      id: 3,
      name: 'Dr. James Thompson, MD',
      title: locale === 'es' ? 'Director, Cirugía Robótica Avanzada' : 'Director, Advanced Robotic Surgery',
      image: '/providers/dr-thompson.jpg',
      credentials: locale === 'es' ? 'Fellowship Cirugía Asistida por Computadora' : 'Computer-Assisted Surgery Fellowship',
      education: locale === 'es' ? 'Mayo Clinic, Harvard Medical School' : 'Mayo Clinic, Harvard Medical School',
      experience: locale === 'es' ? '18+ años' : '18+ years',
      languages: ['English'],
      locations: ['Plano', 'McKinney'],
      specialties: locale === 'es'
        ? ['MAKO SmartRobotics', 'ROSA Knee System', 'Navegación quirúrgica', 'Reemplazo complejo']
        : ['MAKO SmartRobotics', 'ROSA Knee System', 'Surgical navigation', 'Complex replacement'],
      jointFocus: ['knee', 'hip'],
      procedures: ['robotic-surgery', 'joint-replacement'],
      outcomes: {
        surgeries: '3,000+',
        satisfaction: '99%',
        precision: '99.8%'
      },
      bio: locale === 'es'
        ? 'Dr. Thompson es pionero en cirugía robótica con más de 3,000 procedimientos. Entrena a cirujanos de todo el país en técnicas robóticas avanzadas.'
        : 'Dr. Thompson is a pioneer in robotic surgery with over 3,000 procedures. He trains surgeons nationwide in advanced robotic techniques.',
      videoIntro: '/videos/dr-thompson-intro.mp4'
    },
    {
      id: 4,
      name: 'Dr. Maria Gonzalez, MD',
      title: locale === 'es' ? 'Especialista en Cirugía Mínimamente Invasiva' : 'Minimally Invasive Surgery Specialist',
      image: '/providers/dr-gonzalez.jpg',
      credentials: locale === 'es' ? 'Fellowship Cirugía Mínimamente Invasiva' : 'Minimally Invasive Surgery Fellowship',
      education: locale === 'es' ? 'UT Southwestern, Houston Methodist' : 'UT Southwestern, Houston Methodist',
      experience: locale === 'es' ? '14+ años' : '14+ years',
      languages: ['English', 'Spanish'],
      locations: ['Plano', 'Allen'],
      specialties: locale === 'es'
        ? ['Abordaje anterior cadera', 'Protocolos ERAS', 'Cirugía ambulatoria', 'Recuperación acelerada']
        : ['Anterior hip approach', 'ERAS protocols', 'Outpatient surgery', 'Accelerated recovery'],
      jointFocus: ['hip', 'knee'],
      procedures: ['joint-replacement'],
      outcomes: {
        surgeries: '1,600+',
        satisfaction: '98%',
        sameDayDischarge: '85%'
      },
      bio: locale === 'es'
        ? 'Dr. Gonzalez lidera los protocolos ERAS y cirugía ambulatoria. Sus pacientes experimentan recuperación más rápida y alta el mismo día en 85% de casos.'
        : 'Dr. Gonzalez leads ERAS protocols and outpatient surgery. Her patients experience faster recovery and same-day discharge in 85% of cases.',
      videoIntro: '/videos/dr-gonzalez-intro.mp4'
    },
    {
      id: 5,
      name: 'Dr. David Park, MD',
      title: locale === 'es' ? 'Especialista en Restauración de Cartílago' : 'Cartilage Restoration Specialist',
      image: '/providers/dr-park.jpg',
      credentials: locale === 'es' ? 'Fellowship Medicina Regenerativa' : 'Regenerative Medicine Fellowship',
      education: locale === 'es' ? 'Stanford University, UCSF' : 'Stanford University, UCSF',
      experience: locale === 'es' ? '10+ años' : '10+ years',
      languages: ['English', 'Korean'],
      locations: ['Dallas', 'Richardson'],
      specialties: locale === 'es'
        ? ['Microfractura', 'OATS/MACI', 'Inyecciones PRP', 'Células madre']
        : ['Microfracture', 'OATS/MACI', 'PRP injections', 'Stem cells'],
      jointFocus: ['knee', 'shoulder'],
      procedures: ['cartilage-restoration', 'injections'],
      outcomes: {
        surgeries: '800+',
        satisfaction: '96%',
        cartilageHealing: '92%'
      },
      bio: locale === 'es'
        ? 'Dr. Park es experto en medicina regenerativa y restauración de cartílago. Utiliza las técnicas más avanzadas para preservar articulaciones naturales.'
        : 'Dr. Park is an expert in regenerative medicine and cartilage restoration. He uses the most advanced techniques to preserve natural joints.',
      videoIntro: '/videos/dr-park-intro.mp4'
    },
    {
      id: 6,
      name: 'Dr. Jennifer Wilson, MD',
      title: locale === 'es' ? 'Especialista en Pie y Tobillo' : 'Foot & Ankle Specialist',
      image: '/providers/dr-wilson.jpg',
      credentials: locale === 'es' ? 'Fellowship Cirugía Pie y Tobillo' : 'Foot & Ankle Surgery Fellowship',
      education: locale === 'es' ? 'Duke University, Emory University' : 'Duke University, Emory University',
      experience: locale === 'es' ? '11+ años' : '11+ years',
      languages: ['English'],
      locations: ['Fort Worth', 'Arlington'],
      specialties: locale === 'es'
        ? ['Reemplazo tobillo', 'Cirugía artroscópica tobillo', 'Reconstrucción pie', 'Medicina deportiva']
        : ['Ankle replacement', 'Ankle arthroscopy', 'Foot reconstruction', 'Sports medicine'],
      jointFocus: ['foot-ankle'],
      procedures: ['joint-replacement', 'arthroscopy', 'sports-medicine'],
      outcomes: {
        surgeries: '1,200+',
        satisfaction: '97%',
        returnToActivity: '93%'
      },
      bio: locale === 'es'
        ? 'Dr. Wilson es una de las pocas especialistas en pie y tobillo en DFW. Se especializa en reemplazo de tobillo y reconstrucción compleja.'
        : 'Dr. Wilson is one of the few foot and ankle specialists in DFW. She specializes in ankle replacement and complex reconstruction.',
      videoIntro: '/videos/dr-wilson-intro.mp4'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 to-purple-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {locale === 'es' 
                ? 'Especialistas Ortopédicos de DFW'
                : 'DFW Orthopedic Specialists'
              }
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-4xl mx-auto">
              {locale === 'es'
                ? 'Encuentre al especialista perfecto para sus necesidades. Cirujanos certificados por la junta con experiencia en técnicas avanzadas y resultados excepcionales.'
                : 'Find the perfect specialist for your needs. Board-certified surgeons with expertise in advanced techniques and exceptional outcomes.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <HealthcareButton 
                size="lg"
                icon={<Calendar className="w-5 h-5" />}
                priority="high"
              >
                {locale === 'es' ? 'Ver Todos los Especialistas' : 'View All Specialists'}
              </HealthcareButton>
              <HealthcareButton 
                variant="outline"
                size="lg"
                icon={<Phone className="w-5 h-5" />}
              >
                {locale === 'es' ? 'Llamar (214) 555-0100' : 'Call (214) 555-0100'}
              </HealthcareButton>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">20+</div>
                <div className="text-sm text-purple-300">
                  {locale === 'es' ? 'Especialistas' : 'Specialists'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">15,000+</div>
                <div className="text-sm text-purple-300">
                  {locale === 'es' ? 'Cirugías Exitosas' : 'Successful Surgeries'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">98%</div>
                <div className="text-sm text-purple-300">
                  {locale === 'es' ? 'Satisfacción Pacientes' : 'Patient Satisfaction'}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-200">15</div>
                <div className="text-sm text-purple-300">
                  {locale === 'es' ? 'Ubicaciones DFW' : 'DFW Locations'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Providers Directory with Filtering */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Encuentre su Especialista Ideal' : 'Find Your Ideal Specialist'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Filtre por articulación, procedimiento, ubicación e idioma para encontrar el especialista perfecto'
                : 'Filter by joint, procedure, location, and language to find the perfect specialist'
              }
            </p>
          </div>
          
          <ProviderDirectory 
            providers={providers}
            filterOptions={filterOptions}
            locale={locale}
          />
        </div>
      </section>

      {/* Why Choose Our Specialists */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Por Qué Elegir Nuestros Especialistas' : 'Why Choose Our Specialists'}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {locale === 'es'
                ? 'Nuestros cirujanos combinan experiencia excepcional con tecnología avanzada para resultados superiores.'
                : 'Our surgeons combine exceptional experience with advanced technology for superior outcomes.'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Certificados por la Junta' : 'Board Certified'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {locale === 'es'
                    ? 'Todos nuestros cirujanos están certificados por juntas especializadas'
                    : 'All our surgeons are board-certified by specialized boards'
                  }
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Star className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Resultados Excepcionales' : 'Exceptional Outcomes'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {locale === 'es'
                    ? 'Tasas de satisfacción y éxito superiores al promedio nacional'
                    : 'Satisfaction and success rates above national averages'
                  }
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Activity className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Tecnología Avanzada' : 'Advanced Technology'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {locale === 'es'
                    ? 'Cirugía robótica, navegación y técnicas mínimamente invasivas'
                    : 'Robotic surgery, navigation and minimally invasive techniques'
                  }
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  {locale === 'es' ? 'Atención Personalizada' : 'Personalized Care'}
                </h3>
                <p className="text-gray-600 text-sm">
                  {locale === 'es'
                    ? 'Tratamiento individualizado basado en sus necesidades específicas'
                    : 'Individualized treatment based on your specific needs'
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {locale === 'es' ? 'Programe su Consulta' : 'Schedule Your Consultation'}
            </h2>
            <p className="text-lg text-gray-600">
              {locale === 'es'
                ? 'Reserve una cita con el especialista que mejor se adapte a sus necesidades'
                : 'Book an appointment with the specialist that best fits your needs'}
            </p>
          </div>
          <AppointmentBooking locale={locale} />
        </div>
      </section>
    </div>
  )
}