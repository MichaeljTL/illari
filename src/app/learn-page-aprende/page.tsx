'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MessageCircle, Users, Hash, Heart, Apple, MapPin, Sun, Music, CheckCircle, Lock, Play, ArrowRight, Volume2, Globe, BookOpen } from 'lucide-react';
import { speakWord } from '@/lib/speech';

type ModuleStatus = 'completed' | 'active' | 'available' | 'locked';
type Language = 'quechua' | 'aimara' | 'shipibo';

interface Module {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  level: string;
  levelType: 'beginner' | 'intermediate' | 'advanced';
  words: number;
  completedWords: number;
  status: ModuleStatus;
  example: string;
  translation: string;
  pronunciation: string;
  culturalNote: string;
  difficulty: 1 | 2 | 3;
  imageEmoji: string;
}

const quechuaModules: Module[] = [
  {
    id: 'q-saludos',
    icon: MessageCircle,
    title: 'Saludos',
    description: 'Expresiones básicas para saludar en quechua arequipeño.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 15,
    completedWords: 15,
    status: 'completed',
    example: 'Allianchu',
    translation: '¿Cómo estás?',
    pronunciation: 'a-lian-chu',
    culturalNote: 'Los saludos son fundamentales en la cultura andina.',
    difficulty: 1,
    imageEmoji: '👋',
  },
  {
    id: 'q-presentaciones',
    icon: Users,
    title: 'Presentaciones',
    description: 'Preséntate y conoce a otras personas en quechua.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 18,
    completedWords: 18,
    status: 'completed',
    example: 'Sutiymi Lucía',
    translation: 'Mi nombre es Lucía',
    pronunciation: 'su-ti-mi',
    culturalNote: 'Presentarse en quechua es un acto de respeto.',
    difficulty: 1,
    imageEmoji: '🤝',
  },
  {
    id: 'q-numeros',
    icon: Hash,
    title: 'Números',
    description: 'Números del 1 al 100 en quechua arequipeño.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 22,
    completedWords: 22,
    status: 'completed',
    example: 'Huk, iskay, kimsa',
    translation: 'Uno, dos, tres',
    pronunciation: 'huk, is-kay, kim-sa',
    culturalNote: 'El sistema numérico quechua es decimal.',
    difficulty: 1,
    imageEmoji: '🔢',
  },
  {
    id: 'q-familia',
    icon: Heart,
    title: 'Familia',
    description: 'Palabras para los miembros de la familia y el hogar.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 20,
    completedWords: 20,
    status: 'completed',
    example: 'Mamay',
    translation: 'Mi mamá',
    pronunciation: 'ma-may',
    culturalNote: 'El ayllu (familia extendida) es la base social andina.',
    difficulty: 1,
    imageEmoji: '👨‍👩‍👧‍👦',
  },
  {
    id: 'q-alimentos',
    icon: Apple,
    title: 'Alimentos',
    description: 'Vocabulario de alimentos típicos andinos y comidas.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 25,
    completedWords: 10,
    status: 'active',
    example: 'Papa, sara',
    translation: 'Papa, maíz',
    pronunciation: 'pa-pa, sa-ra',
    culturalNote: 'La papa es originaria de los Andes — más de 1000 variedades.',
    difficulty: 2,
    imageEmoji: '🥔',
  },
  {
    id: 'q-lugares',
    icon: MapPin,
    title: 'Lugares',
    description: 'Describe y ubica lugares en el entorno andino.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 22,
    completedWords: 0,
    status: 'available',
    example: 'Hatun llaqta',
    translation: 'Ciudad grande',
    pronunciation: 'ha-tun lla-qta',
    culturalNote: 'La geografía andina tiene vocabulario único.',
    difficulty: 2,
    imageEmoji: '🏔️',
  },
  {
    id: 'q-expresiones',
    icon: Sun,
    title: 'Expresiones cotidianas',
    description: 'Frases del día a día en situaciones comunes.',
    level: 'Intermedio',
    levelType: 'intermediate',
    words: 28,
    completedWords: 0,
    status: 'available',
    example: 'Imaynallan',
    translation: '¿Qué tal?',
    pronunciation: 'i-may-na-llan',
    culturalNote: 'Las expresiones cotidianas reflejan la filosofía andina.',
    difficulty: 2,
    imageEmoji: '☀️',
  },
  {
    id: 'q-costumbres',
    icon: Music,
    title: 'Costumbres',
    description: 'Idioma, cultura y tradiciones andinas de Arequipa.',
    level: 'Avanzado',
    levelType: 'advanced',
    words: 30,
    completedWords: 0,
    status: 'available',
    example: 'Pacha Mama',
    translation: 'Madre Tierra',
    pronunciation: 'pa-cha ma-ma',
    culturalNote: 'La Pacha Mama es central en la cosmovisión andina.',
    difficulty: 3,
    imageEmoji: '🎭',
  },
];

