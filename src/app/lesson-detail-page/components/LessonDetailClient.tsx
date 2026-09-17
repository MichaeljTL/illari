'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ChevronLeft, Volume2, CheckCircle, XCircle, ArrowRight,
  BookOpen, Star, ChevronRight, Info
} from 'lucide-react';
import { speakWord, type SpeechLanguage } from '@/lib/speech';

interface LessonItem {
  id: string;
  quechua: string;
  spanish: string;
  pronunciation: string;
  culturalNote: string;
  question: string;
  options: { id: string; text: string; correct: boolean }[];
  explanation: string;
}

const greetingLessonItems: LessonItem[] = [
  {
    id: 'lesson-item-1',
    quechua: 'Allianchu',
    spanish: '¿Cómo estás?',
    pronunciation: 'a-lian-chu',
    culturalNote: 'Esta expresión se usa para preguntar cómo está una persona. Es uno de los saludos más comunes en el quechua arequipeño.',
    question: '¿Cuál es el significado de "Allianchu"?',
    options: [
      { id: 'opt-1a', text: '¿Cómo estás?', correct: true },
      { id: 'opt-1b', text: 'Buenos días', correct: false },
      { id: 'opt-1c', text: 'Gracias', correct: false },
      { id: 'opt-1d', text: 'Hasta luego', correct: false },
    ],
    explanation: '"Allianchu" viene de "allin" (bien) y "-chu" (partícula interrogativa). Se usa para preguntar si alguien está bien.',
  },
  {
    id: 'lesson-item-2',
    quechua: 'Allillanmi',
    spanish: 'Estoy bien',
    pronunciation: 'a-lil-lan-mi',
    culturalNote: 'Esta es la respuesta natural a "Allianchu". El sufijo "-mi" indica afirmación directa en quechua.',
    question: '¿Cuál es la respuesta correcta a "Allianchu"?',
    options: [
      { id: 'opt-2a', text: 'Allillanmi', correct: true },
      { id: 'opt-2b', text: 'Rimaykullayki', correct: false },
      { id: 'opt-2c', text: 'Tupananchiskama', correct: false },
      { id: 'opt-2d', text: 'Imaynallan', correct: false },
    ],
    explanation: '"Allillanmi" significa "estoy bien". Es la respuesta estándar al saludo "Allianchu".',
  },
  {
    id: 'lesson-item-3',
    quechua: 'Rimaykullayki',
    spanish: 'Hola / Buenos días',
    pronunciation: 'ri-may-kul-lay-ki',
    culturalNote: 'Es el saludo más formal en quechua. Se usa en situaciones de respeto o para saludar a personas mayores.',
    question: '¿En qué situación usarías "Rimaykullayki"?',
    options: [
      { id: 'opt-3a', text: 'Para saludar formalmente', correct: true },
      { id: 'opt-3b', text: 'Para despedirse', correct: false },
      { id: 'opt-3c', text: 'Para pedir agua', correct: false },
      { id: 'opt-3d', text: 'Para dar las gracias', correct: false },
    ],
    explanation: '"Rimaykullayki" es un saludo formal que muestra respeto. Se usa especialmente con personas mayores.',
  },
  {
    id: 'lesson-item-4',
    quechua: 'Tupananchiskama',
    spanish: 'Hasta luego / Nos vemos',
    pronunciation: 'tu-pa-nan-chis-ka-ma',
    culturalNote: 'Literalmente significa "hasta que nos encontremos". Refleja la importancia del reencuentro en la cultura andina.',
    question: '¿Cuándo usarías "Tupananchiskama"?',
    options: [
      { id: 'opt-4a', text: 'Al despedirse', correct: true },
      { id: 'opt-4b', text: 'Al llegar a un lugar', correct: false },
      { id: 'opt-4c', text: 'Para pedir ayuda', correct: false },
      { id: 'opt-4d', text: 'Al agradecer', correct: false },
    ],
    explanation: '"Tupananchiskama" se dice al despedirse. Viene de "tupay" (encontrarse) y expresa el deseo de volver a verse.',
  },
  {
    id: 'lesson-item-5',
    quechua: 'Sulpayki',
    spanish: 'Gracias',
    pronunciation: 'sul-pay-ki',
    culturalNote: 'La gratitud es un valor fundamental en la cosmovisión andina. "Sulpayki" expresa reconocimiento y respeto.',
    question: '¿Cómo se dice "gracias" en quechua arequipeño?',
    options: [
      { id: 'opt-5a', text: 'Sulpayki', correct: true },
      { id: 'opt-5b', text: 'Allianchu', correct: false },
      { id: 'opt-5c', text: 'Mamay', correct: false },
      { id: 'opt-5d', text: 'Huk', correct: false },
    ],
    explanation: '"Sulpayki" es la forma de dar las gracias en quechua. Es una expresión de gratitud y reconocimiento.',
  },
];

