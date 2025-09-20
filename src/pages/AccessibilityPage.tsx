import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { Eye, Ear, Hand, Brain, Heart, Users } from 'lucide-react';

const AccessibilityPage: React.FC = () => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16">
      {/* Hero Section */}
      <AnimatedSection className="bg-logo-gradient py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="text-white" size={32} />
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Accessibility Statement
          </h1>
          <p className="text-white/90 text-base sm:text-lg max-w-2xl mx-auto">
            Myalo Behavioral Health is committed to ensuring digital accessibility for people with disabilities
          </p>
        </div>
      </AnimatedSection>

      {/* Accessibility Content */}
      <AnimatedSection className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm p-6 sm:p-8 lg:p-12">
              
              {/* Our Commitment */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Our Commitment</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Myalo Behavioral Health is committed to ensuring that our website and digital services are accessible to people with disabilities. We strive to adhere to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards and continuously work to improve the accessibility of our platform.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We believe that everyone deserves equal access to mental health resources and support, regardless of their abilities or disabilities.
                </p>
              </section>

              {/* Accessibility Features */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Accessibility Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <Eye size={20} className="text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold">Visual Accessibility</h3>
                    </div>
                    <ul className="text-gray-700 space-y-2">
                      <li>• High contrast color schemes</li>
                      <li>• Scalable text and images</li>
                      <li>• Alternative text for images</li>
                      <li>• Clear visual hierarchy</li>
                      <li>• Screen reader compatibility</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <Hand size={20} className="text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold">Motor Accessibility</h3>
                    </div>
                    <ul className="text-gray-700 space-y-2">
                      <li>• Keyboard navigation support</li>
                      <li>• Large clickable areas</li>
                      <li>• Voice control compatibility</li>
                      <li>• Touch-friendly interface</li>
                      <li>• Customizable input methods</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <Ear size={20} className="text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold">Auditory Accessibility</h3>
                    </div>
                    <ul className="text-gray-700 space-y-2">
                      <li>• Closed captions for videos</li>
                      <li>• Visual indicators for audio cues</li>
                      <li>• Text-based communication options</li>
                      <li>• Volume controls</li>
                      <li>• Audio transcripts available</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <Brain size={20} className="text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold">Cognitive Accessibility</h3>
                    </div>
                    <ul className="text-gray-700 space-y-2">
                      <li>• Clear, simple language</li>
                      <li>• Consistent navigation</li>
                      <li>• Progress indicators</li>
                      <li>• Error prevention and correction</li>
                      <li>• Flexible time limits</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Assistive Technologies */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Supported Assistive Technologies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Our website is designed to work with a variety of assistive technologies, including:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ul className="text-gray-700 space-y-2">
                    <li>• Screen readers (JAWS, NVDA, VoiceOver)</li>
                    <li>• Voice recognition software</li>
                    <li>• Switch navigation devices</li>
                    <li>• Eye-tracking systems</li>
                  </ul>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Magnification software</li>
                    <li>• Alternative keyboards</li>
                    <li>• Head pointers</li>
                    <li>• Mouth sticks</li>
                  </ul>
                </div>
              </section>

              {/* Standards Compliance */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Standards Compliance</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible for people with disabilities, and user-friendly for everyone.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <p className="text-blue-800">
                    <strong>Current Status:</strong> We are continuously working to improve our accessibility compliance and regularly audit our platform to identify and address accessibility barriers.
                  </p>
                </div>
              </section>

              {/* Ongoing Efforts */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Ongoing Efforts</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Accessibility is an ongoing effort. We regularly:
                </p>
                <ul className="text-gray-700 space-y-2 ml-6">
                  <li>• Conduct accessibility audits and testing</li>
                  <li>• Train our development team on accessibility best practices</li>
                  <li>• Gather feedback from users with disabilities</li>
                  <li>• Update our platform based on the latest accessibility standards</li>
                  <li>• Work with accessibility consultants and experts</li>
                </ul>
              </section>

              {/* Feedback and Support */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Feedback and Support</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We welcome your feedback on the accessibility of our website and services. If you encounter any accessibility barriers or have suggestions for improvement, please contact us:
                </p>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Email</h4>
                      <p className="text-gray-700">
                        <a href="mailto:accessibility@myalo.ca" className="text-purple-600 hover:underline">
                          accessibility@myalo.ca
                        </a>
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Phone</h4>
                      <p className="text-gray-700">
                        <a href="tel:1-888-251-4488" className="text-purple-600 hover:underline">
                          1-888-251-4488
                        </a>
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mt-4">
                    We aim to respond to accessibility feedback within 2 business days.
                  </p>
                </div>
              </section>

              {/* Alternative Formats */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Alternative Formats</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you need information from our website in an alternative format, we can provide:
                </p>
                <ul className="text-gray-700 space-y-2 ml-6">
                  <li>• Large print documents</li>
                  <li>• Audio recordings</li>
                  <li>• Braille materials</li>
                  <li>• Plain text versions</li>
                  <li>• Sign language interpretation for video calls</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-4">
                  Please contact us at <a href="mailto:accessibility@myalo.ca" className="text-purple-600 hover:underline">accessibility@myalo.ca</a> to request alternative formats.
                </p>
              </section>

              {/* Third-Party Content */}
              <section className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Third-Party Content</h2>
                <p className="text-gray-700 leading-relaxed">
                  Some content on our website may be provided by third parties. While we strive to ensure all content meets our accessibility standards, we cannot guarantee the accessibility of third-party content. If you encounter accessibility issues with third-party content, please let us know so we can work with the provider to address the issue.
                </p>
              </section>

              {/* Contact Information */}
              <div className="bg-white border-2 border-logo-blue rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-logo-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-logo-blue" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  Committed to Inclusive Care
                </h3>
                <p className="text-gray-600 mb-4">
                  Your accessibility needs are important to us. We're here to help ensure you can access our mental health services.
                </p>
                <a
                  href="mailto:accessibility@myalo.ca"
                  className="bg-logo-blue text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors inline-block"
                >
                  Contact Accessibility Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default AccessibilityPage;