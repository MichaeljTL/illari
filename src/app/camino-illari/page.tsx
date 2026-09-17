'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import IllariMascot from '@/components/IllariMascot';
import { useAuth } from '@/contexts/AuthContext';
import { Lock, CheckCircle, Star, Gamepad2, Bot, BookOpen, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

type Language = 'quechua' | 'aimara' | 'shipibo';
type NodeType = 'lesson' | 'challenge' | 'game' | 'ai' | 'locked';
type NodeStatus = 'completed' | 'active' | 'available' | 'locked';

interface PathNode {
  id: string;
  type: NodeType;
  title: string;
  subtitle?: string;
  status: NodeStatus;
  xpReward: number;
  emoji: string;
  isSpecial?: boolean;
}

interface LevelPath {
  id: string;
  levelCode: string;
  title: string;
  description: string;
  nodes: PathNode[];
  isExpanded?: boolean;
}

// ─── Language Config ──────────────────────────────────────────────────────────

const LANGUAGE_CONFIG = {
  quechua: {
    label: 'Quechua',
    subtitle: 'Quechua Cusco-Collao',
    region: 'Cusco, Puno, Arequipa',
    family: 'Familia Quechua',
    color: 'from-[#C1440E] to-[#F5A623]',
    bgLight: 'bg-[#FFF0E8]',
    border: 'border-[#C1440E]',
    text: 'text-[#C1440E]',
    badge: 'bg-[#FFF0E8] text-[#C1440E] border-[#F5C4A8]',
    emoji: '🏔️',
    description: 'El idioma del Imperio Inca, hablado por más de 8 millones de personas en los Andes.',
  },
  aimara: {
    label: 'Aimara',
    subtitle: 'Aimara Central',
    region: 'Puno, Tacna, Moquegua',
    family: 'Familia Aimara',
    color: 'from-[#3D6B4F] to-[#6DB88A]',
    bgLight: 'bg-[#EDF6F0]',
    border: 'border-[#3D6B4F]',
    text: 'text-[#3D6B4F]',
    badge: 'bg-[#EDF6F0] text-[#3D6B4F] border-[#B7DEC9]',
    emoji: '🌊',
    description: 'La lengua del altiplano andino, hablada a orillas del Lago Titicaca.',
  },
  shipibo: {
    label: 'Shipibo-Konibo',
    subtitle: 'Shipibo-Konibo del Ucayali',
    region: 'Ucayali, Loreto',
    family: 'Familia Pano',
    color: 'from-[#4338CA] to-[#818CF8]',
    bgLight: 'bg-[#EEF2FF]',
    border: 'border-[#4338CA]',
    text: 'text-[#4338CA]',
    badge: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
    emoji: '🌿',
    description: 'La lengua del pueblo del río Ucayali, conocida por sus diseños kené sagrados.',
  },
};

// ─── Path Data ────────────────────────────────────────────────────────────────

const QUECHUA_PATH: LevelPath[] = [
  {
    id: 'q-a1',
    levelCode: 'A1',
    title: 'Nivel Inicial A1',
    description: 'Primeras palabras y saludos básicos',
    nodes: [
      { id: 'q-a1-1', type: 'lesson', title: 'Saludos', subtitle: 'Hola, ¿cómo estás?', status: 'completed', xpReward: 30, emoji: '👋' },
      { id: 'q-a1-2', type: 'lesson', title: 'Presentarse', subtitle: 'Mi nombre es...', status: 'completed', xpReward: 30, emoji: '🤝' },
      { id: 'q-a1-3', type: 'challenge', title: 'Desafío Cultural', subtitle: 'Saludos andinos', status: 'completed', xpReward: 50, emoji: '⭐', isSpecial: true },
      { id: 'q-a1-4', type: 'lesson', title: 'Familia', subtitle: 'El ayllu andino', status: 'active', xpReward: 30, emoji: '👨‍👩‍👧‍👦' },
      { id: 'q-a1-5', type: 'lesson', title: 'Números', subtitle: 'Del 1 al 20', status: 'available', xpReward: 30, emoji: '🔢' },
      { id: 'q-a1-6', type: 'game', title: 'Sala Andina', subtitle: 'Juego cultural', status: 'available', xpReward: 60, emoji: '🎮', isSpecial: true },
      { id: 'q-a1-7', type: 'lesson', title: 'Alimentos', subtitle: 'Comidas andinas', status: 'locked', xpReward: 40, emoji: '🥔' },
      { id: 'q-a1-8', type: 'ai', title: 'Mercado Andino', subtitle: 'Role-play con Illari', status: 'locked', xpReward: 80, emoji: '🤖', isSpecial: true },
    ],
  },
  {
    id: 'q-a2',
    levelCode: 'A2',
    title: 'Nivel Básico A2',
    description: 'Conversaciones simples del día a día',
    nodes: [
      { id: 'q-a2-1', type: 'lesson', title: 'Lugares', subtitle: 'El entorno andino', status: 'locked', xpReward: 40, emoji: '🏔️' },
      { id: 'q-a2-2', type: 'lesson', title: 'Expresiones', subtitle: 'Frases cotidianas', status: 'locked', xpReward: 40, emoji: '☀️' },
      { id: 'q-a2-3', type: 'ai', title: 'Inti Raymi', subtitle: 'Festival del Sol', status: 'locked', xpReward: 100, emoji: '☀️', isSpecial: true },
      { id: 'q-a2-4', type: 'lesson', title: 'Costumbres', subtitle: 'Tradiciones andinas', status: 'locked', xpReward: 50, emoji: '🎭' },
      { id: 'q-a2-5', type: 'challenge', title: 'Trivia Cultural', subtitle: 'Pon a prueba tu conocimiento', status: 'locked', xpReward: 70, emoji: '🏆', isSpecial: true },
    ],
  },
];

const AIMARA_PATH: LevelPath[] = [
  {
    id: 'a-a1',
    levelCode: 'A1',
    title: 'Nivel Inicial A1',
    description: 'Primeras palabras en aimara',
    nodes: [
      { id: 'a-a1-1', type: 'lesson', title: 'Saludos', subtitle: 'Kamisaraki', status: 'active', xpReward: 30, emoji: '👋' },
      { id: 'a-a1-2', type: 'lesson', title: 'Presentarse', subtitle: 'Sutimawa...', status: 'available', xpReward: 30, emoji: '🤝' },
      { id: 'a-a1-3', type: 'lesson', title: 'Naturaleza', subtitle: 'El lago y la montaña', status: 'locked', xpReward: 40, emoji: '🌊' },
      { id: 'a-a1-4', type: 'ai', title: 'Lago Titicaca', subtitle: 'Role-play cultural', status: 'locked', xpReward: 80, emoji: '🤖', isSpecial: true },
    ],
  },
];

const SHIPIBO_PATH: LevelPath[] = [
  {
    id: 's-a1',
    levelCode: 'A1',
    title: 'Nivel Inicial A1',
    description: 'Primeras palabras en shipibo-konibo',
    nodes: [
      { id: 's-a1-1', type: 'lesson', title: 'Saludos', subtitle: 'Jakon shinan', status: 'active', xpReward: 30, emoji: '👋' },
      { id: 's-a1-2', type: 'lesson', title: 'Naturaleza', subtitle: 'El río y la selva', status: 'available', xpReward: 40, emoji: '🌿' },
      { id: 's-a1-3', type: 'ai', title: 'Festival Tsimiki', subtitle: 'Role-play cultural', status: 'locked', xpReward: 80, emoji: '🤖', isSpecial: true },
      { id: 's-a1-4', type: 'ai', title: 'Sanación Chamánica', subtitle: 'Ceremonia sagrada', status: 'locked', xpReward: 100, emoji: '🌙', isSpecial: true },
    ],
  },
];

const PATHS: Record<Language, LevelPath[]> = {
  quechua: QUECHUA_PATH,
  aimara: AIMARA_PATH,
  shipibo: SHIPIBO_PATH,
};

// ─── Node Component ───────────────────────────────────────────────────────────

function PathNodeCard({ node, langConfig }: { node: PathNode; langConfig: typeof LANGUAGE_CONFIG.quechua }) {
  const isLocked = node.status === 'locked';
  const isCompleted = node.status === 'completed';
  const isActive = node.status === 'active';

  const typeConfig = {
    lesson: { icon: BookOpen, label: 'Lección', href: '/lesson-detail-page' },
    challenge: { icon: Star, label: 'Desafío', href: '/games' },
    game: { icon: Gamepad2, label: 'Juego', href: '/games' },
    ai: { icon: Bot, label: 'IA', href: '/games' },
    locked: { icon: Lock, label: 'Bloqueado', href: '#' },
  };

  const config = typeConfig[node.type];
  const TypeIcon = config.icon;

  const cardContent = (
    <div className={`relative flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 ${
      isLocked
        ? 'border-border bg-muted/30 opacity-60 cursor-not-allowed'
        : isCompleted
        ? `border-green-300 bg-green-50/50 hover:shadow-md`
        : isActive
        ? `${langConfig.border} ${langConfig.bgLight} shadow-md hover:shadow-lg cursor-pointer`
        : `border-border bg-card hover:${langConfig.border} hover:shadow-md cursor-pointer`
    } ${node.isSpecial && !isLocked ? 'ring-2 ring-offset-1 ring-amber-300/50' : ''}`}>

      {/* Node icon */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-xl ${
        isLocked ? 'bg-muted' :
        isCompleted ? 'bg-green-100' :
        isActive ? `bg-gradient-to-br ${langConfig.color} text-white` :
        'bg-muted/60'
      }`}>
        {isLocked ? <Lock size={18} className="text-muted-foreground" /> :
         isCompleted ? <CheckCircle size={20} className="text-green-600" /> :
         <span>{node.emoji}</span>}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <p className={`text-sm font-700 ${isLocked ? 'text-muted-foreground' : 'text-foreground'}`}>
            {node.title}
          </p>
          {node.isSpecial && !isLocked && (
            <span className="text-xs px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 border border-amber-200 font-600">
              ★ Especial
            </span>
          )}
        </div>
        {node.subtitle && (
          <p className="text-xs text-muted-foreground">{node.subtitle}</p>
        )}
        <div className="flex items-center gap-2 mt-1">
          <span className={`text-xs px-2 py-0.5 rounded-full font-500 ${
            node.type === 'lesson' ? 'bg-blue-50 text-blue-600' :
            node.type === 'game' ? 'bg-purple-50 text-purple-600' :
            node.type === 'ai' ? 'bg-indigo-50 text-indigo-600' :
            node.type === 'challenge'? 'bg-amber-50 text-amber-600' : 'bg-muted text-muted-foreground'
          }`}>
            <TypeIcon size={10} className="inline mr-1" />
            {config.label}
          </span>
          <span className="text-xs text-muted-foreground font-500">+{node.xpReward} XP</span>
        </div>
      </div>

      {/* Arrow */}
      {!isLocked && (
        <ChevronRight size={16} className={`shrink-0 ${isActive ? langConfig.text : 'text-muted-foreground'}`} />
      )}

      {/* Active pulse */}
      {isActive && (
        <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-br ${langConfig.color} animate-pulse`} />
      )}
    </div>
  );

  if (isLocked) return cardContent;

  return (
    <Link href={config.href}>
      {cardContent}
    </Link>
  );
}