const aimaraModules: Module[] = [
  {
    id: 'a-saludos',
    icon: MessageCircle,
    title: 'Saludos',
    description: 'Aprende a saludar en aimara, lengua del altiplano.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 12,
    completedWords: 0,
    status: 'active',
    example: 'Kamisaraki',
    translation: '¿Cómo estás?',
    pronunciation: 'ka-mi-sa-ra-ki',
    culturalNote: 'El aimara es hablado en el altiplano peruano-boliviano.',
    difficulty: 1,
    imageEmoji: '👋',
  },
  {
    id: 'a-presentaciones',
    icon: Users,
    title: 'Presentaciones',
    description: 'Preséntate en aimara y conoce a otras personas.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 14,
    completedWords: 0,
    status: 'available',
    example: 'Sutimawa...',
    translation: 'Mi nombre es...',
    pronunciation: 'su-ti-ma-wa',
    culturalNote: 'El aimara tiene una estructura gramatical única.',
    difficulty: 1,
    imageEmoji: '🤝',
  },
  {
    id: 'a-numeros',
    icon: Hash,
    title: 'Números',
    description: 'Números básicos en aimara.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 15,
    completedWords: 0,
    status: 'available',
    example: 'Maya, paya, kimsa',
    translation: 'Uno, dos, tres',
    pronunciation: 'ma-ya, pa-ya, kim-sa',
    culturalNote: 'El sistema numérico aimara también es decimal.',
    difficulty: 1,
    imageEmoji: '🔢',
  },
  {
    id: 'a-familia',
    icon: Heart,
    title: 'Familia',
    description: 'Vocabulario familiar en aimara.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 16,
    completedWords: 0,
    status: 'locked',
    example: 'Jilata',
    translation: 'Hermano mayor',
    pronunciation: 'ji-la-ta',
    culturalNote: 'La familia es central en la cultura aimara.',
    difficulty: 2,
    imageEmoji: '👨‍👩‍👧‍👦',
  },
  {
    id: 'a-alimentos',
    icon: Apple,
    title: 'Alimentos',
    description: 'Alimentos típicos del altiplano en aimara.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 18,
    completedWords: 0,
    status: 'locked',
    example: 'Chuño',
    translation: 'Papa deshidratada',
    pronunciation: 'chu-ño',
    culturalNote: 'El chuño es un alimento ancestral del altiplano.',
    difficulty: 2,
    imageEmoji: '🥔',
  },
  {
    id: 'a-naturaleza',
    icon: MapPin,
    title: 'Naturaleza',
    description: 'Palabras del entorno natural en aimara.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 20,
    completedWords: 0,
    status: 'locked',
    example: 'Quta',
    translation: 'Lago',
    pronunciation: 'qu-ta',
    culturalNote: 'El Lago Titicaca (Titiqaqa) es sagrado para los aimaras.',
    difficulty: 2,
    imageEmoji: '🏞️',
  },
];

const shipiboModules: Module[] = [
  {
    id: 's-saludos',
    icon: MessageCircle,
    title: 'Saludos',
    description: 'Primeras palabras y saludos en Shipibo-Konibo.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 10,
    completedWords: 0,
    status: 'active',
    example: 'Jakon',
    translation: 'Bien / Bueno',
    pronunciation: 'ja-kon',
    culturalNote: 'El Shipibo-Konibo es hablado en la Amazonía peruana.',
    difficulty: 1,
    imageEmoji: '👋',
  },
  {
    id: 's-presentaciones',
    icon: Users,
    title: 'Presentaciones',
    description: 'Preséntate y conoce a otros en Shipibo-Konibo.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 12,
    completedWords: 0,
    status: 'available',
    example: 'Ikax kena',
    translation: 'Mi nombre es',
    pronunciation: 'i-kax ke-na',
    culturalNote: 'El pueblo Shipibo-Konibo vive principalmente en el río Ucayali.',
    difficulty: 1,
    imageEmoji: '🤝',
  },
  {
    id: 's-numeros',
    icon: Hash,
    title: 'Números',
    description: 'Números básicos en Shipibo-Konibo.',
    level: 'Principiante',
    levelType: 'beginner',
    words: 14,
    completedWords: 0,
    status: 'available',
    example: 'Westíora, rabe, mësko',
    translation: 'Uno, dos, tres',
    pronunciation: 'wes-tí-o-ra, ra-be, mës-ko',
    culturalNote: 'El sistema numérico Shipibo tiene raíces en base 5.',
    difficulty: 1,
    imageEmoji: '🔢',
  },
  {
    id: 's-naturaleza',
    icon: Sun,
    title: 'Naturaleza',
    description: 'El mundo natural amazónico en Shipibo-Konibo.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 18,
    completedWords: 0,
    status: 'locked',
    example: 'Jene',
    translation: 'Agua / Río',
    pronunciation: 'je-ne',
    culturalNote: 'El río Ucayali es el corazón del territorio Shipibo.',
    difficulty: 2,
    imageEmoji: '🌿',
  },
  {
    id: 's-alimentos',
    icon: Apple,
    title: 'Alimentos',
    description: 'Alimentos y plantas de la Amazonía en Shipibo-Konibo.',
    level: 'Básico',
    levelType: 'intermediate',
    words: 16,
    completedWords: 0,
    status: 'locked',
    example: 'Bimi',
    translation: 'Fruta',
    pronunciation: 'bi-mi',
    culturalNote: 'La yuca (oa) es el alimento base de la dieta Shipibo.',
    difficulty: 2,
    imageEmoji: '🍎',
  },
  {
    id: 's-cosmovisión',
    icon: Music,
    title: 'Cosmovisión',
    description: 'Espiritualidad, arte y tradición Shipibo-Konibo.',
    level: 'Avanzado',
    levelType: 'advanced',
    words: 20,
    completedWords: 0,
    status: 'locked',
    example: 'Koshi',
    translation: 'Fuerza / Poder',
    pronunciation: 'ko-shi',
    culturalNote: 'Los diseños kené Shipibo representan la visión del cosmos.',
    difficulty: 3,
    imageEmoji: '🎨',
  },
];

