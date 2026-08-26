'use client';

import React, { useEffect, useRef } from 'react';
import { BookOpen, Compass, TrendingUp } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const features = [
  {
    id: 'feature-aprende',
    icon: BookOpen,
    title: 'Aprende',
    description: 'Lecciones sencillas y organizadas para aprender quechua paso a paso, desde saludos básicos hasta expresiones cotidianas.',
    color: 'text-primary',
    bg: 'bg-primary/10',
    border: 'border-primary/20',
  },
  {
    id: 'feature-descubre',
    icon: Compass,
    title: 'Descubre',
    description: 'Conoce tradiciones, costumbres y expresiones culturales que dan vida al idioma y conectan con la identidad andina.',
    color: 'text-forest',
    bg: 'bg-forest/10',
    border: 'border-forest/20',
  },
  {
    id: 'feature-avanza',
    icon: TrendingUp,
    title: 'Avanza',
    description: 'Realiza actividades interactivas, observa tu progreso y colecciona insignias que reconocen tu aprendizaje.',
    color: 'text-gold',
    bg: 'bg-gold/10',
    border: 'border-gold/20',
  },
];

export default function WhatIsIllariSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef?.current?.querySelectorAll('.section-fade-in');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-card/60 backdrop-blur-sm">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 section-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-5">
            <span className="text-sm font-600 text-primary">¿Qué es ILLARI?</span>
          </div>
          <h2 className="section-title text-foreground mb-4">
            Una nueva forma de aprender nuestras lenguas
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            ILLARI facilita el aprendizaje de las lenguas originarias mediante lecciones sencillas, actividades interactivas y contenidos culturales que conectan el idioma con su historia.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
          {features?.map((feature, index) => {
            const Icon = feature?.icon;
            return (
              <div
                key={feature?.id}
                className={`section-fade-in card-hover`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className={`p-8 rounded-2xl bg-card border ${feature?.border} shadow-card h-full flex flex-col gap-5`}>
                  <div className={`w-14 h-14 rounded-xl ${feature?.bg} flex items-center justify-center`}>
                    <Icon size={28} className={feature?.color} />
                  </div>
                  <div>
                    <h3 className="text-xl font-700 text-foreground mb-2">{feature?.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature?.description}</p>
                  </div>
                  {/* Textile accent */}
                  <div className="mt-auto pt-4 border-t border-border">
                    <div className="textile-stripe w-16 rounded-full" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}