interface LessonDefinition {
  title: string;
  languageLabel: string;
  speechLanguage: SpeechLanguage;
  items: LessonItem[];
}

interface LessonSummary {
  word: string;
  translation: string;
  pronunciation: string;
  culturalNote: string;
}

const TRANSLATION_DISTRACTORS: Record<SpeechLanguage, string[]> = {
  quechua: ['¿Cómo estás?', 'Gracias', 'Uno, dos, tres', 'Mi mamá', 'Ciudad grande', 'Madre Tierra'],
  aimara: ['¿Cómo estás?', 'Mi nombre es', 'Uno, dos, tres', 'Hermano mayor', 'Lago', 'Papa deshidratada'],
  shipibo: ['Bien / Bueno', 'Mi nombre es', 'Uno, dos, tres', 'Agua / Río', 'Fruta', 'Fuerza / Poder'],
};

function createLessonItem(moduleId: string, summary: LessonSummary, language: SpeechLanguage): LessonItem {
  const incorrectOptions = TRANSLATION_DISTRACTORS[language]
    .filter((option) => option !== summary.translation)
    .slice(0, 3);
  const optionTexts = [...incorrectOptions];
  const correctPosition = summary.word.length % 4;
  optionTexts.splice(correctPosition, 0, summary.translation);

  return {
    id: `${moduleId}-item-1`,
    quechua: summary.word,
    spanish: summary.translation,
    pronunciation: summary.pronunciation,
    culturalNote: summary.culturalNote,
    question: `¿Qué significa “${summary.word}”?`,
    options: optionTexts.map((text, index) => ({
      id: `${moduleId}-option-${index + 1}`,
      text,
      correct: text === summary.translation,
    })),
    explanation: `“${summary.word}” significa “${summary.translation}”. ${summary.culturalNote}`,
  };
}

function createLesson(
  moduleId: string,
  title: string,
  languageLabel: string,
  speechLanguage: SpeechLanguage,
  summary: LessonSummary
): LessonDefinition {
  return {
    title,
    languageLabel,
    speechLanguage,
    items: [createLessonItem(moduleId, summary, speechLanguage)],
  };
}

