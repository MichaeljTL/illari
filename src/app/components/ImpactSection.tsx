'use client';

import React, { useEffect, useRef } from 'react';
import { BookOpen, Globe, Cpu } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const impacts = [
  {
    id: 'impact-educacion',
    icon: BookOpen,
    title: 'Educación',
    description: 'Facilitar recursos de aprendizaje accesibles para que cualquier estudiante pueda aprender quechua y otras lenguas originarias.',
    stat: '8 módulos',
    statLabel: 'disponibles',
    color: 'text-primary',
    bg: 'bg-primary/8',
    border: 'border-primary/20',
  },
  {
    id: 'impact-cultura',
    icon: Globe,
    title: 'Cultura',
    description: 'Valorar nuestras lenguas y tradiciones andinas como parte fundamental de la identidad peruana y el patrimonio cultural.',
    stat: '4 lenguas',
    statLabel: 'en la visión',
    color: 'text-forest',
    bg: 'bg-forest/8',
    border: 'border-forest/20',
  },
  {
    id: 'impact-tecnologia',
    icon: Cpu,
    title: 'Tecnología',
    description: 'Utilizar herramientas digitales e inteligencia artificial con un propósito educativo y cultural claro.',
    stat: 'IA + Voz',
    statLabel: 'en propuesta',
    color: 'text-gold',
    bg: 'bg-gold/8',
    border: 'border-gold/20',
  },
];

export default function ImpactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.section-fade-in');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="progreso" ref={sectionRef} className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12 section-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-600 text-primary">Nuestro impacto</span>
          </div>
          <h2 className="section-title text-foreground mb-3">Educación, Cultura y Tecnología</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            ILLARI combina tres pilares para crear una experiencia de aprendizaje completa y significativa.
          </p>
        </div>

        {/* Impact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
          {impacts?.map((impact, index) => {
            const Icon = impact?.icon;
            return (
              <div
                key={impact?.id}
                className="section-fade-in card-hover"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`p-8 rounded-2xl ${impact?.bg} border ${impact?.border} h-full flex flex-col gap-5`}>
                  <div className={`w-14 h-14 rounded-xl bg-card flex items-center justify-center shadow-card`}>
                    <Icon size={28} className={impact?.color} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-700 text-foreground mb-3">{impact?.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{impact?.description}</p>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <span className={`text-2xl font-800 font-tabular ${impact?.color}`}>{impact?.stat}</span>
                    <p className="text-xs text-muted-foreground mt-0.5">{impact?.statLabel}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center section-fade-in">
          <div className="inline-flex flex-col items-center gap-4 p-8 rounded-3xl bg-card border border-border shadow-card max-w-lg mx-auto">
            <div className="textile-stripe w-32 rounded-full" />
            <h3 className="text-xl font-700 text-foreground">¿Listo para comenzar?</h3>
            <p className="text-sm text-muted-foreground">
              Únete y da tus primeros pasos en el aprendizaje del quechua arequipeño.
            </p>
            <a
              href="/learn-page-aprende"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn"
            >
              Comenzar a aprender
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}