// ─── Level Section ────────────────────────────────────────────────────────────

function LevelSection({ level, langConfig, defaultExpanded }: {
  level: LevelPath;
  langConfig: typeof LANGUAGE_CONFIG.quechua;
  defaultExpanded: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const completedCount = level.nodes.filter(n => n.status === 'completed').length;
  const totalCount = level.nodes.length;
  const progress = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="mb-6">
      {/* Level header */}
      <button
        onClick={() => setExpanded(e => !e)}
        className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 ${langConfig.border} ${langConfig.bgLight} mb-3 hover:opacity-90 transition-opacity`}
      >
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${langConfig.color} flex items-center justify-center text-white font-800 text-sm`}>
            {level.levelCode}
          </div>
          <div className="text-left">
            <p className="text-sm font-700 text-foreground">{level.title}</p>
            <p className="text-xs text-muted-foreground">{level.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-600 text-foreground">{completedCount}/{totalCount}</p>
            <div className="w-16 h-1.5 rounded-full bg-white/60 overflow-hidden mt-1">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${langConfig.color}`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          {expanded ? <ChevronUp size={16} className={langConfig.text} /> : <ChevronDown size={16} className={langConfig.text} />}
        </div>
      </button>

      {/* Nodes */}
      {expanded && (
        <div className="pl-4 border-l-2 border-dashed border-border ml-5 flex flex-col gap-3">
          {level.nodes.map((node, idx) => (
            <div key={node.id} className="relative">
              {/* Connector dot */}
              <div className={`absolute -left-[21px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 ${
                node.status === 'completed' ? 'bg-green-400 border-green-400' :
                node.status === 'active' ? `bg-gradient-to-br ${langConfig.color} border-white shadow-sm` :
                'bg-white border-border'
              }`} />
              <PathNodeCard node={node} langConfig={langConfig} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function CaminoIllariPage() {
  const { user } = useAuth();
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('quechua');
  const [mascotState, setMascotState] = useState<'saludando' | 'leyendo' | 'idle'>('saludando');

  useEffect(() => {
    const t = setTimeout(() => setMascotState('leyendo'), 2400);
    return () => clearTimeout(t);
  }, []);

  const langConfig = LANGUAGE_CONFIG[selectedLanguage];
  const path = PATHS[selectedLanguage];

  const totalCompleted = path.flatMap(l => l.nodes).filter(n => n.status === 'completed').length;
  const totalNodes = path.flatMap(l => l.nodes).length;
  const overallProgress = Math.round((totalCompleted / totalNodes) * 100);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10">

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">🗺️</span>
                <h1 className="text-3xl font-800 text-foreground tracking-tight">Camino de Illari</h1>
              </div>
              <p className="text-muted-foreground text-sm ml-12">
                Tu ruta de aprendizaje estructurada. Sigue el camino y avanza paso a paso.
              </p>
            </div>

            {/* Mascot */}
            <div className="hidden lg:flex items-center gap-4 bg-card border border-border rounded-2xl p-4 shadow-sm">
              <IllariMascot state={mascotState} size={80} />
              <div>
                <p className="text-sm font-700 text-foreground">¡Sigue el camino!</p>
                <p className="text-xs text-muted-foreground max-w-[180px]">
                  Cada lección te acerca más a dominar el idioma.
                </p>
              </div>
            </div>
          </div>

          {/* Language selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
            {(Object.entries(LANGUAGE_CONFIG) as [Language, typeof LANGUAGE_CONFIG.quechua][]).map(([lang, config]) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`p-4 rounded-2xl border-2 text-left transition-all duration-200 ${
                  selectedLanguage === lang
                    ? `${config.border} ${config.bgLight} shadow-md`
                    : 'border-border bg-card hover:border-border/60'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{config.emoji}</span>
                  <div>
                    <p className="text-sm font-700 text-foreground">{config.label}</p>
                    <p className="text-xs text-muted-foreground">{config.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{config.region}</span>
                  <span>·</span>
                  <span>{config.family}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Language info + progress bar */}
          <div className={`p-5 rounded-2xl border-2 ${langConfig.border} ${langConfig.bgLight} mb-8`}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{langConfig.emoji}</span>
                  <h2 className="text-lg font-800 text-foreground">{langConfig.label}</h2>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-600 ${langConfig.badge}`}>
                    {langConfig.family}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground max-w-lg">{langConfig.description}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-2xl font-800 text-foreground">{overallProgress}%</p>
                <p className="text-xs text-muted-foreground">{totalCompleted}/{totalNodes} completados</p>
                <div className="w-32 h-2 rounded-full bg-white/60 overflow-hidden mt-1 ml-auto">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${langConfig.color} transition-all duration-500`}
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Path */}
          <div className="max-w-2xl mx-auto">
            {path.map((level, idx) => (
              <LevelSection
                key={level.id}
                level={level}
                langConfig={langConfig}
                defaultExpanded={idx === 0}
              />
            ))}
          </div>

          {/* CTA for non-logged users */}
          {!user && (
            <div className="max-w-2xl mx-auto mt-8 p-6 rounded-2xl bg-card border border-border text-center shadow-sm">
              <p className="text-lg font-700 text-foreground mb-2">¡Guarda tu progreso!</p>
              <p className="text-sm text-muted-foreground mb-4">
                Crea una cuenta gratuita para guardar tu avance, ganar XP y desbloquear logros.
              </p>
              <div className="flex gap-3 justify-center">
                <Link
                  href="/register"
                  className={`px-6 py-3 rounded-xl bg-gradient-to-r ${langConfig.color} text-white font-700 text-sm hover:opacity-90 transition-opacity`}
                >
                  Crear cuenta gratis
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-3 rounded-xl bg-card border border-border text-foreground font-600 text-sm hover:bg-muted/40 transition-colors"
                >
                  Iniciar sesión
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
