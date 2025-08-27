import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Orthopedic Conditions Treated | DFW Joint Institute',
  description: 'Expert treatment for knee, shoulder, hip, elbow, hand/wrist, and foot/ankle conditions. Board-certified orthopedic specialists in Dallas-Fort Worth.',
};

export default function ConditionsPage() {
  const conditions = [
    {
      category: 'Knee Conditions',
      icon: '🦵',
      link: '/en/conditions/knee',
      conditions: [
        'Knee Arthritis',
        'Meniscus Tear',
        'ACL/PCL Injuries',
        'Patellofemoral Pain',
        'Runner\'s Knee',
        'Ligament Sprains'
      ]
    },
    {
      category: 'Shoulder Conditions',
      icon: '💪',
      link: '/en/conditions/shoulder',
      conditions: [
        'Rotator Cuff Tear',
        'Shoulder Impingement',
        'Labral Tear',
        'Shoulder Instability',
        'Frozen Shoulder',
        'Shoulder Arthritis'
      ]
    },
    {
      category: 'Hip Conditions',
      icon: '🦴',
      link: '/en/conditions/hip',
      conditions: [
        'Hip Arthritis',
        'Hip Labral Tear',
        'FAI (Hip Impingement)',
        'Hip Bursitis',
        'Hip Flexor Strain',
        'Hip Tendinopathy'
      ]
    },
    {
      category: 'Elbow Conditions',
      icon: '🎾',
      link: '/en/conditions/elbow',
      conditions: [
        'Tennis Elbow',
        'Golfer\'s Elbow',
        'UCL Injuries',
        'Elbow Arthritis',
        'Cubital Tunnel',
        'Olecranon Bursitis'
      ]
    },
    {
      category: 'Hand & Wrist',
      icon: '✋',
      link: '/en/conditions/hand-wrist',
      conditions: [
        'Carpal Tunnel Syndrome',
        'Trigger Finger',
        'TFCC Tears',
        'De Quervain\'s Tenosynovitis',
        'Wrist Arthritis',
        'Thumb Arthritis'
      ]
    },
    {
      category: 'Foot & Ankle',
      icon: '🦶',
      link: '/en/conditions/foot-ankle',
      conditions: [
        'Ankle Sprains',
        'Achilles Tendinitis',
        'Plantar Fasciitis',
        'Ankle Arthritis',
        'Bunions',
        'Stress Fractures'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Orthopedic Conditions We Treat
            </h1>
            <p className="text-xl opacity-95">
              Comprehensive care for all joint, bone, and soft tissue conditions
            </p>
          </div>
        </div>
      </section>

      {/* Conditions Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Conditions by Body Part</h2>
              <p className="text-lg text-gray-600">
                Our specialists provide expert diagnosis and treatment for a wide range of orthopedic conditions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {conditions.map((category, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-3">{category.icon}</span>
                    <h3 className="text-xl font-semibold">{category.category}</h3>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {category.conditions.map((condition, condIndex) => (
                      <li key={condIndex} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                        {condition}
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    href={category.link}
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Learn More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* When to See a Specialist */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">When to See an Orthopedic Specialist</h2>
              <p className="text-lg text-gray-600">
                Don't wait if you're experiencing any of these symptoms
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-xl mb-4">Immediate Attention Needed:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3">🚨</span>
                    <span>Severe pain that doesn't improve with rest</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3">🚨</span>
                    <span>Inability to bear weight or use the joint</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3">🚨</span>
                    <span>Joint instability or giving way</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3">🚨</span>
                    <span>Numbness or tingling</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-xl mb-4">Schedule an Evaluation:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-3">⚠️</span>
                    <span>Pain lasting more than a few days</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-3">⚠️</span>
                    <span>Stiffness that limits daily activities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-3">⚠️</span>
                    <span>Swelling that doesn't respond to ice/rest</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-3">⚠️</span>
                    <span>Recurring pain with activity</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Don't Let Pain Limit Your Life</h2>
          <p className="text-xl mb-8 opacity-95">
            Schedule a consultation to get an accurate diagnosis and personalized treatment plan
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/en/booking"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Book Appointment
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