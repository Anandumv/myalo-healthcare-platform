import React from 'react';
import Button from './Button';
import AnimatedSection from './AnimatedSection';
import { Check, Rocket } from 'lucide-react';

const PricingSection: React.FC = () => {
  return (
    <AnimatedSection id="pricing" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-logo-purple">Comprehensive Mental Health Care</h2>
          <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8">
            At Myalo Behavioural Health, we offer comprehensive care starting with an initial assessment, followed by ongoing monthly support:
          </p>
          <p className="text-base sm:text-lg font-medium text-logo-red mb-6">
            Start with a $99 assessment, then $79/month for ongoing care.
          </p>
          <div className="text-center">
            <a href="/pricing" className="inline-block">
              <Button>View Full Pricing Details</Button>
            </a>
          </div>
        </div>

        <div className="text-center mb-8 sm:mb-12">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Quick Overview</h3>
          <p className="text-gray-600 text-sm sm:text-base">Get started with our comprehensive assessment, then continue with ongoing monthly care.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {/* Initial Assessment */}
          <div className="corporate-card border-2 border-logo-blue p-6 sm:p-8 text-center">
            <h4 className="text-lg sm:text-xl font-bold mb-4">Initial Assessment</h4>
            <div className="mb-6">
              <span className="text-2xl sm:text-3xl font-bold gradient-text">$99</span>
              <span className="text-gray-600 mobile-text"> one-time</span>
            </div>
            <p className="text-gray-600 mb-6 mobile-text">Comprehensive evaluation and diagnosis</p>
            <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} />
                <span className="mobile-text">Complete mental health assessment</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.2s' }} />
                <span className="mobile-text">AI-powered initial assessment</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.4s' }} />
                <span className="mobile-text">Licensed physician consultation</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.6s' }} />
                <span className="mobile-text">Personalized treatment plan</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.8s' }} />
                <span className="mobile-text">Initial prescription if needed</span>
              </li>
            </ul>
            <a href="/screening" className="block w-full">
              <Button className="w-full justify-center mobile-button">
                <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                Start Assessment
              </Button>
            </a>
          </div>

          {/* Monthly Care */}
          <div className="corporate-card border-2 border-logo-blue p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-br from-logo-blue to-logo-purple text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-bl-2xl">
              Most Popular
            </div>
            <h4 className="text-lg sm:text-xl font-bold mb-4 mt-8">Monthly Care</h4>
            <div className="mb-6">
              <span className="text-2xl sm:text-3xl font-bold gradient-text">$79</span>
              <span className="text-gray-600 mobile-text">/month</span>
            </div>
            <p className="text-gray-600 mb-6 mobile-text">Ongoing support and medication management</p>
            <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} />
                <span className="mobile-text">Monthly physician consultations</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.2s' }} />
                <span className="mobile-text">Medication adjustments & refills</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.4s' }} />
                <span className="mobile-text">Free medication delivery (GTA)</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.6s' }} />
                <span className="mobile-text">CBT-based counseling sessions</span>
              </li>
              <li className="flex items-start">
                <Check className="text-logo-purple mr-2 mt-0.5 flex-shrink-0 floating-element" size={18} style={{ animationDelay: '0.8s' }} />
                <span className="mobile-text">24/7 platform access</span>
              </li>
            </ul>
            <Button className="w-full justify-center mobile-button">Get Started</Button>
          </div>
        </div>

        
        {/* Annual Plan Highlight */}
        <div className="mt-8 sm:mt-12 max-w-2xl mx-auto bg-white">
          <div className="corporate-card p-6 sm:p-8 text-center border-2 border-logo-blue">
            <h4 className="text-lg sm:text-xl font-bold mb-2 gradient-text">Annual Plan Available</h4>
            <p className="text-gray-600 mb-4 mobile-text">
              Save $149 per year with our annual plan at $799
            </p>
            <a href="/pricing" className="inline-block">
              <Button className="mobile-button">
                <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                View Annual Plan Details
              </Button>
            </a>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default PricingSection;