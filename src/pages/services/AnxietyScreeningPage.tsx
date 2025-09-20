import React from 'react';
import AnimatedSection from '../../components/AnimatedSection';
import Button from '../../components/Button';
import { Shield, CheckCircle, Clock, Users, Stethoscope, ArrowRight, Phone } from 'lucide-react';

const AnxietyScreeningPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-gray-800">
              <div className="w-16 h-16 bg-logo-purple/20 rounded-full flex items-center justify-center mb-6">
                <Shield className="text-logo-purple" size={32} />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Anxiety Screening & Treatment
              </h1>
              <p className="text-gray-600 text-lg sm:text-xl mb-8 leading-relaxed">
                Professional anxiety assessment and evidence-based treatment from Canadian-licensed physicians. Find relief from worry, panic, and anxiety symptoms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/screening">
                  <Button className="bg-logo-purple text-white hover:bg-purple-600 w-full sm:w-auto">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Start Anxiety Assessment
                  </Button>
                </a>
                <Button variant="outline" className="border-logo-purple text-logo-purple hover:bg-purple-50">
                  <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg" 
                alt="Anxiety treatment and support"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 via-transparent to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Understanding Anxiety */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Understanding Anxiety Disorders</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  DSM-5-TR defines anxiety disorders (e.g., generalized anxiety, social anxiety) by excessive worry or fear impacting daily life for six months. Screening tools like the PROMIS Anxiety Short Form or GAD-7 assess severity.
                </p>
                <p>
                  Myalo clinicians use these validated tools alongside clinical interviews to differentiate anxiety from other conditions, ensuring accurate diagnosis and effective treatment planning.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-purple-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-purple mb-3">Generalized Anxiety</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Excessive worry about daily activities</li>
                  <li>• Difficulty controlling worry</li>
                  <li>• Restlessness and tension</li>
                  <li>• Fatigue and concentration problems</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-blue mb-3">Panic Disorder</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Sudden panic attacks</li>
                  <li>• Racing heart and sweating</li>
                  <li>• Fear of losing control</li>
                  <li>• Avoidance of triggers</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-xl">
                <h3 className="font-bold text-logo-red mb-3">Social Anxiety</h3>
                <ul className="text-gray-700 space-y-2 text-sm">
                  <li>• Fear of social situations</li>
                  <li>• Worry about judgment</li>
                  <li>• Physical symptoms in social settings</li>
                  <li>• Avoidance of social activities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Our Anxiety Assessment Process */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Our Anxiety Assessment Process</h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our comprehensive anxiety evaluation uses validated screening tools and clinical expertise to identify the specific type of anxiety and develop effective treatment strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Anxiety Screening</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete validated anxiety questionnaires including GAD-7 and other specialized assessment tools.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Clinical Assessment</h3>
              <p className="text-gray-600 leading-relaxed">
                Meet with a licensed physician who specializes in anxiety disorders for thorough evaluation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-16 h-16 bg-logo-red rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">Treatment Strategy</h3>
              <p className="text-gray-600 leading-relaxed">
                Receive a personalized treatment plan combining medication and therapeutic interventions.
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Comprehensive Anxiety Treatment</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  <strong>Benefits of Starting Treatment:</strong> Early treatment reduces distress, improves coping mechanisms, and prevents chronicity of anxiety symptoms.
                </p>
                <p>
                  We offer evidence-based treatment approaches proven effective for various anxiety disorders, combining medication and therapeutic interventions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-purple-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-purple">Medication Options</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>SSRIs for long-term anxiety management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Benzodiazepines (short-term) and buspirone</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Careful monitoring and progress assessment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-purple mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Individualized medication selection</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-4 text-logo-blue">Therapeutic Approaches</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>CBT teaching anxiety management skills</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Exposure and relaxation techniques</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Mindfulness and stress management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-logo-blue mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>Empowerment and coping strategies</span>
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Role of Myalo Team */}
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-6 text-logo-purple text-center">Your Myalo Care Team</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-logo-purple">Myalo Clinician</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our clinicians prescribe medications and monitor progress, ensuring optimal treatment outcomes while managing any side effects effectively.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-logo-blue">Health Coach</h4>
                  <p className="text-gray-700 leading-relaxed">
                    Our health coaches provide CBT, focusing on exposure and relaxation techniques, empowering clients to manage anxiety effectively.
                  </p>
                </div>
              </div>
              <div className="mt-6 text-center">
                <p className="text-gray-600 italic">
                  Myalo's holistic support kickstarts your wellness journey toward anxiety-free living.
                </p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Anxiety Management Tools */}
      <AnimatedSection className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Anxiety Management Tools</h2>
              <p className="text-gray-600 text-lg">
                Learn practical techniques to manage anxiety symptoms and build resilience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🧘</span>
                </div>
                <h3 className="font-bold mb-2">Breathing Exercises</h3>
                <p className="text-gray-600 text-sm">Deep breathing techniques for immediate relief</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💭</span>
                </div>
                <h3 className="font-bold mb-2">Thought Challenging</h3>
                <p className="text-gray-600 text-sm">Identify and reframe anxious thoughts</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <h3 className="font-bold mb-2">Digital Tools</h3>
                <p className="text-gray-600 text-sm">Apps and resources for anxiety management</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏃</span>
                </div>
                <h3 className="font-bold mb-2">Lifestyle Changes</h3>
                <p className="text-gray-600 text-sm">Exercise, sleep, and nutrition for anxiety</p>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Why Choose Myalo */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-logo-purple">Why Choose Myalo for Anxiety Care</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Clock className="text-logo-purple mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Quick Relief</h3>
              <p className="text-gray-600 text-sm">Fast access to anxiety treatment</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Users className="text-logo-blue mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Expert Care</h3>
              <p className="text-gray-600 text-sm">Anxiety disorder specialists</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <Shield className="text-logo-red mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Safe Environment</h3>
              <p className="text-gray-600 text-sm">Judgment-free, supportive care</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <CheckCircle className="text-green-600 mx-auto mb-4" size={32} />
              <h3 className="font-bold mb-2">Proven Methods</h3>
              <p className="text-gray-600 text-sm">Evidence-based treatments</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white border-2 border-logo-purple rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Ready to Overcome Anxiety?
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
              Don't let anxiety control your life. Our comprehensive assessment and treatment can help you find relief and regain confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/screening">
                <Button className="bg-logo-purple text-white hover:bg-purple-600 w-full sm:w-auto">
                  <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                  Start Anxiety Assessment
                </Button>
              </a>
              <Button variant="outline" className="border-logo-purple text-logo-purple hover:bg-purple-50">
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

export default AnxietyScreeningPage;