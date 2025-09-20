import React from 'react';
import Logo from './Logo';
import { Phone, Mail, MapPin, Facebook, X, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-12 sm:pt-16 pb-6 sm:pb-8 border-t border-gray-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo height={40} />
            <p className="mt-4 text-gray-600 max-w-xs text-sm sm:text-base">
              Where innovation meets compassion. Fast-tracking your journey to mental wellness with AI-powered care.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors p-2 -ml-2">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors p-2">
                <X size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors p-2">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-700 transition-colors p-2">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="/#mission" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Our Mission</a></li>
              <li><a href="/#how-we-work" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">How We Work</a></li>
              <li><a href="/#why-choose" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Why Choose Us</a></li>
              <li><a href="/pricing" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Pricing</a></li>
              <li><a href="/#faq" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">FAQ</a></li>
              <li><a href="/blog" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Blog</a></li>
              <li><a href="/#contact" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Contact Us</a></li>
              <li><a href="/terms" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Terms & Conditions</a></li>
              <li><a href="/privacy" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="/services/adhd-screening" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">ADHD Screening</a></li>
              <li><a href="/services/depression-screening" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Depression Screening</a></li>
              <li><a href="/services/anxiety-screening" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Anxiety Screening</a></li>
              <li><a href="/services/addiction-treatment" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Addiction Treatment</a></li>
              <li><a href="/services/medication-tapering" className="text-gray-600 hover:text-logo-red transition-colors text-sm sm:text-base">Medication Tapering</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start">
                <Phone size={16} className="mr-2 text-logo-red mt-1 flex-shrink-0" />
                <span className="text-gray-600 text-sm sm:text-base">1-888-251-4488</span>
              </li>
              <li className="flex items-start">
                <Mail size={16} className="mr-2 text-logo-red mt-1 flex-shrink-0" />
                <span className="text-gray-600 text-sm sm:text-base">support@myalo.ca</span>
              </li>
              <li className="flex items-start">
                <MapPin size={16} className="mr-2 text-logo-red mt-1 flex-shrink-0" />
                <span className="text-gray-600 text-sm sm:text-base">407 Iroquois Shore Rd. Unit 8<br />Suite# V18<br />Oakville, ON, L6H 1M3</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col items-center space-y-3 sm:space-y-4">
            <p className="text-center text-gray-500 text-xs sm:text-sm">
              © {new Date().getFullYear()} Myalo Behavioural Health. All rights reserved.
            </p>
            <div className="flex items-center">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Flag_of_Canada_%28Pantone%29.svg/32px-Flag_of_Canada_%28Pantone%29.svg.png"
                alt="Canadian Flag"
                className="w-5 h-3 sm:w-6 sm:h-4 mr-2"
              />
              <span className="text-gray-500 text-xs sm:text-sm">Made in Canada</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <a href="/terms" className="text-logo-red hover:text-red-600 transition-colors text-xs sm:text-sm">Terms</a>
              <span className="text-gray-300">|</span>
              <a href="/privacy" className="text-logo-purple hover:text-purple-600 transition-colors text-xs sm:text-sm">Privacy Policy</a>
              <span className="text-gray-300">|</span>
              <a href="/accessibility" className="text-logo-blue hover:text-blue-600 transition-colors text-xs sm:text-sm">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;