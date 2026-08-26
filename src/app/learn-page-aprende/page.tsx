import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LearnHeader from './components/LearnHeader';
import LearnFilters from './components/LearnFilters';
import ModuleGrid from './components/ModuleGrid';

export default function LearnPage() {
  return (
    <main className="bg-andean-gradient min-h-screen">
      <Navbar />
      <div className="pt-16">
        <LearnHeader />
        <LearnFilters />
        <ModuleGrid />
      </div>
      <Footer />
    </main>
  );
}