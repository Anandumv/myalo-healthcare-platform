import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Shield, Lock, Eye, Database, Clock, Users } from 'lucide-react';

const PrivacyPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16">
      {/* Hero Section */}
      <AnimatedSection className="bg-logo-gradient py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="text-white" size={32} />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto">
            Your privacy and the security of your personal health information is our top priority
          </p>
        </div>
      </AnimatedSection>

      {/* Last Updated */}
      <AnimatedSection className="py-6 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center text-gray-600">
              <Clock size={16} className="mr-2" />
              <span className="text-sm">Effective Date: July 1, 2025</span>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Privacy Content */}
      <AnimatedSection className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-12">
              
              {/* Page Title */}
              <div className="text-center mb-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Privacy Policy</h1>
              </div>
              
              {/* Introduction */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed mb-4">
                  This policy outlines how Myalo Behavioral Health ("Myalo," "we," or "our company") collects, stores, utilizes, and discloses personal information, including health-related data, through our website (www.myalo.ca) and affiliated digital services. Your use of our platform confirms your acceptance of the principles outlined here.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For legal terms governing your use of our services, refer to our <a href="/terms" className="text-purple-600 hover:underline">Terms of Use</a>, which incorporate this privacy policy by reference. If you do not accept this policy, you should refrain from accessing or using our services.
                </p>
              </div>

              {/* Section 1 */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Database size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">1. Scope of Data Collection</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Myalo connects users with licensed Canadian clinicians via secure telehealth technologies to provide mental health assessments, prescriptions, and support services. Information collected may include, but is not limited to:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>Medical history and current health status</li>
                    <li>Lab and diagnostic data</li>
                    <li>Payment and billing information</li>
                    <li>Account profile details</li>
                  </ul>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    You may submit data via secure forms, consultations, or direct communication with our care team.
                  </p>
                </div>
              </section>

              {/* Section 2 */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Users size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">2. Purposes for Use</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    We use the information you provide to:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>Deliver clinical services and support</li>
                    <li>Confirm your identity and manage your account</li>
                    <li>Track service use and improve delivery quality</li>
                    <li>Analyze usage trends in an anonymized format</li>
                    <li>If agreed, send you health-related updates or offers</li>
                  </ul>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    Your personal health data is never used for marketing without your explicit permission.
                  </p>
                </div>
              </section>

              {/* Section 3 */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Eye size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">3. Information Disclosure</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Your data is shared strictly as needed and only with:
                  </p>
                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>Clinicians and administrative staff involved in your care</li>
                    <li>Partner health professionals (e.g., labs, pharmacies) with consent</li>
                    <li>Service providers for IT, hosting, or billing functions under strict confidentiality agreements</li>
                    <li>Legal authorities, only when required under law or in urgent safety situations</li>
                  </ul>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg mt-4">
                    <p className="text-blue-800 font-medium">
                      Myalo does not sell or rent personal information to any third party.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 4 */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">4. Digital Tracking and Cookies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When using our site, we may collect non-identifiable data such as:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>IP address, device and browser type</li>
                  <li>Access timestamps and crash diagnostics</li>
                  <li>Site usage patterns through cookies and analytics tools</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  This information helps improve platform functionality but does not identify users personally unless paired with account data.
                </p>
              </section>

              {/* Section 5 */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">5. Public and Third-Party Content</h2>
                <p className="text-gray-700 leading-relaxed">
                  Any content you post in public forums (if offered) may be visible to others. Links to third-party websites do not imply endorsement, and we are not responsible for how those sites manage your data.
                </p>
              </section>

              {/* Section 6 */}
              <section className="mb-8">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Lock size={16} className="text-purple-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">6. Security of Information</h2>
                </div>
                <div className="pl-11">
                  <p className="text-gray-700 leading-relaxed">
                    Myalo maintains industry-standard safeguards, including encrypted storage, secure user authentication, and controlled access, to prevent unauthorized use or disclosure of data. Our systems are compliant with relevant Canadian data privacy laws.
                  </p>
                </div>
              </section>

              {/* Section 7 */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">7. Access and Correction</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To review, correct, or request deletion of your information, contact <a href="mailto:support@myalo.ca" className="text-purple-600 hover:underline">support@myalo.ca</a>. Verification steps may be required. While we honor deletion requests where possible, legal or regulatory requirements may necessitate limited retention.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to use de-identified or aggregated data for service improvement, research, or educational purposes.
                </p>
              </section>

              {/* Section 8 */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">8. Consent and Withdrawal</h2>
                <p className="text-gray-700 leading-relaxed">
                  You may withdraw your consent for data collection or communications at any time by notifying us, except in cases where continued processing is required by law. Marketing emails can be unsubscribed via the footer link or by contacting support.
                </p>
              </section>

              {/* Section 9 */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">9. Changes to This Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may revise this Privacy Policy as our services evolve. Material updates will be posted clearly on the website. Continued use of our services following changes constitutes your agreement to the updated terms.
                </p>
              </section>

              {/* Section 10 */}
              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">10. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed">
                  Questions or concerns about your data or this policy can be directed to:
                </p>
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">
                    📧 <a href="mailto:support@myalo.ca" className="text-purple-600 hover:underline font-medium">support@myalo.ca</a>
                  </p>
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

export default PrivacyPage;