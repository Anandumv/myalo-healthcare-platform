import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import Button from '../../components/Button';
import { Brain, CheckCircle, Clock, Users, Stethoscope, ArrowRight, Phone } from 'lucide-react';

const ADHDScreeningPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white">
      {/* Hero Section */}
      <AnimatedSection className="bg-logo-blue py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Brain className="text-white" size={32} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                ADHD Screening & Treatment
              </h1>
              <p className="text-white/90 text-lg sm:text-xl mb-8 leading-relaxed">
                Get fast, accurate ADHD assessment and personalized treatment from Canadian-licensed physicians. Our AI-powered platform provides comprehensive evaluation and ongoing support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/screening">
                  <Button className="bg-white text-logo-blue hover:bg-gray-100 w-full sm:w-auto">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Start ADHD Assessment
                  </Button>
                </a>
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg" 
                alt="ADHD assessment and treatment"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-logo-blue/20 via-transparent to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* What is ADHD Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Understanding ADHD</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  Screening for ADHD relies on DSM-5-TR criteria, requiring symptoms of inattention and/or hyperactivity-impulsivity persisting for at least six months, inappropriate for developmental level, and impacting functioning. Tools like the ADHD Rating Scale-IV or Adult ADHD Self-Report Scale-v1.1 are used, alongside clinical interviews and collateral history from family or teachers to confirm childhood onset.
                </p>
                <p>
                  Myalo Behavioural Health employs validated measures like the Conners' Adult ADHD Rating Scales for comprehensive assessment, ensuring accurate diagnosis and personalized treatment planning.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-blue mb-3">Inattentive Type</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Difficulty focusing on tasks</li>
                  <li>• Easily distracted</li>
                  <li>• Forgetfulness in daily activities</li>
                  <li>• Trouble organizing tasks</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-red mb-3">Hyperactive Type</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Restlessness and fidgeting</li>
                  <li>• Difficulty sitting still</li>
                  <li>• Excessive talking</li>
                  <li>• Feeling "on the go"</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-purple mb-3">Combined Type</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Mix of inattentive symptoms</li>
                  <li>• Mix of hyperactive symptoms</li>
                  <li>• Most common presentation</li>
                  <li>• Varies by individual</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our ADHD Assessment Process */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Our ADHD Assessment Process</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our comprehensive ADHD evaluation combines AI-powered screening tools with expert clinical assessment to provide accurate diagnosis and personalized treatment plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">AI-Powered Screening</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete our comprehensive ADHD assessment questionnaire based on validated clinical tools and research.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-red rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Clinical Evaluation</h3>
              <p className="text-gray-600 leading-relaxed">
                Meet with a Canadian-licensed physician who specializes in ADHD for a thorough clinical assessment.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Personalized Treatment</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive a customized treatment plan including medication management and behavioral strategies.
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">ADHD Treatment Options</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  <strong>Benefits of Starting Treatment:</strong> Early intervention improves focus, productivity, and relationships, reducing risks of academic, occupational, or social impairment.
                </p>
                <p>
                  We offer evidence-based treatment approaches tailored to your specific needs and lifestyle, combining medication management with therapeutic support.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-blue">Medication Management</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Stimulants (e.g., methylphenidate) - first-line treatment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Non-stimulants (e.g., atomoxetine) for alternative treatment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Careful dosage optimization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Lifestyle changes including exercise support</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-purple">Behavioral Support</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>CBT addressing coping skills and organization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Time management and impulse control training</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Personalized organizational strategies</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Evidence-based wellness journey support</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Role of Myalo Team */}
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-logo-blue text-center">Your Myalo Care Team</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-logo-blue">Myalo Clinician</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our clinicians diagnose ADHD using DSM-5-TR criteria and prescribe medications, tailoring doses to minimize side effects while maximizing therapeutic benefits.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-logo-purple">Health Coach</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our health coaches provide CBT-based strategies, teaching time management and impulse control, guiding clients through their wellness journey with personalized support.
                  </p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-gray-600 italic">
                  Starting with Myalo ensures evidence-based care for lasting improvement in your ADHD management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Myalo for ADHD */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Why Choose Myalo for ADHD Care</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Clock className="text-logo-blue mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Fast Assessment</h3>
              <p className="text-gray-600 text-sm">Get evaluated within 24-48 hours</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Users className="text-logo-red mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Expert Physicians</h3>
              <p className="text-gray-600 text-sm">Canadian-licensed ADHD specialists</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Brain className="text-logo-purple mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">AI-Enhanced</h3>
              <p className="text-gray-600 text-sm">Advanced screening technology</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <CheckCircle className="text-green-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Ongoing Support</h3>
              <p className="text-gray-600 text-sm">Continuous care and monitoring</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white border-2 border-logo-blue rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Ready to Get Your ADHD Assessment?
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
              Take the first step towards better focus, organization, and quality of life. Our comprehensive ADHD assessment starts at just $99.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/screening">
                <Button className="bg-logo-blue text-white hover:bg-blue-600 w-full sm:w-auto">
                  <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                  Start ADHD Assessment
                </Button>
              </a>
              <Button variant="outline" className="border-logo-blue text-logo-blue hover:bg-blue-50">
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

export default ADHDScreeningPage;