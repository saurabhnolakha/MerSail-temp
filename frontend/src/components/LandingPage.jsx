import React, { useState } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import ChallengeSection from './ChallengeSection';
import GetStartedSection from './GetStartedSection';
import Footer from './Footer';
import { Toaster } from './ui/toaster';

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
      <Toaster />
    </div>
  );
};

export default LandingPage;