const MODULE_LESSONS: Record<string, LessonDefinition> = {
  'q-saludos': {
    title: 'Saludos en Quechua',
    languageLabel: 'Quechua · Arequipa',
    speechLanguage: 'quechua',
    items: greetingLessonItems,
  },
  'q-presentaciones': createLesson('q-presentaciones', 'Presentaciones en Quechua', 'Quechua · Arequipa', 'quechua', {
    word: 'Sutiymi Lucía', translation: 'Mi nombre es Lucía', pronunciation: 'su-ti-mi',
    culturalNote: 'Presentarse en quechua es un acto de respeto.',
  }),
  'q-numeros': createLesson('q-numeros', 'Números en Quechua', 'Quechua · Arequipa', 'quechua', {
    word: 'Huk, iskay, kimsa', translation: 'Uno, dos, tres', pronunciation: 'huk, is-kay, kim-sa',
    culturalNote: 'El sistema numérico quechua es decimal.',
  }),
  'q-familia': createLesson('q-familia', 'Familia en Quechua', 'Quechua · Arequipa', 'quechua', {
    word: 'Mamay', translation: 'Mi mamá', pronunciation: 'ma-may',
    culturalNote: 'El ayllu, o familia extendida, es la base social andina.',
  }),
  'q-alimentos': createLesson('q-alimentos', 'Alimentos en Quechua', 'Quechua · Arequipa', 'quechua', {
    word: 'Papa, sara', translation: 'Papa, maíz', pronunciation: 'pa-pa, sa-ra',
    culturalNote: 'La papa es originaria de los Andes y existen numerosas variedades.',
  }),
  'q-lugares': createLesson('q-lugares', 'Lugares en Quechua', 'Quechua · Arequipa', 'quechua', {
    word: 'Hatun llaqta', translation: 'Ciudad grande', pronunciation: 'ha-tun lla-qta',
    culturalNote: 'La geografía andina posee vocabulario propio para describir su entorno.',
  }),
  'q-expresiones': createLesson('q-expresiones', 'Expresiones en Quechua', 'Quechua · Arequipa', 'quechua', {
    word: 'Imaynallan', translation: '¿Qué tal?', pronunciation: 'i-may-na-llan',
    culturalNote: 'Las expresiones cotidianas reflejan la filosofía andina.',
  }),
  'q-costumbres': createLesson('q-costumbres', 'Costumbres andinas', 'Quechua · Arequipa', 'quechua', {
    word: 'Pacha Mama', translation: 'Madre Tierra', pronunciation: 'pa-cha ma-ma',
    culturalNote: 'La Pacha Mama ocupa un lugar central en la cosmovisión andina.',
  }),
  'a-saludos': createLesson('a-saludos', 'Saludos en Aimara', 'Aimara · Altiplano', 'aimara', {
    word: 'Kamisaraki', translation: '¿Cómo estás?', pronunciation: 'ka-mi-sa-ra-ki',
    culturalNote: 'El aimara se habla principalmente en el altiplano peruano-boliviano.',
  }),
  'a-presentaciones': createLesson('a-presentaciones', 'Presentaciones en Aimara', 'Aimara · Altiplano', 'aimara', {
    word: 'Sutimawa...', translation: 'Mi nombre es...', pronunciation: 'su-ti-ma-wa',
    culturalNote: 'El aimara posee una estructura gramatical propia.',
  }),
  'a-numeros': createLesson('a-numeros', 'Números en Aimara', 'Aimara · Altiplano', 'aimara', {
    word: 'Maya, paya, kimsa', translation: 'Uno, dos, tres', pronunciation: 'ma-ya, pa-ya, kim-sa',
    culturalNote: 'El sistema numérico aimara es decimal.',
  }),
  'a-familia': createLesson('a-familia', 'Familia en Aimara', 'Aimara · Altiplano', 'aimara', {
    word: 'Jilata', translation: 'Hermano mayor', pronunciation: 'ji-la-ta',
    culturalNote: 'La familia y la comunidad son centrales en la cultura aimara.',
  }),
  'a-alimentos': createLesson('a-alimentos', 'Alimentos en Aimara', 'Aimara · Altiplano', 'aimara', {
    word: 'Chuño', translation: 'Papa deshidratada', pronunciation: 'chu-ño',
    culturalNote: 'El chuño es un alimento ancestral del altiplano.',
  }),
  'a-naturaleza': createLesson('a-naturaleza', 'Naturaleza en Aimara', 'Aimara · Altiplano', 'aimara', {
    word: 'Quta', translation: 'Lago', pronunciation: 'qu-ta',
    culturalNote: 'El lago Titicaca, o Titiqaqa, es sagrado para los pueblos aimaras.',
  }),
  's-saludos': createLesson('s-saludos', 'Saludos en Shipibo-Konibo', 'Shipibo-Konibo · Ucayali', 'shipibo', {
    word: 'Jakon', translation: 'Bien / Bueno', pronunciation: 'ja-kon',
    culturalNote: 'El shipibo-konibo se habla principalmente en la Amazonía peruana.',
  }),
  's-presentaciones': createLesson('s-presentaciones', 'Presentaciones en Shipibo-Konibo', 'Shipibo-Konibo · Ucayali', 'shipibo', {
    word: 'Ikax kena', translation: 'Mi nombre es', pronunciation: 'i-kax ke-na',
    culturalNote: 'El pueblo Shipibo-Konibo vive principalmente alrededor del río Ucayali.',
  }),
  's-numeros': createLesson('s-numeros', 'Números en Shipibo-Konibo', 'Shipibo-Konibo · Ucayali', 'shipibo', {
    word: 'Westíora, rabe, mësko', translation: 'Uno, dos, tres', pronunciation: 'wes-tí-o-ra, ra-be, mës-ko',
    culturalNote: 'El sistema numérico shipibo-konibo tiene raíces en base cinco.',
  }),
  's-naturaleza': createLesson('s-naturaleza', 'Naturaleza en Shipibo-Konibo', 'Shipibo-Konibo · Ucayali', 'shipibo', {
    word: 'Jene', translation: 'Agua / Río', pronunciation: 'je-ne',
    culturalNote: 'El río Ucayali es parte fundamental del territorio Shipibo-Konibo.',
  }),
  's-alimentos': createLesson('s-alimentos', 'Alimentos en Shipibo-Konibo', 'Shipibo-Konibo · Ucayali', 'shipibo', {
    word: 'Bimi', translation: 'Fruta', pronunciation: 'bi-mi',
    culturalNote: 'La yuca es uno de los alimentos principales de la comunidad.',
  }),
  's-cosmovisión': createLesson('s-cosmovisión', 'Cosmovisión Shipibo-Konibo', 'Shipibo-Konibo · Ucayali', 'shipibo', {
    word: 'Koshi', translation: 'Fuerza / Poder', pronunciation: 'ko-shi',
    culturalNote: 'Los diseños kené representan conocimientos y relaciones con el cosmos.',
  }),
};

