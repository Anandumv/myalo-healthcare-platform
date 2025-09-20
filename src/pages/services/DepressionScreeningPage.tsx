import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import Button from '../../components/Button';
import { Heart, CheckCircle, Clock, Users, Stethoscope, ArrowRight, Phone } from 'lucide-react';

const DepressionScreeningPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-gray-800">
              <div className="w-16 h-16 bg-logo-red/20 rounded-full flex items-center justify-center mb-6">
                <Heart className="text-logo-red" size={32} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Depression Screening & Treatment
              </h1>
              <p className="text-gray-600 text-lg sm:text-xl mb-8 leading-relaxed">
                Professional depression assessment and evidence-based treatment from Canadian-licensed physicians. Get the support you need to reclaim your mental wellness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/screening">
                  <Button className="bg-logo-red text-white hover:bg-red-600 w-full sm:w-auto">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Start Depression Assessment
                  </Button>
                </a>
                <Button variant="outline" className="border-logo-red text-logo-red hover:bg-red-50">
                  <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3807738/pexels-photo-3807738.jpeg" 
                alt="Depression treatment and support"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 via-transparent to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Understanding Depression */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Understanding Depression</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  Depression screening uses DSM-5-TR criteria, identifying persistent sadness, loss of interest, and symptoms like sleep or appetite changes for at least two weeks. Tools like the Patient Health Questionnaire-9 (PHQ-9) or PROMIS Depression Short Form assess severity.
                </p>
                <p>
                  Myalo clinicians conduct comprehensive interviews and use validated self-report scales to evaluate symptoms and functional impairment, ensuring accurate diagnosis and personalized treatment planning.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-red-50 p-8 rounded-xl">
                <h3 className="font-bold text-logo-red mb-4 text-xl">Common Symptoms</h3>
                <ul className="text-gray-700 space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Persistent sadness or low mood</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Loss of interest in activities</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Fatigue and low energy</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Changes in sleep patterns</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Difficulty concentrating</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 p-8 rounded-xl">
                <h3 className="font-bold text-logo-purple mb-4 text-xl">Types of Depression</h3>
                <ul className="text-gray-700 space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Major Depressive Disorder</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Persistent Depressive Disorder</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Seasonal Affective Disorder</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Postpartum Depression</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Bipolar Depression</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Depression Assessment Process */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Our Depression Assessment Process</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our comprehensive evaluation uses validated screening tools and clinical expertise to provide accurate diagnosis and effective treatment planning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-red rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Clinical Screening</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete validated depression questionnaires including PHQ-9 and other evidence-based assessment tools.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Professional Evaluation</h3>
              <p className="text-gray-600 leading-relaxed">
                Meet with a licensed physician who specializes in mood disorders for comprehensive clinical assessment.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Treatment Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive a personalized treatment plan combining medication management and therapeutic support.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Treatment Approaches */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Evidence-Based Treatment Approaches</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  <strong>Benefits of Starting Treatment:</strong> Treatment alleviates debilitating symptoms, reduces suicide risk, and improves quality of life significantly.
                </p>
                <p>
                  We offer comprehensive, evidence-based treatment options proven effective for depression management and recovery.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-red-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-red">Medication Management</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>SSRIs (Sertraline, Escitalopram, Fluoxetine)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>SNRIs and bupropion for comprehensive care</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Individualized medication selection</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-red mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Side effect monitoring and optimization</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-purple">Therapeutic Support</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>CBT addressing negative thought patterns</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Thought reframing and resilience building</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Structured wellness journey guidance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Crisis support and safety planning</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Role of Myalo Team */}
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-logo-red text-center">Your Myalo Care Team</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-logo-red">Myalo Clinician</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our clinicians prescribe antidepressants and monitor side effects, ensuring individualized care tailored to your specific needs and response patterns.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-logo-purple">Health Coach</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our health coaches deliver CBT, helping clients reframe thoughts and build resilience, supporting their wellness journey with structured guidance.
                  </p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-gray-600 italic">
                  Myalo's integrated approach fosters recovery and long-term mental wellness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Myalo */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Why Choose Myalo for Depression Care</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Clock className="text-logo-red mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Rapid Access</h3>
              <p className="text-gray-600 text-sm">Get help within 24-48 hours</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Users className="text-logo-blue mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Specialized Care</h3>
              <p className="text-gray-600 text-sm">Depression-focused physicians</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Heart className="text-logo-purple mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Compassionate</h3>
              <p className="text-gray-600 text-sm">Empathetic, judgment-free care</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <CheckCircle className="text-green-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Proven Results</h3>
              <p className="text-gray-600 text-sm">Evidence-based treatments</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white border-2 border-logo-red rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Take the First Step Towards Recovery
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
              Depression is treatable, and you don't have to face it alone. Our comprehensive assessment and treatment starts at just $99.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/screening">
                <Button className="bg-logo-red text-white hover:bg-red-600 w-full sm:w-auto">
                  <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                  Start Depression Assessment
                </Button>
              </a>
              <Button variant="outline" className="border-logo-red text-logo-red hover:bg-red-50">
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

export default DepressionScreeningPage;