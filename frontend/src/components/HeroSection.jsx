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
      className="min-h-screen flex items-center justify-center pt-20 px-6 lg:px-12"
      style={{ background: '#041635' }}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-6">
              <h1
                className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
                style={{ color: '#F5F5F5', letterSpacing: '-0.02em' }}
              >
                MerSail AI: The Operating System for{' '}
                <span style={{ color: '#CF3918' }}>International Trade</span>
              </h1>
              <p
                className="text-xl lg:text-2xl leading-relaxed"
                style={{ color: 'rgba(245, 245, 245, 0.85)' }}
              >
                Fixing the $5 trillion global trade bottleneck with artificial intelligence
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToGetStarted}
                className="group bg-[#CF3918] text-[#F5F5F5] px-8 py-4 text-lg font-medium hover:bg-[#e04520] transition-all duration-300 flex items-center justify-center gap-3 hover:shadow-2xl"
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
                className="bg-transparent border-2 text-[#F5F5F5] px-8 py-4 text-lg font-medium hover:bg-[#F5F5F5] hover:text-[#041635] transition-all duration-300"
                style={{ borderRadius: '0px', borderColor: '#CF3918' }}
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://customer-assets.emergentagent.com/job_9e816f45-1351-483a-a408-ce4bb8721fcd/artifacts/cbr6dqo5_mersail-ai-the-operating-system-for-international-trade.png"
                alt="MerSail AI - The Operating System for International Trade"
                className="w-full h-auto"
              />
              {/* Orange accent overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(207, 57, 24, 0.1) 0%, transparent 50%)'
                }}
              ></div>
            </div>

            {/* Decorative elements */}
            <div
              className="absolute -top-4 -right-4 w-24 h-24 opacity-20"
              style={{ border: '2px solid #CF3918' }}
            ></div>
            <div
              className="absolute -bottom-4 -left-4 w-32 h-32 opacity-20"
              style={{ border: '2px solid #CF3918' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;