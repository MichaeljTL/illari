import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LessonDetailClient from './components/LessonDetailClient';

export default function LessonDetailPage() {
  return (
    <main className="bg-andean-gradient min-h-screen">
      <Navbar />
      <div className="pt-16">
        <LessonDetailClient />
      </div>
      <Footer />
    </main>
  );
}