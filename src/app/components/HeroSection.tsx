'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Flame, Zap } from 'lucide-react';
import IllariMascot, { IllariState } from '@/components/IllariMascot';
import { useAuth } from '@/contexts/AuthContext';

export default function HeroSection() {
  const { user, loading } = useAuth();
  const [mascotState, setMascotState] = useState<IllariState>('saludando');

  useEffect(() => {
    const t = setTimeout(() => setMascotState('idle'), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-pattern pt-16">
      {/* Background blobs */}
      <div className="absolute top-20 right-10 w-96 h-96 blob-gold pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 blob-terracotta pointer-events-none" />

      {/* Textile stripe top accent */}
      <div className="absolute top-16 left-0 right-0 textile-stripe opacity-60" />

      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 w-full py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Text */}
          <div className="flex flex-col gap-6 order-2 lg:order-1">
            {!loading && user ? (
              /* ── Logged-in Hero ── */
              <>
                <div className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-600 text-primary tracking-wide">
                    Allin p'unchay 👋
                  </span>
                </div>

                <h1 className="hero-title text-foreground">
                  Continúa{' '}
                  <span className="text-primary">aprendiendo</span>{' '}
                  <span className="shimmer-gold">Quechua</span>
                </h1>

                <p className="text-xl font-500 text-muted-foreground leading-relaxed max-w-lg">
                  Retoma donde lo dejaste. Tu camino de aprendizaje te espera.
                </p>

                {/* Progress card */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-card w-fit">
                  <div className="flex flex-col">
                    <span className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-1">Unidad actual</span>
                    <span className="text-lg font-800 text-primary">Familia</span>
                    <span className="text-sm text-muted-foreground">Módulo 3 · A1</span>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Flame size={14} className="text-orange-500" />
                      <span className="text-xs font-600 text-foreground">12 días de racha</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap size={14} className="text-amber-500" />
                      <span className="text-xs font-600 text-foreground">1,240 XP</span>
                    </div>
                    <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{ width: '42%' }} />
                    </div>
                    <span className="text-xs text-muted-foreground">42% completado</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  <Link
                    href="/camino-illari"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-primary text-primary-foreground text-base font-700 btn-primary-hover shadow-btn"
                  >
                    Continuar aprendiendo
                    <ArrowRight size={18} />
                  </Link>
                  <Link
                    href="/progress"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-card border border-border text-foreground text-base font-600 hover:bg-muted/40 transition-all duration-150"
                  >
                    Ver mi progreso
                  </Link>
                </div>
              </>
            ) : (
              /* ── Logged-out Hero ── */
              <>
                <div className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm font-600 text-primary tracking-wide">
                    Lenguas originarias del Perú
                  </span>
                </div>

                <h1 className="hero-title text-foreground">
                  Aprende.{' '}
                  <span className="text-primary">Valora.</span>{' '}
                  <span className="shimmer-gold">Preserva.</span>
                </h1>

                <p className="text-xl font-500 text-muted-foreground leading-relaxed max-w-lg">
                  Descubre el quechua, aimara y shipibo-konibo — culturas que forman parte de nuestra identidad.
                </p>

                <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
                  ILLARI es una plataforma educativa creada para acercar las lenguas originarias del Perú a las nuevas generaciones mediante aprendizaje interactivo y tecnología.
                </p>

                {/* Quechua word teaser */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border shadow-card w-fit">
                  <div className="flex flex-col">
                    <span className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-1">Quechua · Arequipa</span>
                    <span className="text-2xl font-800 text-primary">Allianchu</span>
                    <span className="text-sm text-muted-foreground">¿Cómo estás?</span>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Pronunciación</span>
                    <span className="text-sm font-600 text-foreground font-mono">a-lian-chu</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  <Link
                    href="/camino-illari"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-primary text-primary-foreground text-base font-700 btn-primary-hover shadow-btn"
                  >
                    Comenzar a aprender
                    <ArrowRight size={18} />
                  </Link>
                  <Link
                    href="/#sobre-nosotros"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-card border border-border text-foreground text-base font-600 hover:bg-muted/40 transition-all duration-150"
                  >
                    <BookOpen size={18} className="text-primary" />
                    Conocer el proyecto
                  </Link>
                </div>

                {/* Stats row */}
                <div className="flex items-center gap-6 mt-2">
                  {[
                    { value: '3', label: 'Idiomas originarios' },
                    { value: '5', label: 'Juegos interactivos' },
                    { value: '∞', label: 'Conversaciones con IA' },
                  ]?.map((stat) => (
                    <div key={`hero-stat-${stat?.label}`} className="flex flex-col">
                      <span className="text-2xl font-800 text-primary font-tabular">{stat?.value}</span>
                      <span className="text-xs text-muted-foreground font-500">{stat?.label}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right: Illari animated mascot */}
          <div className="order-1 lg:order-2 flex items-center justify-center relative">
            <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl float-gentle">
              <div className="flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 to-primary/10 blur-3xl scale-75" />
                <IllariMascot
                  state={mascotState}
                  size={380}
                  className="relative z-10 drop-shadow-2xl"
                />
              </div>

              {/* Floating card: Tutor Illari */}
              <div className="absolute top-4 -left-4 lg:-left-8 bg-card border border-border rounded-2xl shadow-card p-3 flex items-center gap-3 z-20 animate-bounce-slow">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-xl">🦙</div>
                <div>
                  <p className="text-xs font-700 text-foreground">Tutor Illari</p>
                  <p className="text-xs text-muted-foreground">¡Rimaykullayki!</p>
                </div>
              </div>

              {/* Floating card: word */}
              <div className="absolute bottom-8 -right-4 lg:-right-8 bg-card border border-border rounded-2xl shadow-card p-3 z-20">
                <p className="text-xs font-600 text-muted-foreground mb-0.5">Aimara</p>
                <p className="text-base font-800 text-primary">Kamisaraki</p>
                <p className="text-xs text-muted-foreground">¿Cómo estás?</p>
              </div>

              {/* Floating badge: games */}
              <div className="absolute top-1/2 -right-2 lg:-right-6 bg-gold/15 border border-gold/30 rounded-xl px-3 py-2 z-20">
                <p className="text-xs font-700 text-gold">🎮 5 juegos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="#FFFAF3" fillOpacity="0.6" />
        </svg>
      </div>
    </section>
  );
}