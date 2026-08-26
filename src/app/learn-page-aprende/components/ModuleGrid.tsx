'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MessageCircle, Users, Hash, Heart, Apple, MapPin, Sun, Music,
  CheckCircle, Lock, Play, ArrowRight, Volume2
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


type ModuleStatus = 'completed' | 'active' | 'available' | 'locked';

interface Module {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  level: string;
  levelType: 'beginner' | 'intermediate';
  words: number;
  completedWords: number;
  status: ModuleStatus;
  example: string;
  translation: string;
  pronunciation: string;
  culturalNote: string;
}

const modules: Module[] = [
  {
    id: 'module-saludos',
    icon: MessageCircle,
    title: 'Saludos',
    description: 'Aprende expresiones básicas para saludar en quechua. El punto de partida perfecto para comenzar.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 12,
    completedWords: 12,
    status: 'completed',
    example: 'Allianchu',
    translation: '¿Cómo estás?',
    pronunciation: 'a-lian-chu',
    culturalNote: 'En la cultura andina, los saludos son fundamentales para el respeto comunitario.',
  },
  {
    id: 'module-presentaciones',
    icon: Users,
    title: 'Presentaciones',
    description: 'Aprende a presentarte y conocer a otras personas en quechua arequipeño.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 10,
    completedWords: 10,
    status: 'completed',
    example: 'Sutiymi Lucía',
    translation: 'Mi nombre es Lucía',
    pronunciation: 'su-ti-mi',
    culturalNote: 'Presentarse en quechua es un acto de respeto y conexión cultural.',
  },
  {
    id: 'module-numeros',
    icon: Hash,
    title: 'Números',
    description: 'Aprende los números básicos del quechua. Esenciales para el comercio y la vida diaria.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 15,
    completedWords: 15,
    status: 'completed',
    example: 'Huk, iskay, kimsa',
    translation: 'Uno, dos, tres',
    pronunciation: 'huk, is-kay, kim-sa',
    culturalNote: 'Los números quechuas tienen raíces en el sistema decimal andino.',
  },
  {
    id: 'module-familia',
    icon: Heart,
    title: 'Familia',
    description: 'Aprende palabras relacionadas con la familia, el hogar y los vínculos afectivos.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 14,
    completedWords: 14,
    status: 'completed',
    example: 'Mamay',
    translation: 'Mi mamá',
    pronunciation: 'ma-may',
    culturalNote: 'La familia (ayllu) es la base de la organización social andina.',
  },
  {
    id: 'module-alimentos',
    icon: Apple,
    title: 'Alimentos',
    description: 'Conoce vocabulario relacionado con alimentos típicos andinos y comidas tradicionales.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 18,
    completedWords: 0,
    status: 'active',
    example: 'Papa, sara',
    translation: 'Papa, maíz',
    pronunciation: 'pa-pa, sa-ra',
    culturalNote: 'La papa es originaria de los Andes y el quechua tiene más de 1000 nombres para sus variedades.',
  },
  {
    id: 'module-lugares',
    icon: MapPin,
    title: 'Lugares',
    description: 'Aprende palabras para describir y ubicar lugares en el entorno andino y cotidiano.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 16,
    completedWords: 0,
    status: 'available',
    example: 'Hatun llaqta',
    translation: 'Ciudad grande',
    pronunciation: 'ha-tun lla-qta',
    culturalNote: 'La geografía andina tiene un vocabulario único para describir montañas, valles y ríos.',
  },
  {
    id: 'module-expresiones',
    icon: Sun,
    title: 'Expresiones cotidianas',
    description: 'Aprende expresiones del día a día utilizadas en situaciones comunes y conversaciones.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 20,
    completedWords: 0,
    status: 'locked',
    example: 'Imaynallan',
    translation: '¿Qué tal?',
    pronunciation: 'i-may-na-llan',
    culturalNote: 'Las expresiones cotidianas reflejan la filosofía de vida andina.',
  },
  {
    id: 'module-costumbres',
    icon: Music,
    title: 'Costumbres',
    description: 'Relaciona el idioma con la cultura, festividades y tradiciones andinas de Arequipa.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 13,
    completedWords: 0,
    status: 'locked',
    example: 'Pacha Mama',
    translation: 'Madre Tierra',
    pronunciation: 'pa-cha ma-ma',
    culturalNote: 'La Pacha Mama es un concepto central en la cosmovisión andina.',
  },
];

const statusConfig: Record<ModuleStatus, { label: string; color: string; icon: React.ElementType }> = {
  completed: { label: 'Completado', color: 'badge-available', icon: CheckCircle },
  active: { label: 'En progreso', color: 'bg-primary/10 text-primary border-primary/20 border', icon: Play },
  available: { label: 'Disponible', color: 'badge-soon', icon: Play },
  locked: { label: 'Bloqueado', color: 'bg-muted/60 text-muted-foreground border-border border', icon: Lock },
};

