import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About DFW Joint | Leading Orthopedic Care in Dallas-Fort Worth',
  description: 'Learn about DFW Joint Institute - your trusted partner for orthopedic care, joint replacement, and sports medicine in the Dallas-Fort Worth area.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About DFW Joint Institute
            </h1>
            <p className="text-xl opacity-95">
              Excellence in Orthopedic Care Since 2010
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              At DFW Joint Institute, we are dedicated to providing exceptional orthopedic care 
              that helps our patients return to active, pain-free lives. Our team of board-certified 
              orthopedic surgeons and specialists combines cutting-edge technology with compassionate, 
              personalized treatment plans.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="font-semibold text-xl mb-2">Patient-Centered Care</h3>
                <p className="text-gray-600">
                  Every treatment plan is tailored to meet your unique needs and goals
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="font-semibold text-xl mb-2">Advanced Technology</h3>
                <p className="text-gray-600">
                  State-of-the-art surgical techniques including robotic-assisted procedures
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏆</span>
                </div>
                <h3 className="font-semibold text-xl mb-2">Proven Results</h3>
                <p className="text-gray-600">
                  Thousands of successful procedures with excellent patient outcomes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Better Orthopedic Care?</h2>
          <p className="text-xl mb-8 opacity-95">
            Schedule your consultation with our expert team today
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