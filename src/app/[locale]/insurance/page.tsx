import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insurance & Payment Options | DFW Joint Institute',
  description: 'DFW Joint accepts most major insurance plans. Learn about our insurance coverage, payment options, and financial assistance programs.',
};

export default function InsurancePage() {
  const insuranceProviders = [
    'Aetna',
    'Blue Cross Blue Shield',
    'Cigna', 
    'Humana',
    'Medicare',
    'United Healthcare',
    'Tricare',
    'Workers Compensation',
    'Auto Insurance (Personal Injury)',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Insurance & Payment Options
            </h1>
            <p className="text-xl opacity-95">
              We work with your insurance to make quality care accessible
            </p>
          </div>
        </div>
      </section>

      {/* Insurance Providers */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Accepted Insurance Plans</h2>
            <p className="text-lg text-gray-700 mb-8 text-center">
              We accept most major insurance plans. Below is a partial list of insurance providers we work with.
              Please contact us to verify your specific plan coverage.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              {insuranceProviders.map((provider) => (
                <div key={provider} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="text-blue-600">✓</div>
                    <span className="font-medium">{provider}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <p className="text-center text-gray-700">
                <strong>Don't see your insurance listed?</strong><br />
                Contact us at <a href="tel:+14695551234" className="text-blue-600 font-semibold">(469) 555-1234</a> to verify coverage.
                We work with many additional insurance plans not listed here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Insurance Process Made Simple</h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Insurance Verification</h3>
                  <p className="text-gray-600">
                    We verify your insurance coverage and benefits before your appointment.
                    Our team will contact you if any additional information is needed.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Pre-Authorization</h3>
                  <p className="text-gray-600">
                    For procedures requiring pre-authorization, our staff handles all the paperwork
                    and communication with your insurance company.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Direct Billing</h3>
                  <p className="text-gray-600">
                    We bill your insurance company directly. You're only responsible for
                    applicable co-pays, deductibles, and co-insurance amounts.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-2">Clear Communication</h3>
                  <p className="text-gray-600">
                    We provide clear explanations of your benefits and any out-of-pocket costs
                    before treatment begins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Payment Options</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-xl mb-3">Accepted Payment Methods</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Cash
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Personal Checks
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Major Credit Cards (Visa, MasterCard, AmEx, Discover)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Health Savings Account (HSA) Cards
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Flexible Spending Account (FSA) Cards
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-xl mb-3">Financial Assistance</h3>
                <p className="text-gray-600 mb-4">
                  We understand that medical expenses can be challenging. We offer:
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Payment plans
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> CareCredit financing
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Financial counseling
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">•</span> Assistance programs for qualifying patients
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Questions About Insurance or Billing?</h2>
          <p className="text-xl mb-8 opacity-95">
            Our billing specialists are here to help you understand your coverage
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="tel:+14695551234"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Call (469) 555-1234
            </a>
            <a
              href="/en/booking"
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}