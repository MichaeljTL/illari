'use client';

import React, { useState, useCallback, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import IllariMascot from '@/components/IllariMascot';
import { Search, Volume2, Bookmark, RotateCcw, CheckCircle, XCircle, Brain } from 'lucide-react';

type Language = 'all' | 'quechua' | 'aimara' | 'shipibo';
type VocabStatus = 'new' | 'learning' | 'reviewing' | 'mastered';
type ViewMode = 'browse' | 'review';

interface VocabWord {
  id: string;
  word: string;
  translation: string;
  pronunciation: string;
  category: string;
  language: 'quechua' | 'aimara' | 'shipibo';
  module: string;
  emoji: string;
  status: VocabStatus;
  correctCount: number;
  incorrectCount: number;
  nextReviewAt: Date;
}

const STATUS_CONFIG: Record<VocabStatus, { label: string; color: string; bg: string }> = {
  new: { label: 'Nueva', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
  learning: { label: 'Aprendiendo', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
  reviewing: { label: 'Repasando', color: 'text-purple-600', bg: 'bg-purple-50 border-purple-200' },
  mastered: { label: 'Dominada', color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
};

const LANG_COLORS: Record<string, string> = {
  quechua: 'bg-[#FFF0E8] text-[#C1440E] border-[#F5C4A8]',
  aimara: 'bg-[#EDF6F0] text-[#3D6B4F] border-[#B7DEC9]',
  shipibo: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
};

const LANG_LABELS: Record<string, string> = { quechua: 'Quechua', aimara: 'Aimara', shipibo: 'Shipibo-Konibo' };

// Compute next review date using spaced repetition (SM-2 simplified)
function computeNextReview(correctCount: number, incorrectCount: number): Date {
  const now = new Date();
  const total = correctCount + incorrectCount;
  const accuracy = total > 0 ? correctCount / total : 0;

  let intervalDays = 1;
  if (correctCount >= 5 && accuracy > 0.8) intervalDays = 7;
  else if (correctCount >= 3 && accuracy > 0.7) intervalDays = 3;
  else if (correctCount >= 1) intervalDays = 1;

  now.setDate(now.getDate() + intervalDays);
  return now;
}

function getWordStatus(correctCount: number, incorrectCount: number): VocabStatus {
  if (correctCount === 0 && incorrectCount === 0) return 'new';
  if (correctCount >= 5 && incorrectCount === 0) return 'mastered';
  if (correctCount >= 3) return 'reviewing';
  return 'learning';
}

const BASE_WORDS = [
  { id: 'q1', word: 'Allianchu', translation: '¿Cómo estás?', pronunciation: 'a-lian-chu', category: 'Saludo', language: 'quechua' as const, module: 'Saludos', emoji: '👋' },
  { id: 'q2', word: 'Allinmi', translation: 'Estoy bien', pronunciation: 'a-lin-mi', category: 'Respuesta', language: 'quechua' as const, module: 'Saludos', emoji: '😊' },
  { id: 'q3', word: 'Rimaykullayki', translation: 'Hola / Buenos días', pronunciation: 'ri-may-ku-lla-yki', category: 'Saludo', language: 'quechua' as const, module: 'Saludos', emoji: '🌅' },
  { id: 'q4', word: 'Tupananchiskama', translation: 'Hasta luego', pronunciation: 'tu-pa-nan-chis-ka-ma', category: 'Despedida', language: 'quechua' as const, module: 'Saludos', emoji: '👋' },
  { id: 'q5', word: 'Sulpayki', translation: 'Gracias', pronunciation: 'sul-pay-ki', category: 'Cortesía', language: 'quechua' as const, module: 'Saludos', emoji: '🙏' },
  { id: 'q6', word: 'Sutiymi', translation: 'Mi nombre es', pronunciation: 'su-ti-mi', category: 'Presentación', language: 'quechua' as const, module: 'Presentaciones', emoji: '🏷️' },
  { id: 'q7', word: 'Mamay', translation: 'Mi mamá', pronunciation: 'ma-may', category: 'Familia', language: 'quechua' as const, module: 'Familia', emoji: '👩' },
  { id: 'q8', word: 'Taytay', translation: 'Mi papá', pronunciation: 'tay-tay', category: 'Familia', language: 'quechua' as const, module: 'Familia', emoji: '👨' },
  { id: 'q9', word: 'Huk', translation: 'Uno', pronunciation: 'huk', category: 'Número', language: 'quechua' as const, module: 'Números', emoji: '1️⃣' },
  { id: 'q10', word: 'Iskay', translation: 'Dos', pronunciation: 'is-kay', category: 'Número', language: 'quechua' as const, module: 'Números', emoji: '2️⃣' },
  { id: 'q11', word: 'Kimsa', translation: 'Tres', pronunciation: 'kim-sa', category: 'Número', language: 'quechua' as const, module: 'Números', emoji: '3️⃣' },
  { id: 'q12', word: 'Papa', translation: 'Papa / Patata', pronunciation: 'pa-pa', category: 'Alimento', language: 'quechua' as const, module: 'Alimentos', emoji: '🥔' },
  { id: 'q13', word: 'Mikhuna', translation: 'Comida', pronunciation: 'mi-khu-na', category: 'Alimento', language: 'quechua' as const, module: 'Alimentos', emoji: '🍽️' },
  { id: 'q14', word: 'Hayk\'a', translation: '¿Cuánto?', pronunciation: 'hayk-a', category: 'Mercado', language: 'quechua' as const, module: 'Alimentos', emoji: '💰' },
  { id: 'a1', word: 'Kamisaraki', translation: '¿Cómo estás?', pronunciation: 'ka-mi-sa-ra-ki', category: 'Saludo', language: 'aimara' as const, module: 'Saludos', emoji: '👋' },
  { id: 'a2', word: 'Waliki', translation: 'Estoy bien', pronunciation: 'wa-li-ki', category: 'Respuesta', language: 'aimara' as const, module: 'Saludos', emoji: '😊' },
  { id: 'a3', word: 'Jallalla', translation: 'Viva / Salud', pronunciation: 'ja-lla-lla', category: 'Expresión', language: 'aimara' as const, module: 'Saludos', emoji: '🎉' },
  { id: 'a4', word: 'Sutimawa', translation: 'Mi nombre es', pronunciation: 'su-ti-ma-wa', category: 'Presentación', language: 'aimara' as const, module: 'Presentaciones', emoji: '🏷️' },
  { id: 'a5', word: 'Quta', translation: 'Lago', pronunciation: 'qu-ta', category: 'Naturaleza', language: 'aimara' as const, module: 'Naturaleza', emoji: '🏞️' },
  { id: 'a6', word: 'Urqu', translation: 'Montaña', pronunciation: 'ur-qu', category: 'Naturaleza', language: 'aimara' as const, module: 'Naturaleza', emoji: '🏔️' },
  { id: 's1', word: 'Jakon', translation: 'Bien / Bueno', pronunciation: 'ja-kon', category: 'Saludo', language: 'shipibo' as const, module: 'Saludos', emoji: '👋' },
  { id: 's2', word: 'Jakon shinan', translation: 'Buenos días', pronunciation: 'ja-kon shi-nan', category: 'Saludo', language: 'shipibo' as const, module: 'Saludos', emoji: '🌅' },
  { id: 's3', word: 'Jene', translation: 'Agua / Río', pronunciation: 'je-ne', category: 'Naturaleza', language: 'shipibo' as const, module: 'Naturaleza', emoji: '🌊' },
  { id: 's4', word: 'Kené', translation: 'Diseño sagrado', pronunciation: 'ke-né', category: 'Cultura', language: 'shipibo' as const, module: 'Naturaleza', emoji: '🎨' },
  { id: 's5', word: 'Bari', translation: 'Sol', pronunciation: 'ba-ri', category: 'Naturaleza', language: 'shipibo' as const, module: 'Naturaleza', emoji: '☀️' },
];

function speakWord(word: string, language: 'quechua' | 'aimara' | 'shipibo') {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = language === 'quechua' ? 'qu' : language === 'aimara' ? 'ay' : 'es';
  utterance.rate = 0.85;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

// ─── Flashcard Review Component ───────────────────────────────────────────────

function FlashcardReview({
  words,
  onComplete,
  onUpdateWord,
}: {
  words: VocabWord[];
  onComplete: () => void;
  onUpdateWord: (id: string, correct: boolean) => void;
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [results, setResults] = useState<{ correct: number; incorrect: number }>({ correct: 0, incorrect: 0 });
  const [mascotState, setMascotState] = useState<'leyendo' | 'celebrando' | 'pensando'>('leyendo');

  const current = words[currentIdx];
  const isLast = currentIdx === words.length - 1;

  const handleAnswer = (correct: boolean) => {
    setAnswered(true);
    setMascotState(correct ? 'celebrando' : 'pensando');
    setResults(r => ({ ...r, [correct ? 'correct' : 'incorrect']: r[correct ? 'correct' : 'incorrect'] + 1 }));
    onUpdateWord(current.id, correct);

    setTimeout(() => {
      if (isLast) {
        onComplete();
      } else {
        setCurrentIdx(i => i + 1);
        setFlipped(false);
        setAnswered(false);
        setMascotState('leyendo');
      }
    }, 800);
  };

  if (!current) return null;

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted-foreground">{currentIdx + 1} / {words.length}</span>
        <div className="flex items-center gap-3">
          <span className="text-sm text-green-600 font-600">✓ {results.correct}</span>
          <span className="text-sm text-red-500 font-600">✗ {results.incorrect}</span>
        </div>
      </div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-6">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${((currentIdx) / words.length) * 100}%` }}
        />
      </div>

      {/* Mascot */}
      <div className="flex justify-center mb-4">
        <IllariMascot state={mascotState} size={80} />
      </div>

      {/* Card */}
      <div
        className={`bg-card border-2 rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 shadow-md mb-6 ${
          answered
            ? 'border-border opacity-70'
            : flipped
            ? 'border-primary shadow-lg'
            : 'border-border hover:border-primary/50 hover:shadow-lg'
        }`}
        onClick={() => !answered && setFlipped(f => !f)}
      >
        {!flipped ? (
          <div>
            <span className="text-5xl mb-4 block">{current.emoji}</span>
            <p className="text-3xl font-800 text-primary mb-2">{current.word}</p>
            <p className="text-sm text-muted-foreground font-mono">{current.pronunciation}</p>
            <p className="text-xs text-muted-foreground mt-4">Toca para ver la traducción</p>
          </div>
        ) : (
          <div>
            <p className="text-2xl font-700 text-foreground mb-2">{current.translation}</p>
            <p className="text-sm text-muted-foreground">{current.word}</p>
            <span className={`inline-block mt-3 text-xs px-2.5 py-1 rounded-full border font-600 ${LANG_COLORS[current.language]}`}>
              {LANG_LABELS[current.language]}
            </span>
          </div>
        )}
      </div>

      {/* Answer buttons */}
      {flipped && !answered && (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => handleAnswer(false)}
            className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-red-200 bg-red-50 text-red-600 font-700 hover:bg-red-100 transition-colors"
          >
            <XCircle size={18} />
            No la sabía
          </button>
          <button
            onClick={() => handleAnswer(true)}
            className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-green-200 bg-green-50 text-green-600 font-700 hover:bg-green-100 transition-colors"
          >
            <CheckCircle size={18} />
            ¡La sabía!
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Word Card ────────────────────────────────────────────────────────────────

function WordCard({ word, onToggleSave, saved }: { word: VocabWord; onToggleSave: (id: string) => void; saved: boolean }) {
  const [playing, setPlaying] = useState(false);
  const statusCfg = STATUS_CONFIG[word.status];

  const handleAudio = useCallback(() => {
    setPlaying(true);
    speakWord(word.word, word.language);
    setTimeout(() => setPlaying(false), 900);
  }, [word.word, word.language]);

  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-3 shadow-card hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl ${
        word.language === 'quechua' ? 'bg-gradient-to-r from-[#C1440E] to-[#F5A623]' :
        word.language === 'aimara' ? 'bg-gradient-to-r from-[#3D6B4F] to-[#6DB88A]' :
        'bg-gradient-to-r from-[#4338CA] to-[#818CF8]'
      }`} />

      <div className="flex items-start justify-between gap-2 pt-1">
        <span className={`text-xs font-600 px-2.5 py-1 rounded-full border ${LANG_COLORS[word.language]}`}>
          {LANG_LABELS[word.language]}
        </span>
        <div className="flex items-center gap-1.5">
          <span className={`text-xs font-600 px-2 py-0.5 rounded-full border ${statusCfg.bg} ${statusCfg.color}`}>
            {statusCfg.label}
          </span>
          <button
            onClick={() => onToggleSave(word.id)}
            className={`p-1.5 rounded-lg transition-all duration-150 ${
              saved ? 'text-[#C1440E] bg-[#FFF0E8]' : 'text-muted-foreground hover:text-[#C1440E] hover:bg-[#FFF0E8]'
            }`}
          >
            {saved ? <Bookmark size={16} className="fill-current" /> : <Bookmark size={16} />}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-3xl leading-none">{word.emoji}</span>
        <div>
          <p className="text-xl font-800 text-foreground leading-tight">{word.word}</p>
          <p className="text-sm text-muted-foreground mt-0.5">{word.translation}</p>
        </div>
      </div>

      <button
        onClick={handleAudio}
        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-600 border w-full transition-all duration-150 ${
          playing
            ? 'bg-[#C1440E] text-white border-[#C1440E]'
            : 'bg-[#FFF0E8] text-[#C1440E] border-[#F5C4A8] hover:bg-[#FFE4D4]'
        }`}
      >
        <Volume2 size={13} className={playing ? 'animate-pulse' : ''} />
        <span className="font-mono tracking-wide">{word.pronunciation}</span>
        {playing && <span className="ml-auto text-[10px] opacity-70">▶ reproduciendo</span>}
      </button>

      <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-border">
        <span className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-500">{word.category}</span>
        <span className="text-xs px-2 py-0.5 rounded-md bg-[#FDF6EC] text-[#7A5C44] border border-[#DCC9A8] font-500">📚 {word.module}</span>
        {word.correctCount > 0 && (
          <span className="text-xs px-2 py-0.5 rounded-md bg-green-50 text-green-600 border border-green-200 font-500">
            ✓ {word.correctCount}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function VocabularyPage() {
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState<Language>('all');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<ViewMode>('browse');
  const [statusFilter, setStatusFilter] = useState<VocabStatus | 'all'>('all');
  const [reviewComplete, setReviewComplete] = useState(false);

  const [wordStates, setWordStates] = useState<Record<string, { correctCount: number; incorrectCount: number }>>(() =>
    Object.fromEntries(BASE_WORDS.map(w => [w.id, { correctCount: 0, incorrectCount: 0 }]))
  );

  const words: VocabWord[] = BASE_WORDS.map(w => {
    const state = wordStates[w.id] || { correctCount: 0, incorrectCount: 0 };
    return {
      ...w,
      status: getWordStatus(state.correctCount, state.incorrectCount),
      correctCount: state.correctCount,
      incorrectCount: state.incorrectCount,
      nextReviewAt: computeNextReview(state.correctCount, state.incorrectCount),
    };
  });

  const dueForReview = words.filter(w => w.status !== 'mastered' && w.status !== 'new');
  const newWords = words.filter(w => w.status === 'new');
  const reviewWords = [...dueForReview, ...newWords.slice(0, Math.max(0, 10 - dueForReview.length))];

  const handleUpdateWord = useCallback((id: string, correct: boolean) => {
    setWordStates(prev => ({
      ...prev,
      [id]: {
        correctCount: (prev[id]?.correctCount || 0) + (correct ? 1 : 0),
        incorrectCount: (prev[id]?.incorrectCount || 0) + (correct ? 0 : 1),
      },
    }));
  }, []);

  const filtered = words.filter(w => {
    if (language !== 'all' && w.language !== language) return false;
    if (statusFilter !== 'all' && w.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return w.word.toLowerCase().includes(q) || w.translation.toLowerCase().includes(q) || w.category.toLowerCase().includes(q);
    }
    return true;
  });

  const statusCounts = {
    new: words.filter(w => w.status === 'new').length,
    learning: words.filter(w => w.status === 'learning').length,
    reviewing: words.filter(w => w.status === 'reviewing').length,
    mastered: words.filter(w => w.status === 'mastered').length,
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-10">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="text-3xl">📚</span>
                <h1 className="text-3xl font-800 text-foreground tracking-tight">Vocabulario</h1>
              </div>
              <p className="text-muted-foreground text-sm ml-12">
                {words.filter(w => w.status === 'mastered').length} palabras dominadas · {words.length} en total
              </p>
            </div>

            {/* Mode toggle */}
            <div className="flex gap-2 bg-muted/50 rounded-xl p-1">
              <button
                onClick={() => { setViewMode('browse'); setReviewComplete(false); }}
                className={`px-4 py-2 rounded-lg text-sm font-600 transition-all ${viewMode === 'browse' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                Explorar
              </button>
              <button
                onClick={() => { setViewMode('review'); setReviewComplete(false); }}
                className={`px-4 py-2 rounded-lg text-sm font-600 transition-all flex items-center gap-1.5 ${viewMode === 'review' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Brain size={14} />
                Repasar
                {reviewWords.length > 0 && (
                  <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs font-700 flex items-center justify-center">
                    {reviewWords.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {viewMode === 'review' ? (
            /* ── Review Mode ── */
            <div>
              {reviewComplete ? (
                <div className="max-w-lg mx-auto text-center py-12">
                  <IllariMascot state="celebrando" size={120} className="mx-auto mb-4" />
                  <h2 className="text-2xl font-800 text-foreground mb-2">¡Repaso completado!</h2>
                  <p className="text-muted-foreground mb-6">Has repasado {reviewWords.length} palabras. ¡Excelente trabajo!</p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={() => setReviewComplete(false)}
                      className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-700 text-sm hover:opacity-90 transition-opacity"
                    >
                      <RotateCcw size={14} className="inline mr-2" />
                      Repasar de nuevo
                    </button>
                    <button
                      onClick={() => setViewMode('browse')}
                      className="px-6 py-3 rounded-xl bg-card border border-border text-foreground font-600 text-sm hover:bg-muted/40 transition-colors"
                    >
                      Ver vocabulario
                    </button>
                  </div>
                </div>
              ) : reviewWords.length === 0 ? (
                <div className="max-w-lg mx-auto text-center py-12">
                  <IllariMascot state="celebrando" size={120} className="mx-auto mb-4" />
                  <h2 className="text-xl font-700 text-foreground mb-2">¡Todo al día!</h2>
                  <p className="text-muted-foreground">No tienes palabras pendientes de repasar. ¡Vuelve mañana!</p>
                </div>
              ) : (
                <div>
                  <div className="max-w-lg mx-auto mb-6 p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-center gap-3">
                    <Brain size={20} className="text-primary shrink-0" />
                    <div>
                      <p className="text-sm font-700 text-foreground">Repasar hoy</p>
                      <p className="text-xs text-muted-foreground">{reviewWords.length} palabras pendientes · Repetición espaciada</p>
                    </div>
                  </div>
                  <FlashcardReview
                    words={reviewWords}
                    onComplete={() => setReviewComplete(true)}
                    onUpdateWord={handleUpdateWord}
                  />
                </div>
              )}
            </div>
          ) : (
            /* ── Browse Mode ── */
            <div>
              {/* Status summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {(Object.entries(statusCounts) as [VocabStatus, number][]).map(([status, count]) => {
                  const cfg = STATUS_CONFIG[status];
                  return (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(statusFilter === status ? 'all' : status)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        statusFilter === status ? `${cfg.bg} border-current` : 'bg-card border-border hover:border-border/60'
                      }`}
                    >
                      <p className={`text-lg font-800 ${cfg.color}`}>{count}</p>
                      <p className="text-xs text-muted-foreground">{cfg.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Buscar palabras..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div className="flex gap-2">
                  {(['all', 'quechua', 'aimara', 'shipibo'] as const).map(lang => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-2 rounded-xl text-xs font-600 border transition-all ${
                        language === lang
                          ? lang === 'all' ? 'bg-foreground text-background border-foreground' :
                            lang === 'quechua' ? 'bg-[#C1440E] text-white border-[#C1440E]' :
                            lang === 'aimara' ? 'bg-[#3D6B4F] text-white border-[#3D6B4F]' :
                            'bg-[#4338CA] text-white border-[#4338CA]' :'bg-card border-border text-muted-foreground hover:border-foreground/30'
                      }`}
                    >
                      {lang === 'all' ? 'Todos' : lang === 'shipibo' ? 'Shipibo' : lang.charAt(0).toUpperCase() + lang.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Word grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filtered.map(word => (
                  <WordCard
                    key={word.id}
                    word={word}
                    saved={savedIds.has(word.id)}
                    onToggleSave={id => setSavedIds(prev => {
                      const next = new Set(prev);
                      next.has(id) ? next.delete(id) : next.add(id);
                      return next;
                    })}
                  />
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-4xl mb-3">🔍</p>
                  <p className="text-muted-foreground">No se encontraron palabras con ese filtro.</p>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