type Phase = 'vocab' | 'practice' | 'feedback';

export default function LessonDetailClient() {
  const [lessonId, setLessonId] = useState('q-saludos');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('vocab');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const lesson = MODULE_LESSONS[lessonId] || MODULE_LESSONS['q-saludos'];
  const lessonItems = lesson.items;
  const currentItem = lessonItems[currentIndex];
  const totalItems = lessonItems.length;
  const progress = ((currentIndex + (phase === 'feedback' ? 1 : 0)) / totalItems) * 100;

  useEffect(() => {
    const requestedModule = new URLSearchParams(window.location.search).get('module');
    if (requestedModule && MODULE_LESSONS[requestedModule]) {
      setLessonId(requestedModule);
      setCurrentIndex(0);
      setPhase('vocab');
      setSelectedOption(null);
      setIsCorrect(null);
      setCompletedItems([]);
      setIsFinished(false);
    }
  }, []);

  useEffect(() => {
    return () => window.speechSynthesis?.cancel();
  }, []);

  const handleOptionSelect = (optionId: string) => {
    if (phase === 'feedback') return;
    const option = currentItem.options.find((o) => o.id === optionId);
    if (!option) return;
    setSelectedOption(optionId);
    setIsCorrect(option.correct);
    setPhase('feedback');
  };

  const handleContinue = () => {
    if (currentIndex < totalItems - 1) {
      setCompletedItems((prev) => [...prev, currentItem.id]);
      setCurrentIndex((prev) => prev + 1);
      setPhase('vocab');
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setCompletedItems((prev) => [...prev, currentItem.id]);
      setIsFinished(true);
    }
  };

  const handleAudio = () => {
    setAudioPlaying(true);
    const started = speakWord(currentItem.quechua, lesson.speechLanguage, {
      onEnd: () => setAudioPlaying(false),
      onError: () => setAudioPlaying(false),
    });

    if (!started) setAudioPlaying(false);
  };

  const handleNextVocab = () => {
    setPhase('practice');
  };

  if (isFinished) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-gold/15 flex items-center justify-center mx-auto mb-6">
            <Star size={40} className="text-gold" />
          </div>
          <h2 className="text-3xl font-800 text-foreground mb-3">¡Lección completada!</h2>
          <p className="text-base text-muted-foreground mb-2">
            Aprendiste <strong className="text-primary">{totalItems} {totalItems === 1 ? 'expresión' : 'expresiones'}</strong> de {lesson.title.toLowerCase()}.
          </p>
          <p className="text-sm text-muted-foreground mb-8">Sigue practicando para reforzar lo aprendido.</p>

          {/* Completed words */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-card mb-8 text-left">
            <p className="text-sm font-700 text-foreground mb-3">Palabras aprendidas:</p>
            <div className="flex flex-col gap-2">
              {lessonItems.map((item) => (
                <div key={`completed-${item.id}`} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={16} className="text-forest shrink-0" />
                    <span className="text-sm font-600 text-primary">{item.quechua}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.spanish}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/learn-page-aprende"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-card border border-border text-foreground text-sm font-600 hover:bg-muted/40 transition-colors duration-150"
            >
              <ChevronLeft size={16} />
              Ver módulos
            </Link>
            <button
              onClick={() => {
                setCurrentIndex(0);
                setPhase('vocab');
                setSelectedOption(null);
                setIsCorrect(null);
                setCompletedItems([]);
                setIsFinished(false);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover shadow-btn"
            >
              Repasar lección
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 py-8 lg:py-12">
      <div className="max-w-2xl mx-auto">
        {/* Back + breadcrumb */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            href="/learn-page-aprende"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
          >
            <ChevronLeft size={16} />
            Módulos
          </Link>
          <ChevronRight size={14} className="text-muted-foreground/50" />
          <span className="text-sm text-muted-foreground">{lesson.title}</span>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-primary" />
              <span className="text-sm font-600 text-foreground">{lesson.title}</span>
            </div>
            <span className="text-sm font-700 text-primary font-tabular">
              {currentIndex + 1} / {totalItems}
            </span>
          </div>
          <div className="h-3 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary progress-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center gap-2 mt-2">
            {lessonItems.map((item, i) => (
              <div
                key={`progress-dot-${item.id}`}
                className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                  completedItems.includes(item.id)
                    ? 'bg-forest'
                    : i === currentIndex
                    ? 'bg-primary' :'bg-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Vocabulary phase */}
        {phase === 'vocab' && (
          <div className="flex flex-col gap-6">
            {/* Word card */}
            <div className="p-8 rounded-3xl bg-card border border-border shadow-card text-center">
              {/* Category label */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <span className="text-xs font-600 text-primary uppercase tracking-wider">{lesson.languageLabel}</span>
              </div>

              {/* Main quechua word */}
              <div className="mb-2">
                <span className="quechua-word text-primary">{currentItem.quechua}</span>
              </div>

              {/* Pronunciation */}
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-sm font-500 text-muted-foreground font-mono">
                  / {currentItem.pronunciation} /
                </span>
                <button
                  onClick={handleAudio}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 ${
                    audioPlaying
                      ? 'bg-primary text-primary-foreground scale-110'
                      : 'bg-muted/60 text-muted-foreground hover:bg-primary/10 hover:text-primary'
                  }`}
                  aria-label="Escuchar pronunciación"
                >
                  <Volume2 size={16} />
                </button>
              </div>

              {/* Divider */}
              <div className="textile-stripe w-24 mx-auto mb-5 rounded-full" />

              {/* Translation */}
              <p className="text-xl font-700 text-foreground mb-2">{currentItem.spanish}</p>

              {/* Cultural note */}
              <div className="mt-5 p-4 rounded-xl bg-muted/40 border border-border text-left">
                <div className="flex items-start gap-2">
                  <Info size={14} className="text-gold shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground leading-relaxed italic">{currentItem.culturalNote}</p>
                </div>
              </div>
            </div>

            {/* Next button */}
            <button
              onClick={handleNextVocab}
              className="w-full py-4 rounded-2xl bg-primary text-primary-foreground text-base font-700 btn-primary-hover shadow-btn flex items-center justify-center gap-2"
            >
              Practicar esta expresión
              <ArrowRight size={18} />
            </button>

            <p className="text-center text-xs text-muted-foreground">
              Tómate el tiempo que necesites para memorizar la expresión
            </p>
          </div>
        )}

        {/* Practice phase */}
        {(phase === 'practice' || phase === 'feedback') && (
          <div className="flex flex-col gap-6">
            {/* Question card */}
            <div className="p-7 rounded-3xl bg-card border border-border shadow-card">
              <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-3">Pregunta</p>
              <p className="text-lg font-700 text-foreground leading-snug">{currentItem.question}</p>

              {/* Word reminder */}
              <div className="mt-4 p-3 rounded-xl bg-primary/8 border border-primary/20 flex items-center gap-3">
                <span className="text-xl font-800 text-primary">{currentItem.quechua}</span>
                <span className="text-sm text-muted-foreground font-mono">/ {currentItem.pronunciation} /</span>
                <button
                  onClick={handleAudio}
                  className="ml-auto w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors duration-150"
                  aria-label="Escuchar"
                >
                  <Volume2 size={14} className="text-primary" />
                </button>
              </div>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 gap-3">
              {currentItem.options.map((option) => {
                let optionClass = 'option-card';
                if (phase === 'feedback' && selectedOption === option.id) {
                  optionClass += option.correct ? ' selected-correct' : ' selected-wrong';
                } else if (phase === 'feedback' && option.correct) {
                  optionClass += ' selected-correct';
                }

                return (
                  <button
                    key={option.id}
                    onClick={() => handleOptionSelect(option.id)}
                    disabled={phase === 'feedback'}
                    className={`w-full px-5 py-4 rounded-2xl border-2 border-border bg-card text-left flex items-center justify-between gap-3 ${optionClass} disabled:cursor-default`}
                  >
                    <span className="text-base font-600 text-foreground">{option.text}</span>
                    {phase === 'feedback' && selectedOption === option.id && (
                      option.correct
                        ? <CheckCircle size={20} className="text-forest shrink-0" />
                        : <XCircle size={20} className="text-primary shrink-0" />
                    )}
                    {phase === 'feedback' && option.correct && selectedOption !== option.id && (
                      <CheckCircle size={20} className="text-forest shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {phase === 'feedback' && (
              <div className={`p-5 rounded-2xl border ${
                isCorrect
                  ? 'bg-forest/8 border-forest/25'
                  : 'bg-primary/8 border-primary/25'
              }`}>
                <div className="flex items-start gap-3">
                  {isCorrect
                    ? <CheckCircle size={20} className="text-forest shrink-0 mt-0.5" />
                    : <XCircle size={20} className="text-primary shrink-0 mt-0.5" />
                  }
                  <div>
                    <p className={`text-base font-700 mb-1 ${isCorrect ? 'text-forest' : 'text-primary'}`}>
                      {isCorrect ? '¡Correcto! Muy bien.' : 'Casi. Sigue intentando.'}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{currentItem.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Continue button */}
            {phase === 'feedback' && (
              <button
                onClick={handleContinue}
                className="w-full py-4 rounded-2xl bg-primary text-primary-foreground text-base font-700 btn-primary-hover shadow-btn flex items-center justify-center gap-2"
              >
                {currentIndex < totalItems - 1 ? 'Continuar' : 'Terminar lección'}
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        )}

        {/* Lesson overview strip */}
        <div className="mt-8 p-4 rounded-2xl bg-card border border-border shadow-card">
          <p className="text-xs font-600 text-muted-foreground mb-3 uppercase tracking-wider">En esta lección</p>
          <div className="flex flex-wrap gap-2">
            {lessonItems.map((item, i) => (
              <div
                key={`overview-${item.id}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-600 transition-colors duration-150 ${
                  completedItems.includes(item.id)
                    ? 'bg-forest/10 text-forest border border-forest/20'
                    : i === currentIndex
                    ? 'bg-primary/10 text-primary border border-primary/20' :'bg-muted/60 text-muted-foreground border border-border'
                }`}
              >
                {completedItems.includes(item.id) && <CheckCircle size={10} />}
                {item.quechua}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
