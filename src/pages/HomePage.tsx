import React from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import AnimatedSection from '../components/AnimatedSection';
import ProcessStep from '../components/ProcessStep';
import TestimonialCard from '../components/TestimonialCard';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import SupportTab from '../components/SupportTab';
import { 
  Brain, 
  Clock, 
  Stethoscope,
  Zap,
  Users,
  Smartphone,
  HeartPulse, 
  Phone, 
  Sparkles,
  FileCheck,
  Timer,
  CheckCircle2,
  Star,
  Shield,
  Rocket,
  ArrowRight
} from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <section className="min-h-screen pt-32 pb-20 relative bg-white overflow-hidden">
        {/* Dynamic Background Elements */}
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center min-h-[80vh]">
            <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center px-4 py-2 glass-effect border border-blue-200 rounded-full text-logo-blue font-semibold text-sm sm:text-base floating-element">
                <svg 
                  width="20" 
                  height="20"
                  viewBox="0 0 1578.5 272.9" 
                  className="mr-2"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <style>
                      {`.cls-1{fill:#4169e1;}.cls-2{fill:#ff0000;}.cls-3{fill:#9e00b5;}`}
                    </style>
                  </defs>
                  <path className="cls-1" d="M582.7,262.77q0,3.66-1.69,5.2c-1.12,1-2.91,1.55-5.34,1.55h-25.6q-3.66,0-5.21-1.55t-1.54-5.2V79.9q0-10.12,6.18-10.13a8.63,8.63,0,0,1,5.07,1.83A39.39,39.39,0,0,1,561,78.21l79.9,90.59,79-90.59a78.25,78.25,0,0,1,6.76-6.61,7.43,7.43,0,0,1,4.78-1.83,5,5,0,0,1,4.78,2.53q1.41,2.53,1.41,7.6V262.77q0,3.66-1.55,5.2T731,269.52h-25.6q-3.66,0-5.34-1.55t-1.69-5.2V156.7l-47.55,56.55a44.4,44.4,0,0,1-6,6.05,7.33,7.33,0,0,1-4.36,1.55,7.61,7.61,0,0,1-4.23-1.55,32.57,32.57,0,0,1-5.9-6.05L582.7,156.7Z"/>
                  <path className="cls-1" d="M896.11,79.9q2.8-4.5,5.06-5.91c1.5-.93,3.94-1.41,7.31-1.41h27.86q5.34,0,5.34,3.38a8.11,8.11,0,0,1-1.4,4.22L870.79,196.09v66.68c0,2.44-.57,4.17-1.69,5.2s-2.91,1.55-5.35,1.55h-25.6q-3.66,0-5.2-1.55c-1-1-1.55-2.76-1.55-5.2V197.5L761.07,80.18A8,8,0,0,1,759.66,76c0-2.25,1.87-3.38,5.63-3.38h29c3.19,0,5.58.48,7.18,1.41s3.32,2.91,5.2,5.91l44.45,78.21Z"/>
                  <path className="cls-1" d="M965.6,260.8q-2.54,5.34-5.07,7t-7.59,1.69h-25q-6.2,0-6.19-3.94a15.06,15.06,0,0,1,1.4-4.78l87.5-178.65q3.93-8.45,6.47-11.25a7.46,7.46,0,0,1,5.63-2.82,6.67,6.67,0,0,1,5.34,2.82q2.25,2.8,6.47,11.25l88.06,178.65a14.88,14.88,0,0,1,1.41,4.78c0,2.63-2.07,3.94-6.19,3.94h-26.73q-4.78,0-7.31-1.69t-5.07-7L1021.86,141Z"/>
                  <path className="cls-1" d="M1186.16,232.1a3.9,3.9,0,0,0,2.82.84h77.36c2.44,0,4.17.52,5.21,1.55s1.54,2.77,1.54,5.21v23.07c0,2.44-.52,4.17-1.54,5.2s-2.77,1.55-5.21,1.55H1152.68q-3.66,0-5.2-1.55c-1-1-1.55-2.76-1.55-5.2V79.34c0-2.44.51-4.18,1.55-5.21s2.76-1.55,5.2-1.55h25.6q3.66,0,5.35,1.55c1.12,1,1.69,2.77,1.69,5.21v150A3.88,3.88,0,0,0,1186.16,232.1Z"/>
                  <path className="cls-1" d="M1487,118.58a94.66,94.66,0,0,0-37-36.28q-23.6-13.06-53.16-13.11t-53.17,13.25a96.1,96.1,0,0,0-37.12,36.72q-13.54,23.49-13.53,52.72,0,29,13.36,52.08a94.61,94.61,0,0,0,36.88,36q23.45,12.92,52.72,12.94,29.84,0,53.61-13.08a95.35,95.35,0,0,0,37.26-36.44q13.54-23.35,13.52-52.62Q1500.41,141.78,1487,118.58Zm-35.86,86.23a60.22,60.22,0,0,1-22.93,23.2,62.94,62.94,0,0,1-31.91,8.31,62,62,0,0,1-31.95-8.31A59.48,59.48,0,0,1,1342,205q-8.13-14.76-8.14-33.62c0-12.73,2.75-24.11,8.27-34.05a60.38,60.38,0,0,1,22.52-23.2,62.25,62.25,0,0,1,31.94-8.31,63.79,63.79,0,0,1,31.92,8.18,58.3,58.3,0,0,1,22.78,23.19q8.33,15.08,8.31,34.19A67,67,0,0,1,1451.17,204.81Z"/>
                  <path className="cls-2" d="M1445.55,17.44c0,1.88-1.32,3.57-3.94,5.07l-48.95,32.07a15.8,15.8,0,0,1-3.24,1.69,8.13,8.13,0,0,1-2.67.56,6,6,0,0,1-2.39-.56,24.93,24.93,0,0,1-2.67-1.41l-9.57-7.59c-1.88-1.69-2.81-3.19-2.81-4.51,0-1.68.93-3.18,2.81-4.5L1417.7,2.81c2.43-1.87,4.5-2.81,6.18-2.81s3.85,1,6.48,3.09l12.09,9.29C1444.51,14.26,1445.55,15.94,1445.55,17.44Z"/>
                  <path className="cls-1" d="M365.14,169.64c0-29.49,22.69-52.72,53.3-52.72a51.28,51.28,0,0,1,52,48.6c2.47,34.73-26.11,61.24-60.64,56.25C383.69,218,365.14,196.82,365.14,169.64Z"/>
                  <path className="cls-2" d="M182.57,169.64c0-29.49,22.69-52.72,53.3-52.72a51.28,51.28,0,0,1,52,48.6c2.47,34.73-26.11,61.24-60.64,56.25C201.12,218,182.57,196.82,182.57,169.64Z"/>
                  <path className="cls-3" d="M0,169.64c0-29.49,22.69-52.72,53.3-52.72a51.3,51.3,0,0,1,52,48.6c2.46,34.73-26.12,61.24-60.64,56.25C18.55,218,0,196.82,0,169.64Z"/>
                  <path className="cls-1" d="M1523.16,245.26c0-15.45,11.88-27.64,27.94-27.64,15.75,0,27.4,12.19,27.4,27.64,0,15.75-11.6,27.64-27.4,27.64C1535,272.9,1523.16,261,1523.16,245.26Z"/>
                </svg>
                HIPAA and PHIPA-compliant AI platform
              </div>
              
              <h1 className="mobile-heading font-bold leading-tight mb-6 slide-in-up">
                <span className="block text-gray-800">Welcome to</span>
                <span className="block gradient-text">Myalo</span>
                <span className="block text-gray-700 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">Behavioural Health</span>
              </h1>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6 gradient-text slide-in-up" style={{ animationDelay: '0.2s' }}>
                Innovative. Rapid. Personalized.
              </h2>
              
              <p className="text-gray-600 mobile-text mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed slide-in-up" style={{ animationDelay: '0.4s' }}>
                <span className="sr-only">Myalo Behavioural Health offers:</span>
              </p>
              
              <ul className="text-gray-700 mobile-text mb-8 max-w-2xl mx-auto lg:mx-0 space-y-3 slide-in-up" style={{ animationDelay: '0.6s' }}>
                <li className="flex items-start">
                  <CheckCircle2 className="text-logo-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>Fast, compassionate mental health care</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-logo-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>HIPAA and PHIPA-compliant AI platform</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-logo-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>Same-day prescriptions: ADHD, Depression, Anxiety, Addiction</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-logo-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>Board certified, Canadian-licensed doctors</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="text-logo-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>Expert tapering plans: Antidepressants & Benzos</span>
                </li>
              </ul>
              
              <div className="mb-8 slide-in-up" style={{ animationDelay: '0.8s' }}>
                <p className="text-lg text-gray-700 mb-4">
                  Call <span className="text-logo-red font-bold text-xl">1-888-251-4488</span> to begin your health screening today.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start slide-in-up" style={{ animationDelay: '1s' }}>
                <a href="/screening" className="w-full sm:w-auto">
                  <Button size="xl" className="w-full group mobile-button">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Get Started
                  </Button>
                </a>
                <button onClick={() => {
                  const element = document.getElementById('mission');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }} className="w-full sm:w-auto">
                  <Button variant="outline" size="xl" className="w-full mobile-button">
                    Learn More
                  </Button>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 space-y-6 slide-in-up" style={{ animationDelay: '1.2s' }}>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mobile-text text-gray-600">
                  <div className="flex items-center">
                    <Shield className="mr-2 text-logo-blue" size={16} />
                    <span>PHIPA Compliant</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-2 text-green-500" size={16} />
                    <span>Licensed Physicians</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="mr-2 text-yellow-500" size={16} />
                    <span>AI-Powered</span>
                  </div>
                </div>
                
                {/* Trust Badges Row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 lg:gap-8">
                  {/* LegitScript Badge */}
                  <div className="corporate-card p-3 interactive-hover">
                    <img 
                      src="/image.png" 
                      alt="LegitScript Certified" 
                      className="h-28 w-auto"
                    />
                  </div>
                  
                  {/* Trustpilot Badge */}
                  <div className="corporate-card p-4 interactive-hover">
                    <div className="text-center">
                      <div className="mb-2">
                        <svg width="138" height="35" viewBox="0 0 80 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto">
                          <path d="M0 0h80v20H0z" fill="#00B67A"/>
                          <path d="M16 2l2.5 5h5.5l-4.5 3.5 1.5 5.5L16 13l-4.5 3-1.5-5.5L5.5 7h5.5L16 2z" fill="#fff"/>
                          <text x="25" y="14" fill="white" fontSize="9" fontFamily="Arial, sans-serif" fontWeight="bold">Trustpilot</text>
                        </svg>
                      </div>
                      <div className="flex items-center justify-center mb-1">
                        <span className="font-bold text-gray-800 text-xl mr-2">4.8</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current hover:scale-110 transition-transform duration-300" />
                          ))}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">Trustpilot Reviews</div>
                    </div>
                  </div>
                  
                  {/* Google Reviews Badge */}
                  <div className="corporate-card p-4 interactive-hover">
                    <div className="text-center">
                      <div className="mb-2">
                        <svg width="37" height="37" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                      </div>
                      <div className="flex items-center justify-center mb-1">
                        <span className="font-bold text-gray-800 text-xl mr-2">4.9</span>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current hover:scale-110 transition-transform duration-300" />
                          ))}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">Google Reviews</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative w-full max-w-lg">
                <div className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700 group interactive-hover">
                  <img 
                    src="https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg" 
                    alt="Professional physician in modern office"
                    className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                  
                  {/* Floating Stats */}
                  <div className="absolute top-6 right-6 glass-effect rounded-2xl p-4 shadow-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-text">24h</div>
                      <div className="text-xs text-gray-600">Fast Access</div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-6 left-6 glass-effect rounded-2xl p-4 shadow-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold gradient-text">$99</div>
                      <div className="text-xs text-gray-600">Assessment</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <AnimatedSection id="mission" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-logo-purple">Our Mission</h2>
            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
              In a world where every minute counts, we believe mental wellness should never wait. Our mission is to provide immediate, AI-driven behavioral health screenings that connect you to the right specialists and treatments—often within 24 hours. At Myalo Behavioural Health, we're here to empower you to thrive, even in the busiest of lives.
            </p>
          </div>
          
          <div className="relative py-12">
            <div className="hidden md:block absolute left-1/2 h-full w-px bg-logo-blue transform -translate-x-1/2 opacity-30"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row items-center mb-16 lg:mb-20">
                <div className="lg:w-1/2 mb-8 lg:mb-0 lg:pr-12">
                  <div className="bg-white p-8 sm:p-10 relative rounded-2xl shadow-lg border border-gray-100">
                    <div className="absolute top-0 right-0 bg-logo-red text-white font-bold rounded-bl-2xl rounded-tr-2xl py-3 px-6 text-sm sm:text-base shadow-lg">
                      Our Vision
                    </div>
                    <div className="mt-8">
                      <p className="text-gray-700 leading-relaxed text-base sm:text-lg font-medium">
                        We envision a world where behavioral health care is as accessible as physical health care—where getting help for ADHD, anxiety, or depression is simple, fast, and stigma-free. Through our innovative AI-powered platform, we're making that vision a reality.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 lg:pl-12">
                  <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-gray-100">
                    <h3 className="text-xl sm:text-2xl font-bold mb-6 text-logo-blue">Our Approach</h3>
                    <div className="space-y-4">
                      {[
                        "Leveraging cutting-edge AI to deliver precise behavioral health assessments",
                        "Connecting patients with specialists in record time",
                        "Providing personalized treatment plans tailored to individual needs",
                        "Making mental wellness accessible for busy professionals"
                      ].map((item, index) => (
                        <div key={index} className="flex items-start group">
                          <div className="bg-logo-purple rounded-full p-1 mr-4 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                            <CheckCircle2 className="text-white" size={16} />
                          </div>
                          <p className="text-gray-700 text-sm sm:text-base font-medium group-hover:text-gray-900 transition-colors duration-300">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* How We Work Section */}
      <AnimatedSection id="how-we-work" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-logo-purple">How We Work</h2>
            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
              Our streamlined process is designed to get you the help you need without unnecessary delays. We've reimagined behavioral healthcare to be efficient, effective, and tailored to your needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 max-w-6xl mx-auto">
            <ProcessStep 
              number={1}
              title="Instant Access"
              description="Click Get Started or begin with a FREE quick over-the-phone screening using our advanced AI agent. Call 1-888-251-4488 to begin. Our streamlined process guides you through a confidential behavioral health assessment in minutes."
              icon={<Phone size={28} />}
            />
            
            <ProcessStep 
              number={2}
              title="Expert Clinical Screenings"
              description="Our clinical team evaluates screenings for ADHD, Depression, Anxiety, Addiction, and medication tapering with a high level of precision. We blend innovative technology with expert insights to ensure accurate diagnostics."
              icon={<FileCheck size={28} />}
            />
            
            <ProcessStep 
              number={3}
              title="Rapid Treatment Initiation"
              description="If treatment is needed, we expedite access to pharmacological options and tailored care strategies. With most services available within 24 hours, your mental health is our priority."
              icon={<Timer size={28} />}
            />
          </div>
        </div>
      </AnimatedSection>

      {/* Pricing Section */}
      <PricingSection />

      {/* Why Choose Section */}
      <AnimatedSection id="why-choose" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-logo-purple">Why Choose Myalo</h2>
            <p className="text-gray-600 text-lg sm:text-xl leading-relaxed">
              Our unique approach combines cutting-edge technology with compassionate care to provide you with the best possible experience and outcomes.
            </p>
          </div>
          
          <div className="corporate-grid corporate-grid-3 mb-20">
            <Card 
              icon={<Sparkles size={32} />}
              title="Modern & Efficient"
              description="We integrate state-of-the-art AI with seasoned clinical expertise to deliver behavioral health solutions that match your fast-paced lifestyle."
            />
            
            <Card 
              icon={<Users size={32} />}
              title="Trusted Specialists"
              description="Our network of experienced behavioral health professionals is dedicated to providing compassionate care and effective treatment, ensuring you're never alone."
            />
            
            <Card 
              icon={<Smartphone size={32} />}
              title="Accessible Care"
              description="Whether you're managing a hectic work schedule or juggling life demands, our streamlined digital platform offers the flexibility and convenience you need."
            />
          </div>
          
          <div className="corporate-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16 bg-gradient-to-br from-white to-gray-50">
                <h3 className="text-2xl sm:text-3xl font-bold mb-6 gradient-text">Our Commitment to Excellence</h3>
                <p className="text-gray-700 mb-8 leading-relaxed mobile-text">
                  At Myalo, we're committed to delivering the highest quality care through AI-powered behavioral health. Our innovative approach combines the precision of AI with the human touch of experienced board-certified Canadian physicians.
                </p>
                <div className="corporate-grid corporate-grid-2 mb-8">
                  {[
                    { icon: Clock, text: "24-hour access", color: "text-logo-blue" },
                    { icon: Brain, text: "AI-powered", color: "text-logo-red" },
                    { icon: Stethoscope, text: "Expert clinicians", color: "text-logo-blue" },
                    { icon: HeartPulse, text: "Personalized care", color: "text-logo-red" }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center group">
                      <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-3 rounded-full mr-4 flex-shrink-0 group-hover:from-logo-blue/10 group-hover:to-logo-purple/10 transition-all duration-500 floating-element">
                        <item.icon className={item.color} size={20} />
                      </div>
                      <span className="text-gray-700 mobile-text font-medium group-hover:gradient-text transition-all duration-300">{item.text}</span>
                    </div>
                  ))}
                </div>
                <Button size="lg">
                  Learn More
                </Button>
              </div>
              <div className="hidden lg:block relative bg-gradient-to-br from-gray-50 to-white">
                <div className="h-full flex items-center justify-center p-8">
                  <div className="w-48 h-48 rounded-full flex items-center justify-center bg-gradient-to-br from-logo-blue/10 to-logo-purple/10 shadow-2xl floating-element pulse-glow">
                    <Zap size={80} className="gradient-text" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-logo-purple">What Our Clients Say</h2>
            <p className="text-gray-600 text-lg sm:text-xl">
              Hear from people whose lives have been transformed by our approach to behavioral health care.
            </p>
          </div>
          
          <div className="corporate-grid corporate-grid-3 max-w-7xl mx-auto">
            <TestimonialCard 
              content="Myalo's AI assessment was surprisingly intuitive. Within minutes, I was connected with a specialist who helped me understand my ADHD symptoms. The entire process was seamless."
              author="Sarah J."
              position="Marketing Executive"
              imageSrc="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
            />
            
            <TestimonialCard 
              content="As someone with a hectic schedule, I appreciate how Myalo values my time. Their rapid response approach meant I could start addressing my anxiety without taking weeks off work."
              author="Michael T."
              position="Software Engineer"
              imageSrc="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
            />
            
            <TestimonialCard 
              content="I was skeptical about AI in healthcare, but Myalo proved me wrong. Their blend of technology and human expertise provided me with a level of care I hadn't experienced before."
              author="Elena R."
              position="Legal Consultant"
              imageSrc="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* Blog Signup Section */}
      <AnimatedSection className="py-16 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="corporate-card p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">
                    📚 Stay Informed with Our Mental Health Blog
                  </h2>
                  <p className="text-gray-600 mobile-text mb-6 leading-relaxed">
                    Get expert insights on ADHD, Depression, Anxiety, Addiction treatment, and the latest in AI-powered healthcare. Join thousands of readers who trust our evidence-based content.
                  </p>
                  <div className="corporate-grid corporate-grid-2 mb-6">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-logo-blue/10 to-logo-purple/10 rounded-full flex items-center justify-center mr-3">
                        <span className="text-logo-blue text-sm">📖</span>
                      </div>
                      <span className="text-sm text-gray-700">Expert Articles</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-logo-red/10 to-logo-blue/10 rounded-full flex items-center justify-center mr-3">
                        <span className="text-logo-red text-sm">🔬</span>
                      </div>
                      <span className="text-sm text-gray-700">Latest Research</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-logo-purple/10 to-logo-red/10 rounded-full flex items-center justify-center mr-3">
                        <span className="text-logo-purple text-sm">💡</span>
                      </div>
                      <span className="text-sm text-gray-700">Practical Tips</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-600/10 to-logo-blue/10 rounded-full flex items-center justify-center mr-3">
                        <span className="text-green-600 text-sm">📅</span>
                      </div>
                      <span className="text-sm text-gray-700">Weekly Updates</span>
                    </div>
                  </div>
                  <a href="/blog" className="inline-block">
                    <Button variant="outline" className="border-logo-purple text-logo-purple hover:bg-purple-50">
                      Read Our Blog
                    </Button>
                  </a>
                </div>
                
                <div className="glass-effect rounded-xl p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-bold mb-4 text-center">Subscribe to Our Blog</h3>
                  <form className="space-y-4">
                    <div>
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-logo-purple focus:border-transparent mobile-text transition-all duration-300 hover:shadow-lg"
                      />
                    </div>
                    <Button type="submit" className="w-full justify-center bg-logo-purple text-white hover:bg-purple-600 mobile-button">
                      Subscribe Now
                    </Button>
                  </form>
                  <div className="mt-4 text-center">
                    <p className="text-xs text-gray-500">
                      ✓ No spam • ✓ Unsubscribe anytime • ✓ Weekly insights
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection id="contact" className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <h2 className="mobile-heading font-bold mb-6 gradient-text">Take the First Step</h2>
              <p className="text-gray-600 mobile-text mb-8 leading-relaxed">
                Your mental wellness is just a phone call away. Embrace a future where high-quality behavioral health care is at your fingertips. Contact us today to start your personalized screening and discover a faster path to a healthier, more balanced life.
              </p>
              
              <div className="corporate-card p-6 sm:p-8 mb-8">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-logo-blue to-logo-purple p-4 rounded-2xl mr-4 flex-shrink-0 floating-element pulse-glow">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg sm:text-xl gradient-text">Call Us</h3>
                    <p className="gradient-text font-bold text-xl sm:text-2xl">1-888-251-4488</p>
                  </div>
                </div>
                <p className="text-gray-600 mobile-text">
                  Our phone lines are open Monday through Friday, 8am-8pm ET. Schedule your initial AI-powered assessment in just minutes.
                </p>
              </div>
              
              <div className="corporate-card p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold mb-4 gradient-text">Myalo Behavioural Health</h3>
                <p className="text-gray-600 mb-6 mobile-text">
                  Where Innovation Meets Compassion. Fast-track your journey to mental wellness with AI-powered care.
                </p>
                <Button size="lg" className="w-full sm:w-auto mobile-button">
                  <Rocket className="mr-2" size={20} />
                  Get Started Today
                </Button>
              </div>
            </div>
            
            <div className="corporate-card p-8 sm:p-10">
              <h3 className="text-lg sm:text-xl font-bold mb-8 gradient-text">Contact Us</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-3" htmlFor="first-name">
                      First Name
                    </label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-logo-blue focus:border-transparent mobile-text transition-all duration-300 hover:shadow-lg" 
                      id="first-name" 
                      type="text" 
                      placeholder="Enter your first name" 
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-semibold mb-3" htmlFor="last-name">
                      Last Name
                    </label>
                    <input 
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-logo-blue focus:border-transparent mobile-text transition-all duration-300 hover:shadow-lg" 
                      id="last-name" 
                      type="text" 
                      placeholder="Enter your last name" 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-3" htmlFor="email">
                    Email
                  </label>
                  <input 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-logo-blue focus:border-transparent mobile-text transition-all duration-300 hover:shadow-lg" 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email" 
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-3" htmlFor="phone">
                    Phone
                  </label>
                  <input 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-logo-blue focus:border-transparent mobile-text transition-all duration-300 hover:shadow-lg" 
                    id="phone" 
                    type="tel" 
                    placeholder="Enter your phone number" 
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 text-sm font-semibold mb-3" htmlFor="message">
                    Message
                  </label>
                  <textarea 
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-logo-blue focus:border-transparent mobile-text transition-all duration-300 resize-none hover:shadow-lg" 
                    id="message" 
                    rows={4} 
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                
                <div className="flex items-start">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="mt-1 mr-3 h-5 w-5 text-logo-blue focus:ring-logo-blue border-gray-300 rounded transition-all duration-300"
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    I consent to being contacted by Myalo Behavioural Health regarding my inquiry.
                  </label>
                </div>
                
                <Button type="submit" size="lg" className="w-full mobile-button">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default HomePage;