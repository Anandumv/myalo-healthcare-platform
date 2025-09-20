import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import Button from '../../components/Button';
import { Pill, CheckCircle, Clock, Users, Stethoscope, ArrowRight, Phone, AlertTriangle } from 'lucide-react';

const MedicationTaperingPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-gray-800">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mb-6">
                <Pill className="text-orange-500" size={32} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Safe Medication Tapering
              </h1>
              <p className="text-gray-600 text-lg sm:text-xl mb-8 leading-relaxed">
                Expert-guided tapering of antidepressants and benzodiazepines. Our Canadian-licensed physicians provide safe, gradual withdrawal protocols to minimize discomfort and ensure your safety.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/screening">
                  <Button className="bg-orange-500 text-white hover:bg-orange-600 w-full sm:w-auto">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Start Tapering Assessment
                  </Button>
                </a>
                <Button variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50">
                  <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg" 
                alt="Safe medication tapering support"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 via-transparent to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Understanding Medication Tapering */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Understanding Medication Tapering</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  Tapering involves gradually reducing medication doses to minimize withdrawal, guided by clinical protocols. Myalo clinicians assess patient stability using DSM-5-TR symptom measures to determine readiness for safe discontinuation.
                </p>
                <p>
                  <strong>Benefits of Starting Treatment:</strong> Tapering prevents withdrawal symptoms and supports safe discontinuation under expert medical supervision.
                </p>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg mb-12">
              <div className="flex items-start">
                <AlertTriangle className="text-yellow-600 mr-3 mt-1 flex-shrink-0" size={20} />
                <div>
                  <h3 className="font-bold text-yellow-800 mb-2">Important Safety Notice</h3>
                  <p className="text-yellow-700">
                    Never stop psychiatric medications abruptly without medical supervision. Sudden discontinuation can cause dangerous withdrawal symptoms and potentially life-threatening complications.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-orange-50 p-8 rounded-xl">
                <h3 className="font-bold text-orange-600 mb-4 text-xl">Antidepressant Tapering</h3>
                <ul className="text-gray-700 space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>SSRIs (Sertraline, Escitalopram, Fluoxetine)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>SNRIs (Venlafaxine, Duloxetine)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Tricyclic antidepressants</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Atypical antidepressants</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 p-8 rounded-xl">
                <h3 className="font-bold text-red-600 mb-4 text-xl">Benzodiazepine Tapering</h3>
                <ul className="text-gray-700 space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="text-red-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Lorazepam (Ativan)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-red-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Alprazolam (Xanax)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-red-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Clonazepam (Klonopin)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-red-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Diazepam (Valium)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Tapering Process */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Our Safe Tapering Process</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our medically supervised tapering process is designed to minimize withdrawal symptoms while ensuring your safety throughout the discontinuation process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-lg font-bold mb-4">Assessment</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Comprehensive evaluation of your current medications, dosages, and medical history.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-lg font-bold mb-4">Custom Plan</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Personalized tapering schedule based on your specific medication and individual needs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-lg font-bold mb-4">Monitoring</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Regular check-ins and symptom monitoring throughout the tapering process.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ongoing support and adjustments to ensure comfort and safety.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Withdrawal Symptoms Management */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Managing Withdrawal Symptoms</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  <strong>Treatment Options:</strong> Gradual dose reduction with CBT to manage symptoms and comprehensive monitoring to prevent relapse.
                </p>
                <p>
                  We help you manage and minimize withdrawal symptoms through careful monitoring and evidence-based supportive interventions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-orange-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-orange-600">Common Withdrawal Symptoms</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Brain zaps or electric shock sensations</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Dizziness and balance problems</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Flu-like symptoms</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Mood changes and irritability</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-orange-600 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Sleep disturbances</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-blue">Symptom Management</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Gradual dose reduction protocols</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Supportive medications when needed</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Nutritional and lifestyle support</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Stress management techniques</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>24/7 crisis support access</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Role of Myalo Team */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-6 text-orange-600 text-center">Your Myalo Care Team</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-3 text-orange-600">Myalo Clinician</h4>
                <p className="text-gray-700 leading-relaxed">
                  Our clinicians adjust doses based on symptom monitoring, ensuring safe and effective tapering protocols tailored to your individual needs.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-3 text-red-600">Health Coach</h4>
                <p className="text-gray-700 leading-relaxed">
                  Our health coaches provide CBT to address emotional challenges, ensuring a smooth wellness journey with Myalo's comprehensive support.
                </p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <p className="text-gray-600 italic">
                Myalo's expert-guided approach ensures your safety and comfort throughout the medication discontinuation process.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Tapering Timeline */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Typical Tapering Timelines</h2>
              <p className="text-gray-600 text-lg">
                Tapering schedules vary based on medication type, dosage, and individual factors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="font-bold text-orange-600 mb-4 text-xl">Antidepressant Tapering</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="font-medium">Short-acting SSRIs</span>
                    <span className="text-orange-600 font-bold">2-6 weeks</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="font-medium">Long-acting SSRIs</span>
                    <span className="text-orange-600 font-bold">4-8 weeks</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                    <span className="font-medium">SNRIs</span>
                    <span className="text-orange-600 font-bold">6-12 weeks</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="font-bold text-red-600 mb-4 text-xl">Benzodiazepine Tapering</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-medium">Short-term use</span>
                    <span className="text-red-600 font-bold">2-4 weeks</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-medium">Long-term use</span>
                    <span className="text-red-600 font-bold">3-6 months</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span className="font-medium">High-dose/long-term</span>
                    <span className="text-red-600 font-bold">6-12 months</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Myalo */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Why Choose Myalo for Medication Tapering</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Stethoscope className="text-orange-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Medical Expertise</h3>
              <p className="text-gray-600 text-sm">Specialized tapering protocols</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Clock className="text-red-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Gradual Process</h3>
              <p className="text-gray-600 text-sm">Safe, slow reduction schedules</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Users className="text-logo-blue mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Ongoing Support</h3>
              <p className="text-gray-600 text-sm">Regular monitoring and adjustments</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <CheckCircle className="text-green-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Proven Safe</h3>
              <p className="text-gray-600 text-sm">Evidence-based protocols</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white border-2 border-orange-500 rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Ready to Safely Taper Your Medications?
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
              Don't attempt to stop psychiatric medications on your own. Our expert-guided tapering process ensures your safety and comfort throughout the discontinuation process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/screening">
                <Button className="bg-orange-500 text-white hover:bg-orange-600 w-full sm:w-auto">
                  <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                  Start Tapering Assessment
                </Button>
              </a>
              <Button variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-50">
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

export default MedicationTaperingPage;