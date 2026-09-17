import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import WhatIsIllariSection from './components/WhatIsIllariSection';
import LearnQuechuaSection from './components/LearnQuechuaSection';
import AISection from './components/AISection';
import LanguagesSection from './components/LanguagesSection';
import AboutSection from './components/AboutSection';
import ImpactSection from './components/ImpactSection';
import GamesPreviewSection from './components/GamesPreviewSection';

export default function HomePage() {
  return (
    <main className="bg-andean-gradient min-h-screen">
      <Navbar />
      <HeroSection />
      <WhatIsIllariSection />
      <LearnQuechuaSection />
      <GamesPreviewSection />
      <AISection />
      <LanguagesSection />
      <AboutSection />
      <ImpactSection />
      <Footer />
    </main>
  );
}