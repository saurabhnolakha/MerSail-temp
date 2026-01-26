import React from 'react';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const scrollToGetStarted = () => {
    const element = document.getElementById('get-started');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 px-6 lg:px-12 overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1761307234387-d9291985eaf9"
          alt="Global Logistics"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(4, 22, 53, 0.92) 0%, rgba(4, 22, 53, 0.85) 50%, rgba(207, 57, 24, 0.15) 100%)'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full text-center">
        <div className="space-y-8">
          <div className="space-y-6">
            <h1
              className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
              style={{ color: '#F5F5F5', letterSpacing: '-0.02em' }}
            >
              MerSail AI: The Operating System for{' '}
              <span style={{ color: '#CF3918' }}>International Trade</span>
            </h1>
            <p
              className="text-xl lg:text-2xl leading-relaxed max-w-4xl mx-auto"
              style={{ color: 'rgba(245, 245, 245, 0.85)' }}
            >
              Fixing the $5 trillion global trade bottleneck with artificial intelligence
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              onClick={scrollToGetStarted}
              className="group bg-[#CF3918] text-[#F5F5F5] px-10 py-5 text-lg font-medium hover:bg-[#e04520] transition-all duration-300 flex items-center justify-center gap-3 hover:shadow-2xl hover:scale-105"
              style={{ borderRadius: '0px' }}
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => {
                const element = document.getElementById('challenge');
                if (element) {
                  const offset = 80;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.pageYOffset - offset;
                  window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                  });
                }
              }}
              className="bg-transparent border-2 text-[#F5F5F5] px-10 py-5 text-lg font-medium hover:bg-[#F5F5F5] hover:text-[#041635] transition-all duration-300 hover:scale-105"
              style={{ borderRadius: '0px', borderColor: '#CF3918' }}
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Decorative bottom element */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-1 h-16 bg-gradient-to-b from-[#CF3918] to-transparent opacity-50"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;