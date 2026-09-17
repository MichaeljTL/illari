'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Gamepad2 } from 'lucide-react';

const games = [
  { emoji: '🖼️', title: 'Asociación de imágenes', desc: 'Une objetos visuales con su término en quechua' },
  { emoji: '🏠', title: 'Sala Andina', desc: 'Mueve objetos y aprende sus nombres' },
  { emoji: '🦙', title: 'Role-play con Illari', desc: 'Simula conversaciones cotidianas con la IA' },
  { emoji: '⏱️', title: 'Trivia cronometrada', desc: 'Responde preguntas contra el tiempo' },
  { emoji: '📝', title: 'Completa y ordena', desc: 'Arrastra bloques para formar oraciones' },
];

export default function GamesPreviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    const els = sectionRef?.current?.querySelectorAll('.section-fade-in');
    els?.forEach(el => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-muted/30">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 section-fade-in">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 mb-4">
              <Gamepad2 size={14} className="text-gold" />
              <span className="text-sm font-600 text-gold">Juegos interactivos</span>
            </div>
            <h2 className="section-title text-foreground mb-3">Aprende jugando</h2>
            <p className="text-base text-muted-foreground max-w-lg leading-relaxed">
              Refuerza tu vocabulario con actividades diseñadas para hacer el aprendizaje divertido y efectivo.
            </p>
          </div>
          <Link
            href="/games"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover shadow-btn shrink-0"
          >
            Ver todos los juegos
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {games?.map((game, i) => (
            <Link
              key={`game-preview-${i}`}
              href="/games"
              className="section-fade-in p-5 rounded-2xl bg-card border border-border shadow-card hover:border-primary/40 hover:shadow-lg transition-all duration-200 group card-hover flex flex-col gap-3"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="text-3xl">{game?.emoji}</span>
              <div>
                <h3 className="text-sm font-700 text-foreground mb-1 group-hover:text-primary transition-colors">{game?.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{game?.desc}</p>
              </div>
              <div className="flex items-center gap-1 text-xs font-600 text-primary mt-auto">
                Jugar <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
