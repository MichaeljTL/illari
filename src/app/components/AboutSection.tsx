'use client';

import React, { useEffect, useRef } from 'react';
import { GraduationCap, Heart, Lightbulb } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


export default function AboutSection() {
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
    <section id="sobre-nosotros" ref={sectionRef} className="py-20 lg:py-28">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text */}
          <div className="section-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-5">
              <span className="text-sm font-600 text-primary">Sobre el proyecto</span>
            </div>
            <h2 className="section-title text-foreground mb-6">
              ¿Por qué creamos ILLARI?
            </h2>
            <div className="flex flex-col gap-5 text-base text-muted-foreground leading-relaxed">
              <p>
                Las lenguas originarias forman parte de nuestra identidad y patrimonio cultural. Sin embargo, muchas personas jóvenes no encuentran recursos digitales sencillos e interactivos para aprenderlas.
              </p>
              <p>
                Por eso creamos ILLARI: una propuesta educativa que combina aprendizaje, cultura y tecnología para hacer accesible el quechua a las nuevas generaciones.
              </p>
              <p className="text-foreground font-600">
                El nombre ILLARI proviene del quechua y significa "amanecer" — el comienzo de algo nuevo.
              </p>
            </div>

            {/* School project badge */}
            <div className="mt-8 p-5 rounded-2xl bg-gold/10 border border-gold/25 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center shrink-0">
                <GraduationCap size={24} className="text-gold" />
              </div>
              <div>
                <h4 className="text-base font-700 text-foreground mb-1">Proyecto realizado por estudiantes</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  ILLARI es un emprendimiento escolar desarrollado por estudiantes de colegio como propuesta innovadora para la preservación cultural mediante tecnología.
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-xs font-600 px-3 py-1 rounded-full badge-available">
                    Proyecto escolar 2026
                  </span>
                  <span className="text-xs font-600 px-3 py-1 rounded-full badge-soon">
                    Arequipa, Perú
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="section-fade-in">
            <div className="grid grid-cols-1 gap-4">
              {/* Mission cards */}
              {[
                {
                  id: 'about-mision',
                  icon: Heart,
                  title: 'Nuestra misión',
                  text: 'Hacer accesible el aprendizaje del quechua y otras lenguas originarias a todos los jóvenes peruanos, sin importar dónde estén.',
                  color: 'text-primary',
                  bg: 'bg-primary/8',
                },
                {
                  id: 'about-vision',
                  icon: Lightbulb,
                  title: 'Nuestra visión',
                  text: 'Una plataforma completa con IA, reconocimiento de voz y certificaciones que ayude a preservar el patrimonio lingüístico del Perú.',
                  color: 'text-gold',
                  bg: 'bg-gold/8',
                },
              ]?.map((item) => {
                const Icon = item?.icon;
                return (
                  <div key={item?.id} className={`p-6 rounded-2xl ${item?.bg} border border-border card-hover`}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center shrink-0">
                        <Icon size={20} className={item?.color} />
                      </div>
                      <div>
                        <h4 className="text-base font-700 text-foreground mb-1">{item?.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item?.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Quechua word display */}
              <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
                <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-3">Palabra del día</p>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-4xl font-800 text-primary">ILLARI</span>
                  <span className="text-sm font-500 text-muted-foreground font-mono">/ i-lla-ri /</span>
                </div>
                <p className="text-base font-600 text-foreground">Amanecer</p>
                <p className="text-sm text-muted-foreground mt-1">Del quechua: el momento en que la luz del sol ilumina las montañas.</p>
                <div className="mt-3 textile-stripe w-full rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}