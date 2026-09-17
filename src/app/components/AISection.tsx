'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Bot, Sparkles, Mic, MessageCircle, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Icon from '@/components/ui/AppIcon';
import { withBasePath } from '@/lib/publicPath';


const aiFeatures = [
  {
    id: 'ai-tutor',
    icon: Bot,
    title: 'Tutor Illari',
    description: 'La llama Illari es tu asistente de aprendizaje. Te acompañará durante las lecciones, responderá dudas y adaptará las explicaciones a tu nivel.',
    available: true,
    link: '/games',
    linkLabel: 'Probar role-play',
  },
  {
    id: 'ai-recom',
    icon: Sparkles,
    title: 'Recomendaciones',
    description: 'Actividades y lecciones adaptadas automáticamente a tu progreso, estilo de aprendizaje y los temas que más necesitas reforzar.',
    available: false,
  },
  {
    id: 'ai-pronunciacion',
    icon: Mic,
    title: 'Pronunciación',
    description: 'Herramientas de reconocimiento de voz para practicar la pronunciación del quechua y aimara con retroalimentación en tiempo real.',
    available: false,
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
        {/* Header with llama */}
        <div className="flex flex-col lg:flex-row items-center gap-10 mb-14 section-fade-in">
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 mb-5">
              <Sparkles size={14} className="text-gold" />
              <span className="text-sm font-600 text-gold">Tutor con IA</span>
            </div>
            <h2 className="section-title text-primary-foreground mb-4">
              Conoce a Illari, tu tutora
            </h2>
            <p className="text-base text-muted/80 leading-relaxed max-w-lg">
              La llama Illari es la cara de nuestra IA educativa. Te acompañará en role-plays, responderá tus preguntas y hará el aprendizaje más divertido.
            </p>
            <Link
              href="/games"
              className="inline-flex items-center gap-2 mt-5 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn"
            >
              <MessageCircle size={16} />
              Hablar con Illari
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Llama mascot */}
          <div className="relative w-48 h-48 lg:w-56 lg:h-56 shrink-0">
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
            <Image
              src={withBasePath('/assets/images/image-1789609613685.png')}
              alt="Illari la llama — tutora de IA de la plataforma educativa ILLARI para aprender quechua y aimara"
              width={224}
              height={224}
              className="relative z-10 object-contain drop-shadow-2xl float-gentle"
            />
          </div>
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
                    {feature?.available ? (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest/20 border border-forest/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-forest animate-pulse" />
                        <span className="text-xs font-600 text-forest">Disponible</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/15 border border-gold/30">
                        <span className="text-xs font-600 text-gold">Próximamente</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-700 text-primary-foreground mb-2">{feature?.title}</h3>
                    <p className="text-sm text-muted/70 leading-relaxed">{feature?.description}</p>
                  </div>

                  {feature?.available && feature?.link ? (
                    <Link
                      href={feature?.link}
                      className="flex items-center gap-2 text-sm font-600 text-primary hover:text-gold transition-colors"
                    >
                      {feature?.linkLabel}
                      <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted/50">Desarrollo</span>
                        <span className="text-xs text-gold font-600">En propuesta</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10">
                        <div className="h-full w-1/3 rounded-full bg-gold/50" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
