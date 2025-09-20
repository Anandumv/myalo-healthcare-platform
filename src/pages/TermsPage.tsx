import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Scale, Shield, FileText, Clock, AlertTriangle, Users, Phone } from 'lucide-react';

const TermsPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-logo-blue/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Scale className="text-logo-blue" size={32} />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Terms and Conditions
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Please read these terms carefully before using Myalo Behavioral Health services
          </p>
        </div>
      </AnimatedSection>

      {/* Last Updated */}
      <AnimatedSection className="py-6 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center text-gray-600">
              <Clock size={16} className="mr-2" />
              <span className="text-sm">Effective as of July 1, 2025</span>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Terms Content */}
      <AnimatedSection className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-12">
              
              {/* Introduction */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed mb-4">
                  This Agreement governs your access to and use of the digital tools, resources, and services offered by Myalo Behavioral Health ("Myalo," "we," "our," or "the Company") via our official website (www.myalo.ca) and associated applications. It forms a binding agreement between you—the user—and Myalo.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Please read carefully. If you access or use any part of the Myalo platform or services, you are confirming your acceptance of these terms. If you disagree with any part of this agreement, you should not use or visit the site.
                </p>
              </div>

              {/* Emergencies Section */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                    <AlertTriangle size={16} className="text-red-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Emergencies</h2>
                </div>
                <div className="pl-11">
                  <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                    <p className="text-red-800 font-medium">
                      <strong>IMPORTANT:</strong> Our platform does not provide emergency medical assistance. If you are experiencing a mental health crisis, including suicidal thoughts or thoughts of harming others, please call 911 or proceed to the nearest emergency room. Do not use this platform as a substitute for urgent care or treatment.
                    </p>
                  </div>
                </div>
              </section>

              {/* Updates Section */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <FileText size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Updates to This Agreement</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    We may revise or amend this agreement at our discretion and without prior notification, as permitted by applicable laws. Continued use of the platform after changes implies your acceptance of the new terms. Please review this agreement periodically for updates.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Content and services on the platform may be added, changed, or removed at any time without prior notice.
                  </p>
                </div>
              </section>

              {/* Eligibility Section */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Users size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Eligibility and Accuracy</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    By using this platform, you represent and warrant that:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>You are legally of age in your province or territory</li>
                    <li>You have the legal capacity to enter into binding contracts</li>
                    <li>You are providing truthful, current, and accurate information</li>
                    <li>You are using this platform solely for lawful, personal, and authorized purposes</li>
                    <li>If you are acting on behalf of another individual or organization, you are authorized to do so</li>
                  </ul>
                </div>
              </section>

              {/* Permitted Use Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Permitted Use</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You may use this platform to:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Explore Myalo's service offerings and clinical care options</li>
                  <li>Schedule, manage, or participate in sessions</li>
                  <li>Communicate securely with providers or support staff</li>
                  <li>Complete payments and access account records</li>
                  <li>Submit feedback or ask questions</li>
                </ul>
              </section>

              {/* Clinical Services Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Scope of Clinical Services</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Myalo connects users with healthcare professionals via encrypted communication channels for mental health support. We do not offer direct clinical services ourselves. Instead, we serve as a digital facilitator, enabling you to interact with licensed providers.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Treatment decisions rest solely with you and your provider. Myalo does not accept liability for treatment outcomes. If you wish to submit feedback about a provider, email <a href="mailto:support@myalo.ca" className="text-purple-600 hover:underline">support@myalo.ca</a> and we'll direct you to the appropriate regulatory body.
                </p>
              </section>

              {/* Prohibited Use Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Prohibited Use</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You may not:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Misrepresent your identity or impersonate others</li>
                  <li>Violate any applicable laws or infringe intellectual property rights</li>
                  <li>Introduce malicious software or disruptive code</li>
                  <li>Harvest or misuse other users' information</li>
                  <li>Engage in spam, harassment, stalking, or abuse</li>
                  <li>Interfere with system operations or security features</li>
                  <li>Reverse-engineer or tamper with the platform's code</li>
                  <li>Use the platform for commercial or unauthorized promotional purposes</li>
                </ul>
              </section>

              {/* Scheduling Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Scheduling and Cancellations</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  By booking a session, you acknowledge the cancellation terms:
                </p>
                <div className="space-y-4">
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                    <p className="text-green-700">
                      <strong>48+ Hours Notice:</strong> Cancel at least 48 hours in advance to avoid fees
                    </p>
                  </div>
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                    <p className="text-yellow-700">
                      <strong>Late Cancellations:</strong> Late cancellations or no-shows are charged the full session rate
                    </p>
                  </div>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <p className="text-blue-700">
                      <strong>Provider Delays:</strong> If a provider is 15+ minutes late, you may cancel and request a refund
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Emergency cancellation requests should be emailed to: <a href="mailto:support@myalo.ca" className="text-purple-600 hover:underline">support@myalo.ca</a>
                </p>
              </section>

              {/* Fees Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Fees and Payments</h2>
                <p className="text-gray-700 leading-relaxed">
                  Fees may vary by service and are listed in Canadian dollars. You authorize Myalo to charge your preferred payment method (credit/debit card, Apple Pay, PayPal, etc.) for all applicable fees. Fees are non-refundable unless otherwise stated.
                </p>
              </section>

              {/* Confidentiality Section */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Shield size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Confidentiality & Limits</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    All therapists and clinicians follow legal and professional confidentiality standards. Information may only be shared:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>With your written consent</li>
                    <li>If there's a risk of harm to yourself or others</li>
                    <li>In cases involving abuse or court-ordered disclosure</li>
                  </ul>
                </div>
              </section>

              {/* Disclaimers Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Disclaimers</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The platform and services are provided "as-is" without warranties of any kind. We make no guarantees about availability, accuracy, or effectiveness. You use the platform at your own risk.
                </p>
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                  <p className="text-yellow-800 font-medium">
                    To the fullest extent permitted by law, Myalo disclaims all responsibility for damages or losses—including but not limited to data loss, lost profits, or personal injury—arising from your use of our services.
                  </p>
                </div>
              </section>

              {/* Jurisdiction Section */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Jurisdiction</h2>
                <p className="text-gray-700 leading-relaxed">
                  This agreement is governed by the laws of the Province of Ontario and the federal laws of Canada. Any disputes will be handled exclusively by the courts in Ontario.
                </p>
              </section>

              {/* Contact Section */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Phone size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Questions or Concerns</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed">
                    If you have inquiries or require clarification on these terms, contact us at:
                  </p>
                  <div className="mt-4 bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">
                      📧 <a href="mailto:support@myalo.ca" className="text-purple-600 hover:underline font-medium">support@myalo.ca</a>
                    </p>
                  </div>
                </div>
              </section>

              {/* Download Option */}
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <p className="text-gray-600 mb-4">
                  Need a copy for your records?
                </p>
                <button onClick={() => window.print()} className="bg-logo-blue text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
                  Print or Save as PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default TermsPage;