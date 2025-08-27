import Link from 'next/link'
import { Phone, MapPin, Mail, Clock, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface FooterProps {
  locale: string
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations('navigation')
  
  const locations = [
    'Dallas', 'Plano', 'Frisco', 'Fort Worth', 'McKinney',
    'Allen', 'Richardson', 'Garland', 'Irving', 'Addison',
    'Carrollton', 'Grapevine', 'Arlington', 'Keller', 'Mesquite'
  ]

  const conditions = [
    { name: 'Knee Pain', href: `/${locale}/conditions/knee` },
    { name: 'Shoulder Pain', href: `/${locale}/conditions/shoulder` },
    { name: 'Hip Pain', href: `/${locale}/conditions/hip` },
    { name: 'Elbow Pain', href: `/${locale}/conditions/elbow` },
    { name: 'Hand/Wrist Pain', href: `/${locale}/conditions/hand-wrist` },
    { name: 'Foot/Ankle Pain', href: `/${locale}/conditions/foot-ankle` },
  ]

  const treatments = [
    { name: 'Knee Replacement', href: `/${locale}/treatments/knee-replacement` },
    { name: 'Hip Replacement', href: `/${locale}/treatments/hip-replacement` },
    { name: 'Shoulder Arthroscopy', href: `/${locale}/treatments/shoulder-arthroscopy` },
    { name: 'ACL Reconstruction', href: `/${locale}/treatments/acl-reconstruction` },
    { name: 'Rotator Cuff Repair', href: `/${locale}/treatments/rotator-cuff` },
    { name: 'Sports Medicine', href: `/${locale}/treatments/sports-medicine` },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Emergency Contact Bar */}
      <div className="bg-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="text-center">
            <span className="font-semibold">Emergency? </span>
            <a href="tel:+14695551234" className="font-bold hover:underline">
              Call (469) 555-1234
            </a>
            <span className="mx-4">|</span>
            <Link href={`/${locale}/urgent-care`} className="font-bold hover:underline">
              Walk-In Urgent Care Available
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">DFW</span>
              </div>
              <div>
                <div className="text-xl font-bold">DFW Joint Brand</div>
                <div className="text-sm text-gray-400">Expert Orthopedic Care</div>
              </div>
            </div>
            
            <p className="text-gray-400 mb-6">
              Fellowship-trained orthopedic specialists providing same-week relief for joint pain across Dallas-Fort Worth.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                <a href="tel:+14695551234" className="hover:text-blue-400">
                  (469) 555-1234
                </a>
              </div>
              
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                <a href="mailto:info@dfwjoint.com" className="hover:text-blue-400">
                  info@dfwjoint.com
                </a>
              </div>
              
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <div>Mon-Fri: 8:00 AM - 5:00 PM</div>
                  <div>Sat: 9:00 AM - 12:00 PM</div>
                  <div>Sun: Urgent Care Only</div>
                </div>
              </div>
            </div>
          </div>

          {/* Conditions */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Common Conditions</h3>
            <ul className="space-y-2">
              {conditions.map((condition) => (
                <li key={condition.name}>
                  <Link 
                    href={condition.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {condition.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Treatments</h3>
            <ul className="space-y-2">
              {treatments.map((treatment) => (
                <li key={treatment.name}>
                  <Link 
                    href={treatment.href}
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    {treatment.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">DFW Locations</h3>
            <div className="grid grid-cols-2 gap-1">
              {locations.map((location) => (
                <Link
                  key={location}
                  href={`/${locale}/locations/${location.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                >
                  {location}
                </Link>
              ))}
            </div>
            
            <div className="mt-4">
              <Link
                href={`/${locale}/locations`}
                className="text-blue-400 hover:text-blue-300 font-semibold"
              >
                View All Locations →
              </Link>
            </div>
          </div>
        </div>

        {/* Social Media & Additional Links */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            
            {/* Social Links */}
            <div className="flex items-center space-x-6 mb-4 lg:mb-0">
              <span className="text-gray-400">Follow Us:</span>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>

            {/* Additional Links */}
            <div className="flex flex-wrap items-center space-x-6 text-sm">
              <Link href={`/${locale}/privacy`} className="text-gray-400 hover:text-blue-400">
                Privacy Policy
              </Link>
              <Link href={`/${locale}/hipaa`} className="text-gray-400 hover:text-blue-400">
                HIPAA Notice
              </Link>
              <Link href={`/${locale}/accessibility`} className="text-gray-400 hover:text-blue-400">
                Accessibility
              </Link>
              <Link href={`/${locale}/careers`} className="text-gray-400 hover:text-blue-400">
                Careers
              </Link>
              <Link href={`/${locale}/contact`} className="text-gray-400 hover:text-blue-400">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-800 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
            <div>
              © {new Date().getFullYear()} DFW Joint Brand. All rights reserved.
            </div>
            <div className="mt-2 sm:mt-0">
              <span>Hablamos Español • HIPAA Compliant • Same-Week Appointments</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}