const statusConfig: Record<ModuleStatus, { label: string; color: string; icon: React.ElementType }> = {
  completed: { label: 'Completado', color: 'bg-forest/10 text-forest border-forest/20 border', icon: CheckCircle },
  active: { label: 'En progreso', color: 'bg-primary/10 text-primary border-primary/20 border', icon: Play },
  available: { label: 'Disponible', color: 'bg-gold/10 text-gold border-gold/20 border', icon: Play },
  locked: { label: 'Bloqueado', color: 'bg-muted/60 text-muted-foreground border-border border', icon: Lock },
};

const difficultyLabel: Record<number, string> = { 1: 'Nivel 1', 2: 'Nivel 2', 3: 'Nivel 3' };
const difficultyColor: Record<number, string> = {
  1: 'bg-emerald-100 text-emerald-700',
  2: 'bg-amber-100 text-amber-700',
  3: 'bg-red-100 text-red-700',
};

export default function LearnPage() {
  const [language, setLanguage] = useState<Language>('quechua');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [speakingModule, setSpeakingModule] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const modules =
    language === 'quechua'
      ? quechuaModules
      : language === 'aimara'
      ? aimaraModules
      : shipiboModules;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.section-fade-in');
    els?.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [language]);

  const totalWords = modules.reduce((s, m) => s + m.words, 0);
  const completedWords = modules.reduce((s, m) => s + m.completedWords, 0);

  const handleSpeak = (module: Module) => {
    setSpeakingModule(module.id);
    const started = speakWord(module.example, language, {
      onEnd: () => setSpeakingModule(null),
      onError: () => setSpeakingModule(null),
    });

    if (!started) setSpeakingModule(null);
  };

  return (
    <main className="bg-andean-gradient min-h-screen">
      <Navbar />
      <div className="pt-16" ref={sectionRef}>
        {/* Header */}
        <div className="bg-card border-b border-border">
          <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 py-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <BookOpen size={14} className="text-primary" />
              <span className="text-sm font-600 text-primary">Módulos de aprendizaje</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-800 text-foreground mb-2">Aprende lenguas originarias</h1>
            <p className="text-base text-muted-foreground mb-6">Selecciona un idioma y comienza tu viaje de aprendizaje</p>

            {/* Language switcher */}
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setLanguage('quechua')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-700 border-2 transition-all ${
                  language === 'quechua' ? 'bg-primary text-primary-foreground border-primary shadow-btn' : 'bg-card border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                <Globe size={16} />
                Quechua
                <span className="px-2 py-0.5 rounded-full bg-forest/20 text-forest text-xs font-700">Disponible</span>
              </button>
              <button
                onClick={() => setLanguage('aimara')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-700 border-2 transition-all ${
                  language === 'aimara' ? 'bg-primary text-primary-foreground border-primary shadow-btn' : 'bg-card border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                <Globe size={16} />
                Aimara
                <span className="px-2 py-0.5 rounded-full bg-gold/20 text-gold text-xs font-700">Nuevo</span>
              </button>
              <button
                onClick={() => setLanguage('shipibo')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-700 border-2 transition-all ${
                  language === 'shipibo' ? 'bg-primary text-primary-foreground border-primary shadow-btn' : 'bg-card border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                <Globe size={16} />
                Shipibo-Konibo
                <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-700">Nuevo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mt-6">
              <div className="flex flex-col">
                <span className="text-2xl font-800 text-primary">{modules.length}</span>
                <span className="text-xs text-muted-foreground">Módulos</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-800 text-primary">{totalWords}</span>
                <span className="text-xs text-muted-foreground">Palabras</span>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="flex flex-col">
                <span className="text-2xl font-800 text-primary">{completedWords}</span>
                <span className="text-xs text-muted-foreground">Aprendidas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Module grid */}
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 py-10">
          <div className="mb-6 section-fade-in">
            <h2 className="text-xl font-700 text-foreground">
              Módulos de{' '}
              {language === 'quechua' ?'Quechua Arequipeño'
                : language === 'aimara' ?'Aimara' :'Shipibo-Konibo'}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {language === 'quechua' ?'Quechua hablado en la región de Arequipa, Perú'
                : language === 'aimara' ?'Lengua del altiplano peruano-boliviano' :'Lengua amazónica del pueblo Shipibo-Konibo, río Ucayali'}
            </p>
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
                  <div className="p-5 flex flex-col gap-4 flex-1">
                    {/* Top row */}
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${isLocked ? 'bg-muted/60' : 'bg-primary/10'}`}>
                        {module.imageEmoji}
                      </div>
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-600 ${statusConfig[module.status].color}`}>
                        <StatusIcon size={11} />
                        {statusConfig[module.status].label}
                      </div>
                    </div>

                    {/* Title & description */}
                    <div>
                      <h3 className="text-base font-700 text-foreground mb-1">{module.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{module.description}</p>
                    </div>

                    {/* Badges */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs font-600 px-2.5 py-1 rounded-full ${
                        module.levelType === 'beginner' ? 'badge-beginner' : module.levelType === 'intermediate' ? 'badge-intermediate' : 'bg-red-100 text-red-700'
                      }`}>
                        {module.level}
                      </span>
                      <span className={`text-xs font-600 px-2.5 py-1 rounded-full ${difficultyColor[module.difficulty]}`}>
                        {difficultyLabel[module.difficulty]}
                      </span>
                    </div>

                    {/* Progress */}
                    {!isLocked && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-xs text-muted-foreground">{module.words} palabras</span>
                          <span className="text-xs font-600 text-primary font-tabular">{progress}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                          <div className="h-full rounded-full bg-primary progress-bar-fill" style={{ width: `${progress}%` }} />
                        </div>
                      </div>
                    )}

                    {/* Example word */}
                    <div className="flex items-stretch rounded-xl bg-muted/40 border border-border hover:bg-muted/60 transition-colors duration-150 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setExpandedCard(isExpanded ? null : module.id)}
                        className="flex-1 p-3 text-left"
                        aria-expanded={isExpanded}
                        aria-controls={`module-details-${module.id}`}
                      >
                        <div>
                          <p className="text-sm font-700 text-primary">{module.example}</p>
                          <p className="text-xs text-muted-foreground">{module.translation}</p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSpeak(module)}
                        className={`w-12 flex items-center justify-center border-l border-border transition-colors ${
                          speakingModule === module.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-primary/10 hover:text-primary'
                        }`}
                        aria-label={`Escuchar ${module.example}`}
                        title={`Escuchar ${module.example}`}
                      >
                        <Volume2 size={17} className={speakingModule === module.id ? 'animate-pulse' : ''} />
                      </button>
                    </div>

                    {/* Expanded */}
                    {isExpanded && (
                      <div id={`module-details-${module.id}`} className="p-3 rounded-xl bg-gold/8 border border-gold/20 flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-600 text-muted-foreground">Pronunciación:</span>
                          <span className="text-xs font-700 text-foreground font-mono">{module.pronunciation}</span>
                        </div>
                        <p className="text-xs text-muted-foreground italic">{module.culturalNote}</p>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="px-5 pb-5">
                    {isLocked ? (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Lock size={12} />
                        Completa módulos anteriores
                      </div>
                    ) : (
                      <Link
                        href={`/lesson-detail-page?language=${language}&module=${module.id}`}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn"
                      >
                        {module.status === 'completed' ? 'Repasar' : 'Comenzar'}
                        <ArrowRight size={14} />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Games CTA */}
          <div className="mt-12 p-6 rounded-2xl bg-foreground text-primary-foreground flex flex-col sm:flex-row items-center justify-between gap-4 section-fade-in">
            <div className="flex items-center gap-4">
              <span className="text-4xl">🎮</span>
              <div>
                <h3 className="text-lg font-700">¿Listo para practicar?</h3>
                <p className="text-sm text-muted/70">Refuerza lo aprendido con juegos interactivos</p>
              </div>
            </div>
            <Link
              href="/games"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn shrink-0"
            >
              Ir a los juegos
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
