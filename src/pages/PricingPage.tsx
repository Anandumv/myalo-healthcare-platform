import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Button from '../components/Button';
import { Check, DollarSign, Calendar, Shield, Clock, AlertCircle, Rocket } from 'lucide-react';
const PricingPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <DollarSign className="text-logo-blue" size={32} />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Transparent Pricing
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Simple, affordable mental health care with no hidden fees. Choose the plan that works best for you.
          </p>
        </div>
      </AnimatedSection>

      {/* Pricing Plans */}
      <AnimatedSection className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">Choose Your Care Plan</h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Start with a comprehensive assessment, then continue with ongoing care tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {/* Initial Assessment */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-logo-blue p-6 sm:p-8 hover:shadow-xl transition-shadow">
              <div className="text-center mb-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Initial Assessment</h3>
                <div className="mb-4">
                  <span className="text-3xl sm:text-4xl font-bold text-gray-800">$99</span>
                  <span className="text-gray-600 text-sm sm:text-base ml-2">one-time</span>
                </div>
                <p className="text-gray-600 text-sm sm:text-base">
                  Comprehensive evaluation and diagnosis
                </p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Human and AI-powered initial assessment for ADHD, Depression, Anxiety, Addiction, and medication tapering</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">AI-powered screening tools</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Licensed physician consultation</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Personalized treatment plan</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Initial prescription if needed</span>
                </li>
              </ul>
              
              <Button className="w-full justify-center">
                <a href="/screening" className="block w-full">Get Started</a>
              </Button>
            </div>

            {/* Monthly Care */}
            <div className="bg-logo-blue rounded-2xl p-px border-2 border-logo-blue">
              <div className="bg-white rounded-2xl p-6 sm:p-8 h-full">
                <div className="bg-logo-blue text-white text-xs sm:text-sm font-medium px-3 py-1 rounded-full inline-block mb-4">
                  Most Popular
                </div>
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">Monthly Care</h3>
                  <div className="mb-4">
                    <span className="text-3xl sm:text-4xl font-bold text-gray-800">$79</span>
                    <span className="text-gray-600 text-sm sm:text-base ml-2">/month</span>
                  </div>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Ongoing support and medication management
                  </p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start">
                    <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm sm:text-base">Monthly physician consultations</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm sm:text-base">Medication adjustments & refills</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm sm:text-base">Free medication delivery (GTA)</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm sm:text-base">CBT-based counseling sessions</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm sm:text-base">24/7 platform access</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                    <span className="text-sm sm:text-base">Progress tracking tools</span>
                  </li>
                </ul>
                
                <Button className="w-full justify-center">Get Started</Button>
              </div>
            </div>

            {/* Annual Plan */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-logo-blue p-6 sm:p-8 hover:shadow-xl transition-shadow">
              <div className="text-center mb-6">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">Annual Plan</h3>
                <div className="mb-2">
                  <span className="text-3xl sm:text-4xl font-bold text-gray-800">$799</span>
                  <span className="text-gray-600 text-sm sm:text-base ml-2">/year</span>
                </div>
                <div className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full inline-block mb-4">
                  Save $149/year
                </div>
                <p className="text-gray-600 text-sm sm:text-base">
                  Best value for long-term care
                </p>
              </div>
              
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Everything in Monthly Care</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Priority appointment scheduling</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Quarterly comprehensive reviews</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Extended support hours</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">Family support resources</span>
                </li>
                <li className="flex items-start">
                  <Check className="text-primary-600 mr-3 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-sm sm:text-base">15-day grace period</span>
                </li>
              </ul>
              
              <Button className="w-full justify-center">
                <Rocket size={16} className="mr-2" />
                Get Started
              </Button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 sm:mt-16 text-center">
            <div className="bg-blue-50 rounded-xl p-6 sm:p-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <Shield className="text-primary-600 mr-2" size={24} />
                <h3 className="text-lg sm:text-xl font-semibold text-primary-800">What's Included</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm sm:text-base text-primary-700">
                <div className="flex items-center justify-center">
                  <Check className="text-primary-600 mr-2" size={16} />
                  <span>No hidden fees</span>
                </div>
                <div className="flex items-center justify-center">
                  <Check className="text-primary-600 mr-2" size={16} />
                  <span>Cancel anytime</span>
                </div>
                <div className="flex items-center justify-center">
                  <Check className="text-primary-600 mr-2" size={16} />
                  <span>PHIPA compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Cancellation & Reimbursement Terms */}
      <AnimatedSection className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-12">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-accent-600" size={32} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">Flexible Service Terms & Refund Framework</h2>
                <p className="text-gray-600 text-base sm:text-lg">
                  We understand that life happens. At Myalo, we've designed our service change and cancellation terms to provide both adaptability for clients and operational consistency for our clinical partners. Please take a moment to review the policy below, which applies to individual appointments, ongoing subscriptions, and multi-month care packages.
                </p>
              </div>

              {/* Session Cancellations Section */}
              <section className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Clock className="text-accent-600 mr-2" size={20} />
                  Session Cancellations, Adjustments & Feedback Policy
                </h3>
                <p className="text-gray-700 mb-4">
                  By finalizing a booking through our platform, you agree to the following protocols:
                </p>
                
                <div className="space-y-4">
                  <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Advance Cancellations (Over 48 Hours' Notice)</h4>
                    <p className="text-green-700">Need to cancel early? No problem. If you notify us more than two full days ahead of your scheduled appointment, a full refund will be processed within 3 business days.</p>
                  </div>
                  
                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">Short-Notice Cancellations (Within 48 Hours)</h4>
                    <p className="text-yellow-700">Sessions canceled less than 48 hours before your scheduled time are non-refundable. However, we'll provide you with a $50 credit for future use.</p>
                  </div>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                    <h4 className="font-semibold text-blue-800 mb-2">Unsatisfactory Session Experience</h4>
                    <p className="text-blue-700">Not feeling the session was right for you? Complete our post-visit feedback form within 15 days. A member of our care team will evaluate your concerns on a case-by-case basis.</p>
                  </div>
                </div>
              </section>

              {/* Membership Plans */}
              <section className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Shield className="text-accent-600 mr-2" size={20} />
                  Membership Plans: Monthly & Annual Options
                </h3>
                <p className="text-gray-700 mb-4">
                  We recognize that your care needs may change. You can modify or cancel your membership through your account dashboard at any time.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Monthly Plan</h4>
                    <p className="text-gray-700">You're free to cancel any time. If no services were used during the current billing cycle, a full refund will be granted.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Annual Membership ($799 CAD)</h4>
                    <p className="text-gray-700 mb-2">If canceled within 15 days of your latest renewal, you're eligible for a partial refund based on the number of months used.</p>
                    
                    <div className="bg-gray-50 rounded-lg p-4 mt-3">
                      <h5 className="font-medium text-gray-800 mb-2">Refund Calculation</h5>
                      <p className="text-gray-700 text-sm">Refunds are issued after subtracting $79 per month of services rendered.</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4 mt-3">
                      <h5 className="font-medium text-blue-800 mb-2">Prefer flexibility over reimbursement?</h5>
                      <p className="text-blue-700 text-sm">Instead of a refund, you can opt for a complimentary one-month membership extension.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Packages Section */}
              <section className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <AlertCircle className="text-accent-600 mr-2" size={20} />
                  Treatment Plan Packages
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">If No Diagnosis Is Provided or Services Deemed Inappropriate</h4>
                    <p className="text-gray-700 mb-3">Should your provider determine our platform isn't suitable for your care, partial refunds apply:</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>Quarterly Package ($199 CAD): $99 CAD refunded after retaining the $99 clinical evaluation fee.</li>
                      <li>Biannual Package ($399 CAD): $199 CAD refunded after retaining the $99 clinical evaluation fee.</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">If Treatment Is Initiated</h4>
                    <p className="text-gray-700 mb-3">For ongoing care, unused services will be reimbursed based on the following:</p>
                    <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                      <li>$79/month for each billing month used</li>
                      <li>$59/session for any completed follow-up consultations</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Key Terms Section */}
              <section className="mb-8">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Key Terms for Multi-Month Packages</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>All included appointments must be used within the original plan timeline.</li>
                  <li>Sessions not scheduled or completed before the plan expires will not roll over.</li>
                  <li>Initial appointments canceled with less than 48 hours' notice are subject to a $99 fee.</li>
                  <li>If you miss your intake session and wish to cancel your plan, you must request a refund within 15 days of the original appointment date.</li>
                </ul>
              </section>

              {/* Additional Guidelines */}
              <section className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Additional Refund Guidelines</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Refunds only apply to unused sessions or services.</li>
                  <li>Requests made after 15 days from renewal or plan end will not be considered.</li>
                  <li>All refund evaluations are conducted individually. Standard processing time is 7–10 business days.</li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="bg-white border-2 border-logo-blue rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
              Ready to Start Your Mental Health Journey?
            </h2>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base max-w-2xl mx-auto">
              Begin with our comprehensive assessment and discover how Myalo Behavioural Health can support your wellness goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <a href="/screening" className="block">
                <Button className="bg-logo-blue text-white hover:bg-blue-600 w-full">
                  Get Started - $99
                </Button>
              </a>
              <Button variant="outline" className="border-logo-blue text-logo-blue hover:bg-blue-50">
                <a href="tel:1-888-251-4488" className="block w-full">Call 1-888-251-4488</a>
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default PricingPage;