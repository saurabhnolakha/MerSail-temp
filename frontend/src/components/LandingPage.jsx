import React, { useState } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import ChallengeSection from './ChallengeSection';
import GetStartedSection from './GetStartedSection';
import Footer from './Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen" style={{ background: '#041635' }}>
      <Header />
      <main>
        <HeroSection />
        <ChallengeSection />
        <GetStartedSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;