export default function ModuleGrid() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  return (
    <section className="py-10 lg:py-14">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16">
        <div className="mb-6">
          <h2 className="text-xl font-700 text-foreground">Módulos de Quechua Arequipeño</h2>
          <p className="text-sm text-muted-foreground mt-1">8 módulos · 118 palabras en total</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {modules.map((module) => {
            const Icon = module.icon;
            const StatusIcon = statusConfig[module.status].icon;
            const isExpanded = expandedCard === module.id;
            const isLocked = module.status === 'locked';
            const progress = module.words > 0 ? Math.round((module.completedWords / module.words) * 100) : 0;

            return (
              <div
                key={module.id}
                className={`rounded-2xl border bg-card shadow-card flex flex-col transition-all duration-200 ${
                  isLocked ? 'opacity-60' : 'card-hover'
                } ${isExpanded ? 'ring-2 ring-primary/30' : ''}`}
              >
                {/* Card header */}
                <div className="p-5 flex flex-col gap-4 flex-1">
                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isLocked ? 'bg-muted/60' : 'bg-primary/10'
                    }`}>
                      <Icon size={24} className={isLocked ? 'text-muted-foreground' : 'text-primary'} />
                    </div>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-600 ${statusConfig[module.status].color}`}>
                      <StatusIcon size={11} />
                      {statusConfig[module.status].label}
                    </div>
                  </div>

                  {/* Title & description */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-700 text-foreground">{module.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{module.description}</p>
                  </div>

                  {/* Level badge */}
                  <span className={`w-fit text-xs font-600 px-2.5 py-1 rounded-full ${
                    module.levelType === 'beginner' ? 'badge-beginner' : 'badge-intermediate'
                  }`}>
                    {module.level}
                  </span>

                  {/* Progress */}
                  {!isLocked && (
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-muted-foreground">{module.words} palabras</span>
                        <span className="text-xs font-600 text-primary font-tabular">{progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary progress-bar-fill"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Example word */}
                  <button
                    onClick={() => setExpandedCard(isExpanded ? null : module.id)}
                    className="p-3 rounded-xl bg-muted/40 border border-border text-left hover:bg-muted/60 transition-colors duration-150"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-700 text-primary">{module.example}</p>
                        <p className="text-xs text-muted-foreground">{module.translation}</p>
                      </div>
                      <Volume2 size={14} className="text-muted-foreground shrink-0" />
                    </div>
                  </button>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="p-3 rounded-xl bg-gold/8 border border-gold/20 flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-600 text-muted-foreground">Pronunciación:</span>
                        <span className="text-xs font-700 text-foreground font-mono">/{module.pronunciation}/</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed italic">{module.culturalNote}</p>
                    </div>
                  )}
                </div>

                {/* Card footer */}
                <div className="px-5 pb-5">
                  {isLocked ? (
                    <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted/60 border border-border text-sm text-muted-foreground justify-center">
                      <Lock size={14} />
                      Completa módulos anteriores
                    </div>
                  ) : (
                    <Link
                      href="/lesson-detail-page"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-600 btn-primary-hover shadow-btn w-full"
                    >
                      {module.status === 'completed' ? 'Repasar' : 'Aprender'}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Badges section */}
        <div className="mt-14">
          <h2 className="text-xl font-700 text-foreground mb-6">Mi progreso</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress card */}
            <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
              <h3 className="text-base font-700 text-foreground mb-5">Estadísticas</h3>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { id: 'prog-lecciones', label: 'Lecciones', value: '4 / 8', color: 'text-primary' },
                  { id: 'prog-palabras', label: 'Palabras', value: '32', color: 'text-gold' },
                  { id: 'prog-racha', label: 'Racha', value: '5 días', color: 'text-forest' },
                ].map((item) => (
                  <div key={item.id} className="text-center p-3 rounded-xl bg-muted/30">
                    <p className={`text-xl font-800 font-tabular ${item.color}`}>{item.value}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-600 text-foreground">Progreso general</span>
                  <span className="text-sm font-700 text-primary">50%</span>
                </div>
                <div className="h-3 rounded-full bg-muted overflow-hidden">
                  <div className="h-full w-1/2 rounded-full bg-primary progress-bar-fill" />
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="p-6 rounded-2xl bg-card border border-border shadow-card">
              <h3 className="text-base font-700 text-foreground mb-5">Insignias</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'badge-primeros-pasos', label: 'Primeros pasos', emoji: '🌅', earned: true, desc: 'Completaste tu primera lección' },
                  { id: 'badge-primeras-palabras', label: 'Primeras palabras', emoji: '📚', earned: true, desc: 'Aprendiste 10 palabras' },
                  { id: 'badge-explorador', label: 'Explorador cultural', emoji: '🏔️', earned: true, desc: 'Exploraste contenido cultural' },
                  { id: 'badge-aprendiz', label: 'Aprendiz de Quechua', emoji: '⭐', earned: false, desc: 'Completa 6 módulos' },
                ].map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl border flex items-start gap-3 ${
                      badge.earned
                        ? 'bg-gold/8 border-gold/25' :'bg-muted/30 border-border opacity-50'
                    }`}
                  >
                    <span className="text-2xl">{badge.emoji}</span>
                    <div>
                      <p className="text-sm font-700 text-foreground leading-tight">{badge.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{badge.desc}</p>
                      {!badge.earned && (
                        <span className="text-xs text-muted-foreground/70 mt-1 block">Bloqueado</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}