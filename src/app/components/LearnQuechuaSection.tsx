'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  MessageCircle, Users, Hash, Heart, Apple, MapPin, Sun, Music, ArrowRight
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const modules = [
  {
    id: 'module-saludos',
    icon: MessageCircle,
    title: 'Saludos',
    description: 'Aprende expresiones básicas para saludar en quechua.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 12,
    example: 'Allianchu',
    translation: '¿Cómo estás?',
  },
  {
    id: 'module-presentaciones',
    icon: Users,
    title: 'Presentaciones',
    description: 'Aprende a presentarte y conocer a otras personas.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 10,
    example: 'Sutiymi...',
    translation: 'Mi nombre es...',
  },
  {
    id: 'module-numeros',
    icon: Hash,
    title: 'Números',
    description: 'Aprende los números básicos del quechua arequipeño.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 15,
    example: 'Huk, iskay, kimsa',
    translation: 'Uno, dos, tres',
  },
  {
    id: 'module-familia',
    icon: Heart,
    title: 'Familia',
    description: 'Aprende palabras relacionadas con la familia y el hogar.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 14,
    example: 'Mamay',
    translation: 'Mi mamá',
  },
  {
    id: 'module-alimentos',
    icon: Apple,
    title: 'Alimentos',
    description: 'Conoce vocabulario relacionado con alimentos y comidas.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 18,
    example: 'Papa, sara',
    translation: 'Papa, maíz',
  },
  {
    id: 'module-lugares',
    icon: MapPin,
    title: 'Lugares',
    description: 'Aprende palabras para describir y ubicar lugares.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 16,
    example: 'Hatun llaqta',
    translation: 'Ciudad grande',
  },
  {
    id: 'module-expresiones',
    icon: Sun,
    title: 'Expresiones cotidianas',
    description: 'Aprende expresiones utilizadas en situaciones diarias.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 20,
    example: 'Imaynallan',
    translation: '¿Qué tal?',
  },
  {
    id: 'module-costumbres',
    icon: Music,
    title: 'Costumbres',
    description: 'Relaciona el idioma con la cultura y tradiciones andinas.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 13,
    example: 'Pacha Mama',
    translation: 'Madre Tierra',
  },
];

export default function LearnQuechuaSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.section-fade-in');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 section-fade-in">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-forest/10 border border-forest/20 mb-4">
              <span className="text-sm font-600 text-forest">Módulos disponibles</span>
            </div>
            <h2 className="section-title text-foreground mb-3">Comienza con Quechua</h2>
            <p className="text-base text-muted-foreground max-w-lg leading-relaxed">
              Nuestro primer módulo está enfocado en el quechua hablado en la región de Arequipa.
            </p>
          </div>
          <Link
            href="/learn-page-aprende"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover shadow-btn shrink-0"
          >
            Ver todos los módulos
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Module grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {modules?.map((module, index) => {
            const Icon = module.icon;
            return (
              <div
                key={module.id}
                className="section-fade-in card-hover"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="p-6 rounded-2xl bg-card border border-border shadow-card h-full flex flex-col gap-4">
                  {/* Icon + level */}
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon size={24} className="text-primary" />
                    </div>
                    <span
                      className={`text-xs font-600 px-2.5 py-1 rounded-full ${
                        module.levelType === 'beginner' ? 'badge-beginner' : 'badge-intermediate'
                      }`}
                    >
                      {module.level}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-1 flex-1">
                    <h3 className="text-base font-700 text-foreground">{module.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{module.description}</p>
                  </div>

                  {/* Example word */}
                  <div className="p-3 rounded-xl bg-muted/40 border border-border">
                    <p className="text-sm font-700 text-primary">{module.example}</p>
                    <p className="text-xs text-muted-foreground">{module.translation}</p>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-muted-foreground font-500">{module.words} palabras</span>
                    <Link
                      href="/lesson-detail-page"
                      className="inline-flex items-center gap-1 text-sm font-600 text-primary hover:text-clay transition-colors duration-150"
                    >
                      Aprender
                      <ArrowRight size={14} />
                    </Link>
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