import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Orthopedic Treatments | DFW Joint Institute',
  description: 'Comprehensive orthopedic treatments including joint replacement, arthroscopy, sports medicine, and minimally invasive procedures in Dallas-Fort Worth.',
};

export default function TreatmentsPage() {
  const treatments = [
    {
      title: 'Joint Replacement',
      description: 'Advanced knee, hip, and shoulder replacement procedures using latest techniques',
      link: '/en/treatments/joint-replacement',
      icon: '🦴'
    },
    {
      title: 'Arthroscopy',
      description: 'Minimally invasive arthroscopic surgery for joints and soft tissues',
      link: '/en/treatments/arthroscopy',
      icon: '🔬'
    },
    {
      title: 'Robotic Surgery',
      description: 'Precision robotic-assisted orthopedic procedures for better outcomes',
      link: '/en/treatments/robotic-surgery',
      icon: '🤖'
    },
    {
      title: 'Sports Medicine',
      description: 'Specialized treatment for sports-related injuries and athletic performance',
      link: '/en/treatments/acl-meniscus',
      icon: '⚽'
    },
    {
      title: 'Cartilage Restoration',
      description: 'Advanced techniques to repair and restore damaged cartilage',
      link: '/en/treatments/cartilage-restoration',
      icon: '🔄'
    },
    {
      title: 'Injections',
      description: 'Therapeutic injections for pain relief and healing',
      link: '/en/treatments/injections',
      icon: '💉'
    },
    {
      title: 'Rotator Cuff & Labrum',
      description: 'Specialized shoulder surgery for rotator cuff tears and labral injuries',
      link: '/en/treatments/rotator-cuff-labrum',
      icon: '💪'
    },
    {
      title: 'Hip Arthroscopy',
      description: 'Minimally invasive hip procedures for FAI and labral tears',
      link: '/en/treatments/anterior-hip',
      icon: '🦴'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Comprehensive Orthopedic Treatments
            </h1>
            <p className="text-xl opacity-95">
              Advanced surgical and non-surgical treatment options for all joint conditions
            </p>
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Treatment Specialties</h2>
              <p className="text-lg text-gray-600">
                From conservative care to advanced surgical procedures, we offer comprehensive treatment options
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {treatments.map((treatment, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="text-4xl mb-4">{treatment.icon}</div>
                  <h3 className="text-xl font-semibold mb-3">{treatment.title}</h3>
                  <p className="text-gray-600 mb-4">{treatment.description}</p>
                  <Link 
                    href={treatment.link}
                    className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
                  >
                    Learn More →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Approach */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Our Treatment Approach</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="font-semibold text-lg mb-2">Conservative First</h3>
                <p className="text-gray-600">We explore all non-surgical options before recommending surgery</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="font-semibold text-lg mb-2">Minimally Invasive</h3>
                <p className="text-gray-600">When surgery is needed, we use the least invasive techniques</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="font-semibold text-lg mb-2">Comprehensive Care</h3>
                <p className="text-gray-600">From diagnosis through recovery, we support your entire journey</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore Your Treatment Options?</h2>
          <p className="text-xl mb-8 opacity-95">
            Schedule a consultation to discuss the best treatment plan for your condition
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/en/booking"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Book Consultation
            </a>
            <a
              href="tel:+14695551234"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Call (469) 555-1234
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}