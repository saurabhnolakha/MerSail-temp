import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#041635] shadow-lg' : 'bg-transparent'
      }`}
      style={{
        borderBottom: isScrolled ? '1px solid rgba(207, 57, 24, 0.2)' : 'none'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="https://customer-assets.emergentagent.com/job_9e816f45-1351-483a-a408-ce4bb8721fcd/artifacts/akpwayew__Transparent%20logo.png"
              alt="MerSail AI"
              className="h-12 w-auto cursor-pointer"
              onClick={() => scrollToSection('home')}
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-[#F5F5F5] hover:text-[#CF3918] transition-colors duration-300 text-base font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('challenge')}
              className="text-[#F5F5F5] hover:text-[#CF3918] transition-colors duration-300 text-base font-medium"
            >
              The Challenge
            </button>
            <button
              onClick={() => scrollToSection('get-started')}
              className="bg-[#CF3918] text-[#F5F5F5] px-6 py-3 font-medium hover:bg-[#e04520] transition-all duration-300 hover:shadow-lg"
              style={{ borderRadius: '0px' }}
            >
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#F5F5F5] hover:text-[#CF3918] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0a2547] border-t border-[rgba(207,57,24,0.2)]">
          <nav className="px-6 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-[#F5F5F5] hover:text-[#CF3918] transition-colors duration-300 py-2 text-base font-medium"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('challenge')}
              className="block w-full text-left text-[#F5F5F5] hover:text-[#CF3918] transition-colors duration-300 py-2 text-base font-medium"
            >
              The Challenge
            </button>
            <button
              onClick={() => scrollToSection('get-started')}
              className="block w-full bg-[#CF3918] text-[#F5F5F5] px-6 py-3 font-medium hover:bg-[#e04520] transition-all duration-300 text-center"
              style={{ borderRadius: '0px' }}
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;