import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import Button from '../../components/Button';
import { RotateCcw, CheckCircle, Clock, Users, Stethoscope, ArrowRight, Phone } from 'lucide-react';

const AddictionTreatmentPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-gray-800">
              <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mb-6">
                <RotateCcw className="text-green-600" size={32} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Addiction Treatment & Recovery Support
              </h1>
              <p className="text-gray-600 text-lg sm:text-xl mb-8 leading-relaxed">
                Compassionate, evidence-based addiction treatment from Canadian-licensed physicians. Get the support you need to overcome substance use disorders and build lasting recovery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/screening">
                  <Button className="bg-green-600 text-white hover:bg-green-700 w-full sm:w-auto">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Start Addiction Assessment
                  </Button>
                </a>
                <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                  <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg" 
                alt="Addiction recovery and support"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 via-transparent to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Understanding Addiction */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Understanding Addiction</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  Addiction is assessed using DSM-5-TR criteria for substance use disorders, evaluating impaired control, tolerance, and withdrawal. Screening tools like the NIDA-Modified ASSIST identify substance use severity.
                </p>
                <p>
                  Myalo clinicians gather detailed histories to guide treatment, ensuring comprehensive assessment and personalized recovery planning for lasting sobriety.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-green-50 p-6 rounded-xl">
                <h3 className="font-bold text-green-600 mb-3">Substance Use Disorders</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Alcohol use disorder</li>
                  <li>• Opioid addiction</li>
                  <li>• Cannabis dependence</li>
                  <li>• Stimulant addiction</li>
                  <li>• Prescription drug misuse</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-bold text-blue-600 mb-3">Warning Signs</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Loss of control over use</li>
                  <li>• Continued use despite problems</li>
                  <li>• Tolerance and withdrawal</li>
                  <li>• Neglecting responsibilities</li>
                  <li>• Failed attempts to quit</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-purple mb-3">Recovery Factors</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Professional treatment</li>
                  <li>• Strong support system</li>
                  <li>• Motivation for change</li>
                  <li>• Healthy coping skills</li>
                  <li>• Ongoing aftercare</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Treatment Approach */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Our Addiction Treatment Approach</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              We provide comprehensive, evidence-based addiction treatment that addresses the physical, psychological, and social aspects of substance use disorders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <RotateCcw className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Assessment & Evaluation</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive addiction screening using validated tools to assess severity and treatment needs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Medical Management</h3>
              <p className="text-gray-600 leading-relaxed">
                Medication-assisted treatment and medical supervision by addiction medicine specialists.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Recovery Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Ongoing counseling, relapse prevention, and connection to recovery resources.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Treatment Options */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Evidence-Based Treatment Options</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  <strong>Benefits of Starting Treatment:</strong> Treatment reduces health risks, restores functioning, and supports long-term sobriety and recovery.
                </p>
                <p>
                  We offer comprehensive, evidence-based treatment approaches proven effective for addiction recovery and sustained wellness.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-green-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-green-600">Medication-Assisted Treatment</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Medications (e.g., methadone for opioid use)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Supervised detoxification protocols</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Medical oversight and monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Comprehensive medical support</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-blue-600">Therapeutic Interventions</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>CBT and motivational interviewing</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Coping strategies and trigger management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Support groups and peer connections</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Structured recovery journey support</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Role of Myalo Team */}
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-green-600 text-center">Your Myalo Care Team</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-green-600">Myalo Clinician</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our clinicians prescribe medications and oversee detox, providing comprehensive medical supervision throughout your recovery process.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-blue-600">Health Coach</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our health coaches deliver CBT to build coping strategies, supporting clients' recovery journey with Myalo's structured care approach.
                  </p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-gray-600 italic">
                  Myalo's integrated approach ensures comprehensive support for lasting recovery and wellness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Recovery Support Services */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Recovery Support Services</h2>
              <p className="text-gray-600 text-lg">
                Comprehensive support to help you build and maintain lasting recovery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="font-bold mb-2">Peer Support</h3>
                <p className="text-gray-600 text-sm">Connect with others in recovery</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📚</span>
                </div>
                <h3 className="font-bold mb-2">Education</h3>
                <p className="text-gray-600 text-sm">Learn about addiction and recovery</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏠</span>
                </div>
                <h3 className="font-bold mb-2">Housing Support</h3>
                <p className="text-gray-600 text-sm">Sober living referrals</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💼</span>
                </div>
                <h3 className="font-bold mb-2">Vocational Support</h3>
                <p className="text-gray-600 text-sm">Employment and training resources</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Myalo */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Why Choose Myalo for Addiction Treatment</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Clock className="text-green-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Immediate Access</h3>
              <p className="text-gray-600 text-sm">Start treatment within 24-48 hours</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Users className="text-blue-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Specialized Team</h3>
              <p className="text-gray-600 text-sm">Addiction medicine specialists</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <RotateCcw className="text-logo-purple mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Comprehensive Care</h3>
              <p className="text-gray-600 text-sm">Medical and therapeutic support</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <CheckCircle className="text-green-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Evidence-Based</h3>
              <p className="text-gray-600 text-sm">Proven treatment methods</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white border-2 border-green-600 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Take the First Step Towards Recovery
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
              Recovery is possible. Our compassionate team is here to support you every step of the way. Start your journey to lasting recovery today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/screening">
                <Button className="bg-green-600 text-white hover:bg-green-700 w-full sm:w-auto">
                  <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                  Start Addiction Assessment
                </Button>
              </a>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                <Phone className="mr-2" size={20} />
                <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default AddictionTreatmentPage;