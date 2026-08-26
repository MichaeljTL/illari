'use client';

import React, { useEffect, useRef } from 'react';
import { Bot, Sparkles, Mic, Clock } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const aiFeatures = [
  {
    id: 'ai-tutor',
    icon: Bot,
    title: 'Tutor virtual',
    description: 'Un asistente inteligente que te acompañará durante el aprendizaje, responderá tus dudas y adaptará las explicaciones a tu nivel.',
  },
  {
    id: 'ai-recom',
    icon: Sparkles,
    title: 'Recomendaciones',
    description: 'Actividades y lecciones adaptadas automáticamente a tu progreso, estilo de aprendizaje y los temas que más necesitas reforzar.',
  },
  {
    id: 'ai-pronunciacion',
    icon: Mic,
    title: 'Pronunciación',
    description: 'Herramientas de reconocimiento de voz para practicar la pronunciación del quechua y recibir retroalimentación en tiempo real.',
  },
];

export default function AISection() {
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
    <section ref={sectionRef} className="py-20 lg:py-28 bg-foreground text-primary-foreground relative overflow-hidden">
      {/* Textile stripe accent */}
      <div className="absolute top-0 left-0 right-0 textile-stripe opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 textile-stripe opacity-40" />

      {/* Background decoration */}
      <div className="absolute top-10 right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 section-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-5">
            <Sparkles size={14} className="text-gold" />
            <span className="text-sm font-600 text-gold">Visión futura</span>
          </div>
          <h2 className="section-title text-primary-foreground mb-4">
            ILLARI + Inteligencia Artificial
          </h2>
          <p className="text-base text-muted/80 leading-relaxed">
            La Inteligencia Artificial será una herramienta de apoyo para personalizar el aprendizaje, recomendar actividades y ayudar a los estudiantes durante sus prácticas.
          </p>
        </div>

        {/* AI cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8">
          {aiFeatures?.map((feature, index) => {
            const Icon = feature?.icon;
            return (
              <div
                key={feature?.id}
                className="section-fade-in"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="p-7 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm h-full flex flex-col gap-5 hover:bg-white/8 transition-colors duration-200">
                  {/* Icon + badge */}
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/15 border border-gold/30">
                      <Clock size={12} className="text-gold" />
                      <span className="text-xs font-600 text-gold">Próximamente</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-700 text-primary-foreground mb-2">{feature?.title}</h3>
                    <p className="text-sm text-muted/70 leading-relaxed">{feature?.description}</p>
                  </div>

                  {/* Progress placeholder */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted/50">Desarrollo</span>
                      <span className="text-xs text-gold font-600">En propuesta</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10">
                      <div className="h-full w-1/3 rounded-full bg-gold/50" />
                    </div>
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