'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import IllariMascot from '@/components/IllariMascot';
import { useAuth } from '@/contexts/AuthContext';
import { useGamification } from '@/lib/hooks/useGamification';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from 'recharts';
import { Flame, BookOpen, Clock, Trophy, Zap, Target, CheckCircle2, Gamepad2,  } from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub?: string;
  accent: string;
  bg: string;
}

// ─── Mock/Default Data (replaced by real data when logged in) ─────────────────

const DEFAULT_SKILLS = [
  { skill: 'Vocabulario', value: 74, fullMark: 100 },
  { skill: 'Lectura', value: 61, fullMark: 100 },
  { skill: 'Conversación', value: 43, fullMark: 100 },
  { skill: 'Cultura', value: 82, fullMark: 100 },
  { skill: 'Comprensión', value: 68, fullMark: 100 },
];

const DEFAULT_WEEKLY = [
  { day: 'Lun', xp: 45 },
  { day: 'Mar', xp: 80 },
  { day: 'Mié', xp: 30 },
  { day: 'Jue', xp: 120 },
  { day: 'Vie', xp: 65 },
  { day: 'Sáb', xp: 150 },
  { day: 'Dom', xp: 55 },
];

const LANGUAGE_COLORS: Record<string, string> = {
  quechua: '#C1440E',
  aimara: '#3D6B4F',
  shipibo: '#4338CA',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, accent, bg }: StatCardProps) {
  return (
    <div className={`rounded-2xl border border-border p-5 flex items-center gap-4 ${bg} shadow-sm`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${accent}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-500 text-muted-foreground uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-700 text-foreground leading-tight">{value}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

function SkillBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground w-28 shrink-0">{label}</span>
      <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-sm font-700 text-foreground w-10 text-right">{value}%</span>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl px-4 py-3 shadow-card text-sm">
        <p className="font-600 text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.dataKey} style={{ color: p.fill || p.color }} className="font-500">
            {p.value} XP
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── Recommendation Card ──────────────────────────────────────────────────────

function RecommendationCard({ skills }: { skills: typeof DEFAULT_SKILLS }) {
  const weakest = [...skills].sort((a, b) => a.value - b.value)[0];

  const recommendations: Record<string, { activity: string; type: string; duration: string; emoji: string; href: string }> = {
    Conversación: { activity: 'Mercado Andino', type: 'Role-play con IA', duration: '10 min', emoji: '🤖', href: '/games' },
    Vocabulario: { activity: 'Flashcards', type: 'Repaso espaciado', duration: '5 min', emoji: '📚', href: '/vocabulary' },
    Lectura: { activity: 'Lectura Comprensiva', type: 'Texto cultural', duration: '8 min', emoji: '📖', href: '/games' },
    Cultura: { activity: 'Sala Andina', type: 'Exploración cultural', duration: '7 min', emoji: '🏺', href: '/games' },
    Comprensión: { activity: 'Trivia Cultural', type: 'Preguntas y respuestas', duration: '6 min', emoji: '🎯', href: '/games' },
  };

  const rec = recommendations[weakest.skill] || recommendations['Conversación'];

  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <IllariMascot state="explicando" size={48} />
        <div>
          <p className="text-sm font-700 text-foreground">Illari recomienda</p>
          <p className="text-xs text-muted-foreground">Basado en tu progreso</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 mb-4">
        <p className="text-sm text-foreground leading-relaxed">
          Tu nivel de <span className="font-700 text-primary">{weakest.skill.toLowerCase()}</span> está en{' '}
          <span className="font-700 text-primary">{weakest.value}%</span>. ¡Es el momento perfecto para practicarlo!
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground mb-0.5">Actividad recomendada</p>
          <p className="text-base font-700 text-foreground">{rec.emoji} {rec.activity}</p>
          <p className="text-xs text-muted-foreground">{rec.type} · {rec.duration}</p>
        </div>
        <a
          href={rec.href}
          className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-700 hover:opacity-90 transition-opacity"
        >
          Practicar
        </a>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProgressPage() {
  const { user } = useAuth();
  const { totalXp, streakDays, level, xpProgress, userAchievements, loading } = useGamification();
  const [mascotState, setMascotState] = useState<'saludando' | 'explicando' | 'idle'>('saludando');

  useEffect(() => {
    const t = setTimeout(() => setMascotState('explicando'), 2400);
    return () => clearTimeout(t);
  }, []);

  // Stats (use real data when available, fallback to demo)
  const stats = {
    wordsLearned: 128,
    wordsMastered: 47,
    lessonsCompleted: 6,
    streakDays: user ? streakDays : 12,
    totalXp: user ? totalXp : 1240,
    gamesCompleted: 14,
    studyHours: '4h 32m',
    accuracy: 78,
  };

  const skills = DEFAULT_SKILLS;
  const weeklyData = DEFAULT_WEEKLY;

  const allAchievements = [
    { id: 'a1', emoji: '🌱', title: 'Primera Palabra', description: 'Aprende tu primera palabra', earned: true, earnedDate: '12 Sep' },
    { id: 'a2', emoji: '📖', title: 'Primera Lección', description: 'Completa tu primera lección', earned: true, earnedDate: '12 Sep' },
    { id: 'a3', emoji: '🏔️', title: 'Explorador Andino', description: 'Aprende 10 palabras', earned: true, earnedDate: '13 Sep' },
    { id: 'a4', emoji: '🔥', title: 'Racha de 7 días', description: 'Estudia 7 días seguidos', earned: true, earnedDate: '15 Sep' },
    { id: 'a5', emoji: '🌎', title: 'Trilingüe', description: 'Aprende en los 3 idiomas', earned: true, earnedDate: '16 Sep' },
    { id: 'a6', emoji: '💯', title: '100 Palabras', description: 'Aprende 100 palabras', earned: false },
    { id: 'a7', emoji: '🤖', title: 'Primer Role-play', description: 'Completa un role-play con IA', earned: false },
    { id: 'a8', emoji: '⚡', title: 'Racha de 30 días', description: 'Estudia 30 días seguidos', earned: false },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-10 xl:px-16 max-w-screen-xl mx-auto w-full">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-3xl">📊</span>
              <h1 className="text-3xl font-800 text-foreground tracking-tight">Mi Progreso</h1>
            </div>
            <p className="text-muted-foreground text-sm ml-12">
              {user
                ? `Nivel ${level} · ${stats.totalXp.toLocaleString()} XP total`
                : 'Llevas 12 días aprendiendo lenguas originarias. ¡Sigue así!'}
            </p>
          </div>
          <div className="flex items-center gap-3 bg-card border border-border rounded-2xl p-3 shadow-sm w-fit">
            <IllariMascot state={mascotState} size={52} />
            <div>
              <p className="text-xs font-700 text-foreground">Nivel {level}</p>
              <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden mt-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C1440E] to-[#F5A623]"
                  style={{ width: `${xpProgress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">{xpProgress}% al nivel {level + 1}</p>
            </div>
          </div>
        </div>

        {/* ── Stat Cards ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<BookOpen size={20} className="text-[#C1440E]" />}
            label="Palabras aprendidas"
            value={stats.wordsLearned}
            sub={`${stats.wordsMastered} dominadas`}
            accent="bg-[#FFF0E8]"
            bg="bg-card"
          />
          <StatCard
            icon={<CheckCircle2 size={20} className="text-[#3D6B4F]" />}
            label="Lecciones"
            value={stats.lessonsCompleted}
            sub="completadas"
            accent="bg-[#EDF6F0]"
            bg="bg-card"
          />
          <StatCard
            icon={<Flame size={20} className="text-orange-500" />}
            label="Racha actual"
            value={`${stats.streakDays} días`}
            sub="🔥 ¡Sigue así!"
            accent="bg-orange-50"
            bg="bg-card"
          />
          <StatCard
            icon={<Zap size={20} className="text-amber-500" />}
            label="XP Total"
            value={stats.totalXp.toLocaleString()}
            sub={`Nivel ${level}`}
            accent="bg-amber-50"
            bg="bg-card"
          />
        </div>

        {/* ── Second row stats ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Gamepad2 size={20} className="text-purple-500" />}
            label="Juegos completados"
            value={stats.gamesCompleted}
            accent="bg-purple-50"
            bg="bg-card"
          />
          <StatCard
            icon={<Clock size={20} className="text-blue-500" />}
            label="Tiempo de estudio"
            value={stats.studyHours}
            accent="bg-blue-50"
            bg="bg-card"
          />
          <StatCard
            icon={<Target size={20} className="text-green-500" />}
            label="Precisión promedio"
            value={`${stats.accuracy}%`}
            accent="bg-green-50"
            bg="bg-card"
          />
          <StatCard
            icon={<Trophy size={20} className="text-amber-500" />}
            label="Logros obtenidos"
            value={allAchievements.filter(a => a.earned).length}
            sub={`de ${allAchievements.length} totales`}
            accent="bg-amber-50"
            bg="bg-card"
          />
        </div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">

          {/* Weekly XP Bar Chart */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="font-700 text-foreground text-base mb-5">XP esta semana</h2>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyData} barSize={28}>
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="xp" radius={[6, 6, 0, 0]}>
                  {weeklyData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index === weeklyData.length - 1 ? '#C1440E' : '#F5C4A8'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Skills Chart */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="font-700 text-foreground text-base mb-4">Habilidades</h2>
            <ResponsiveContainer width="100%" height={180}>
              <RadarChart data={skills}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: '#6B7280' }} />
                <Radar
                  name="Habilidades"
                  dataKey="value"
                  stroke="#C1440E"
                  fill="#C1440E"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── Skills Breakdown + Recommendation ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">

          {/* Skill bars */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h2 className="font-700 text-foreground text-base mb-5">Progreso por habilidad</h2>
            <div className="flex flex-col gap-4">
              <SkillBar label="Vocabulario" value={74} color="#C1440E" />
              <SkillBar label="Lectura" value={61} color="#3D6B4F" />
              <SkillBar label="Conversación" value={43} color="#4338CA" />
              <SkillBar label="Cultura" value={82} color="#F5A623" />
              <SkillBar label="Comprensión" value={68} color="#6DB88A" />
            </div>
          </div>

          {/* Recommendation */}
          <RecommendationCard skills={skills} />
        </div>

        {/* ── Achievements ── */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-700 text-foreground text-base">Logros</h2>
            <span className="text-xs text-muted-foreground">
              {allAchievements.filter(a => a.earned).length}/{allAchievements.length} obtenidos
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {allAchievements.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border flex flex-col items-center text-center gap-2 transition-all duration-200 ${
                  badge.earned
                    ? 'border-amber-200 bg-amber-50 shadow-sm'
                    : 'border-border bg-muted/30 opacity-60'
                }`}
              >
                <span className={`text-2xl ${!badge.earned ? 'grayscale opacity-50' : ''}`}>
                  {badge.earned ? badge.emoji : '🔒'}
                </span>
                <div>
                  <p className={`text-xs font-700 ${badge.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {badge.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{badge.description}</p>
                  {badge.earned && badge.earnedDate && (
                    <p className="text-xs text-amber-600 font-500 mt-1">{badge.earnedDate}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
