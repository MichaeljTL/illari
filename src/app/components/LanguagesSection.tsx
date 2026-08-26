'use client';

import React, { useEffect, useRef } from 'react';
import { CheckCircle, Clock } from 'lucide-react';

const languages = [
  {
    id: 'lang-quechua',
    name: 'Quechua',
    region: 'Arequipa, Cusco, Puno',
    speakers: '~4 millones',
    status: 'available',
    statusLabel: 'Disponible',
    description: 'La lengua originaria más hablada del Perú. Nuestro primer módulo se enfoca en la variante arequipeña.',
    color: 'border-forest/40 bg-forest/5',
    dot: 'bg-forest',
  },
  {
    id: 'lang-aimara',
    name: 'Aimara',
    region: 'Puno, Tacna',
    speakers: '~500 mil',
    status: 'soon',
    statusLabel: 'Próximamente',
    description: 'Lengua andina hablada en el altiplano peruano y boliviano, con una rica tradición oral.',
    color: 'border-border bg-muted/20',
    dot: 'bg-muted-foreground',
  },
  {
    id: 'lang-ashaninka',
    name: 'Asháninka',
    region: 'Junín, Ucayali',
    speakers: '~100 mil',
    status: 'soon',
    statusLabel: 'Próximamente',
    description: 'Una de las lenguas amazónicas más importantes del Perú, con una comunidad activa y viva.',
    color: 'border-border bg-muted/20',
    dot: 'bg-muted-foreground',
  },
  {
    id: 'lang-shipibo',
    name: 'Shipibo-Konibo',
    region: 'Ucayali, Loreto',
    speakers: '~35 mil',
    status: 'soon',
    statusLabel: 'Próximamente',
    description: 'Lengua amazónica conocida por su complejo sistema gramatical y su conexión con el arte textil.',
    color: 'border-border bg-muted/20',
    dot: 'bg-muted-foreground',
  },
];

export default function LanguagesSection() {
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
    <section ref={sectionRef} className="py-20 lg:py-28 bg-cream-dark/40">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        <div className="text-center max-w-xl mx-auto mb-12 section-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-600 text-primary">Lenguas originarias</span>
          </div>
          <h2 className="section-title text-foreground mb-3">Más lenguas próximamente</h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            ILLARI comenzó con el quechua arequipeño y tiene como visión expandirse a otras lenguas originarias del Perú.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {languages?.map((lang, index) => (
            <div
              key={lang?.id}
              className="section-fade-in card-hover"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className={`p-6 rounded-2xl border-2 ${lang?.color} h-full flex flex-col gap-4`}>
                {/* Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${lang?.dot}`} />
                    <span className="text-xs font-600 text-muted-foreground uppercase tracking-wide">
                      {lang?.region?.split(',')?.[0]}
                    </span>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-600 ${
                    lang?.status === 'available' ? 'badge-available' : 'badge-soon'
                  }`}>
                    {lang?.status === 'available'
                      ? <CheckCircle size={11} />
                      : <Clock size={11} />
                    }
                    {lang?.statusLabel}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <h3 className="text-xl font-800 text-foreground mb-1">{lang?.name}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{lang?.speakers} hablantes</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{lang?.description}</p>
                </div>

                {/* Region tags */}
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {lang?.region?.split(', ')?.map((region) => (
                    <span
                      key={`region-${lang?.id}-${region}`}
                      className="text-xs px-2 py-0.5 rounded-full bg-muted/60 text-muted-foreground"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}