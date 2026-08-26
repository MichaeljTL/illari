import React from 'react';
import { BookOpen, Star, Flame, Trophy } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const progressStats = [
  { id: 'stat-lecciones', icon: BookOpen, value: '4 / 8', label: 'Lecciones completadas', color: 'text-primary', bg: 'bg-primary/10' },
  { id: 'stat-palabras', icon: Star, value: '32', label: 'Palabras aprendidas', color: 'text-gold', bg: 'bg-gold/10' },
  { id: 'stat-racha', icon: Flame, value: '5 días', label: 'Racha actual', color: 'text-terracotta-light', bg: 'bg-primary/8' },
  { id: 'stat-insignias', icon: Trophy, value: '3', label: 'Insignias obtenidas', color: 'text-forest', bg: 'bg-forest/10' },
];

export default function LearnHeader() {
  return (
    <section className="py-12 lg:py-16 border-b border-border bg-card/50">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        {/* Title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <span className="text-sm font-600 text-primary">Quechua · Arequipa</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-800 text-foreground mb-2 tracking-tight">
            Aprende Quechua
          </h1>
          <p className="text-base text-muted-foreground max-w-lg leading-relaxed">
            Explora los módulos disponibles, continúa donde lo dejaste y avanza a tu propio ritmo.
          </p>
        </div>

        {/* Progress stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {progressStats?.map((stat) => {
            const Icon = stat?.icon;
            return (
              <div key={stat?.id} className="p-4 rounded-xl bg-card border border-border shadow-card flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg ${stat?.bg} flex items-center justify-center shrink-0`}>
                  <Icon size={20} className={stat?.color} />
                </div>
                <div>
                  <p className={`text-xl font-800 font-tabular ${stat?.color}`}>{stat?.value}</p>
                  <p className="text-xs text-muted-foreground font-500">{stat?.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Overall progress bar */}
        <div className="mt-6 p-4 rounded-xl bg-card border border-border shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-600 text-foreground">Progreso general</span>
            <span className="text-sm font-700 text-primary font-tabular">50%</span>
          </div>
          <div className="h-3 rounded-full bg-muted overflow-hidden">
            <div className="h-full w-1/2 rounded-full bg-primary progress-bar-fill" />
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-muted-foreground">4 de 8 módulos completados</span>
            <span className="text-xs text-muted-foreground">Continúa con: Alimentos</span>
          </div>
        </div>
      </div>
    </section>
  );
}