import React, { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const scrollToSection = (id: string) => {
    // Always navigate to home page first if not already there
    if (window.location.pathname !== '/') {
      // Navigate to home page with hash
      window.location.href = `/#${id}`;
      return;
    }
    
    // If already on home page, scroll to section
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    } else {
      // If element not found, try again after a short delay for dynamic content
      setTimeout(() => {
        const retryElement = document.getElementById(id);
        if (retryElement) {
          retryElement.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false);
        } else {
          // Last resort: reload page with hash
          window.location.href = `/#${id}`;
        }
      }, 100);
    }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'glass-effect shadow-2xl border-b border-gray-200' 
          : 'bg-white/80 backdrop-blur-md shadow-lg'
      }`}
    >
      <nav className="container mx-auto mobile-optimized py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <Logo height={40} />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            <button 
              onClick={() => scrollToSection('mission')} 
              className="text-gray-700 hover:gradient-text transition-all duration-300 text-sm xl:text-base font-medium relative group"
            >
              Our Mission
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-logo-blue to-logo-purple group-hover:w-full transition-all duration-500"></span>
            </button>
            <button 
              onClick={() => scrollToSection('how-we-work')} 
              className="text-gray-700 hover:gradient-text transition-all duration-300 text-sm xl:text-base font-medium relative group"
            >
              How We Work
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-logo-blue to-logo-purple group-hover:w-full transition-all duration-500"></span>
            </button>
            <button 
              onClick={() => scrollToSection('why-choose')} 
              className="text-gray-700 hover:gradient-text transition-all duration-300 text-sm xl:text-base font-medium relative group"
            >
              Why Choose Us
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-logo-blue to-logo-purple group-hover:w-full transition-all duration-500"></span>
            </button>
            <a 
              href="/pricing" 
              className="text-gray-700 hover:gradient-text transition-all duration-300 text-sm xl:text-base font-medium relative group"
            >
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-logo-blue to-logo-purple group-hover:w-full transition-all duration-500"></span>
            </a>
            <button 
              onClick={() => scrollToSection('faq')} 
              className="text-gray-700 hover:gradient-text transition-all duration-300 text-sm xl:text-base font-medium relative group"
            >
              FAQ
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-logo-blue to-logo-purple group-hover:w-full transition-all duration-500"></span>
            </button>
            <a 
              href="/blog" 
              className="text-logo-purple font-semibold hover:gradient-text transition-all duration-300 text-sm xl:text-base"
            >
              Blog
            </a>
            <a 
              href="/login" 
              className="text-gray-700 hover:gradient-text transition-all duration-300 font-medium text-sm xl:text-base"
            >
              Log in
            </a>
            <a href="/screening">
              <button className="bg-logo-blue text-white font-semibold py-3 px-6 xl:px-8 rounded-full hover:shadow-2xl hover:bg-blue-600 transition-all duration-300 text-sm xl:text-base transform hover:-translate-y-1 button-modern pulse-glow">
                <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                Get Started
              </button>
            </a>
          </div>

          {/* Mobile Navigation Button */}
          <div className="lg:hidden">
            <button 
              onClick={toggleMenu}
              className="text-gray-700 focus:outline-none p-3 -mr-2 rounded-full hover:bg-gradient-to-br hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 interactive-hover"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-6 glass-effect rounded-2xl p-6 mx-2 transition-all duration-500 shadow-2xl border border-gray-200 slide-in-up">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('mission')} 
                className="text-gray-700 hover:gradient-text hover:bg-gradient-to-r hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 py-3 px-4 rounded-xl text-left font-medium mobile-button"
              >
                Our Mission
              </button>
              <button 
                onClick={() => scrollToSection('how-we-work')} 
                className="text-gray-700 hover:gradient-text hover:bg-gradient-to-r hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 py-3 px-4 rounded-xl text-left font-medium mobile-button"
              >
                How We Work
              </button>
              <button 
                onClick={() => scrollToSection('why-choose')} 
                className="text-gray-700 hover:gradient-text hover:bg-gradient-to-r hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 py-3 px-4 rounded-xl text-left font-medium mobile-button"
              >
                Why Choose Us
              </button>
              <a 
                href="/pricing" 
                className="text-gray-700 hover:gradient-text hover:bg-gradient-to-r hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 py-3 px-4 rounded-xl font-medium mobile-button"
              >
                Pricing
              </a>
              <button 
                onClick={() => scrollToSection('faq')} 
                className="text-gray-700 hover:gradient-text hover:bg-gradient-to-r hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 py-3 px-4 rounded-xl text-left font-medium mobile-button"
              >
                FAQ
              </button>
              <a 
                href="/blog" 
                className="text-logo-purple font-semibold py-3 px-4 rounded-xl hover:gradient-text transition-all duration-300 mobile-button"
              >
                Blog
              </a>
              <a 
                href="/login" 
                className="text-gray-700 hover:gradient-text hover:bg-gradient-to-r hover:from-logo-blue/10 hover:to-logo-purple/10 transition-all duration-300 font-medium py-3 px-4 rounded-xl mobile-button"
              >
                Log in
              </a>
              <div className="pt-2">
                <a href="/screening">
                  <button className="bg-logo-blue text-white font-semibold py-4 px-6 rounded-full hover:shadow-2xl hover:bg-blue-600 transition-all duration-300 w-full button-modern pulse-glow">
                    <Rocket className="mr-2 group-hover:animate-bounce" size={20} />
                    Get Started
                  </button>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;