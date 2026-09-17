'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import IllariMascot from '@/components/IllariMascot';
import { useChat } from '@/lib/hooks/useChat';
import { GEMINI_MODEL, GEMINI_PROVIDER } from '@/lib/ai/config';
import toast from 'react-hot-toast';
import { Image as ImageIcon, Home, MessageCircle, Clock, AlignLeft, Gamepad2, ArrowRight, CheckCircle, XCircle, Star, RotateCcw, ChevronLeft, Send, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

// ─── IMAGE-WORD MATCHING GAME ───────────────────────────────────────────────
const imageWordPairs = [
  { id: 'iw-1', word: 'Mama', translation: 'Madre', emoji: '👩', category: 'Familia' },
  { id: 'iw-2', word: 'Wawa', translation: 'Bebé/Niño', emoji: '👶', category: 'Familia' },
  { id: 'iw-3', word: 'Papa', translation: 'Papa (tubérculo)', emoji: '🥔', category: 'Alimentos' },
  { id: 'iw-4', word: 'Sara', translation: 'Maíz', emoji: '🌽', category: 'Alimentos' },
  { id: 'iw-5', word: 'Inti', translation: 'Sol', emoji: '☀️', category: 'Naturaleza' },
  { id: 'iw-6', word: 'Qucha', translation: 'Lago', emoji: '🏞️', category: 'Naturaleza' },
];

type SelectionSide = 'image' | 'word';
interface Selection { id: string; side: SelectionSide }

function ImageWordGame() {
  const [shuffledWords, setShuffledWords] = useState<typeof imageWordPairs>(() =>
    [...imageWordPairs].sort(() => Math.random() - 0.5)
  );
  const [selection, setSelection] = useState<Selection | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const handleSelect = (id: string, side: SelectionSide) => {
    if (matched.includes(id)) return;

    if (!selection) {
      setSelection({ id, side });
      return;
    }

    if (selection.id === id && selection.side === side) {
      setSelection(null);
      return;
    }

    if (selection.side === side) {
      setSelection({ id, side });
      return;
    }

    if (selection.id === id) {
      setMatched(prev => [...prev, id]);
      setScore(s => s + 10);
      setSelection(null);
    } else {
      setWrongPair([selection.id, id]);
      setTimeout(() => {
        setWrongPair([]);
        setSelection(null);
      }, 800);
    }
  };

  const reset = () => {
    setShuffledWords([...imageWordPairs].sort(() => Math.random() - 0.5));
    setSelection(null);
    setMatched([]);
    setWrongPair([]);
    setScore(0);
  };

  const allMatched = matched.length === imageWordPairs.length;

  const cardClass = (id: string, side: SelectionSide) => {
    if (matched.includes(id)) return 'border-green-400 bg-green-50 opacity-70 cursor-default';
    if (wrongPair.includes(id)) return 'border-red-400 bg-red-50 animate-pulse';
    if (selection?.id === id && selection?.side === side) return 'border-primary bg-primary/10 scale-105 shadow-md';
    return 'border-border bg-card hover:border-primary/50 hover:bg-primary/5 cursor-pointer';
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star size={16} className="text-gold" />
          <span className="text-sm font-700 text-foreground">Puntos: {score}</span>
        </div>
        <button onClick={reset} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <RotateCcw size={14} />
          Reiniciar
        </button>
      </div>

      {allMatched ? (
        <div className="text-center py-8">
          <div className="text-5xl mb-3">🎉</div>
          <p className="text-xl font-800 text-foreground">¡Perfecto!</p>
          <p className="text-sm text-muted-foreground mt-1">Emparejaste todas las palabras correctamente</p>
          <button onClick={reset} className="mt-4 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover">
            Jugar de nuevo
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs text-muted-foreground text-center bg-primary/5 rounded-xl py-2 px-3">
            Toca una imagen y luego la palabra que corresponde (o al revés)
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider text-center">Imágenes</p>
              {imageWordPairs.map(pair => (
                <button
                  key={`img-${pair.id}`}
                  onClick={() => handleSelect(pair.id, 'image')}
                  disabled={matched.includes(pair.id)}
                  className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${cardClass(pair.id, 'image')}`}
                >
                  <span className="text-3xl">{pair.emoji}</span>
                  <p className="text-xs text-muted-foreground mt-1">{pair.translation}</p>
                  {matched.includes(pair.id) && <CheckCircle size={14} className="text-green-500 mx-auto mt-1" />}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider text-center">Palabras</p>
              {shuffledWords.map(pair => (
                <button
                  key={`word-${pair.id}`}
                  onClick={() => handleSelect(pair.id, 'word')}
                  disabled={matched.includes(pair.id)}
                  className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${cardClass(pair.id, 'word')}`}
                >
                  <p className="text-base font-800 text-primary">{pair.word}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{pair.category}</p>
                  {matched.includes(pair.id) && <CheckCircle size={14} className="text-green-500 mx-auto mt-1" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─── SALA ANDINA (ANDEAN ROOM) GAME ─────────────────────────────────────────
interface AndesObject {
  id: string;
  label: string;
  quechua: string;
  aimara?: string;
  emoji: string;
  x: number;
  y: number;
  zone: 'cocina' | 'sala' | 'exterior';
  culturalNote: string;
}

const andesObjects: AndesObject[] = [
  { id: 'obj-tinajon', label: 'Tinajón de chicha', quechua: 'Aswa Manka', aimara: 'Chicha Phuku', emoji: '🏺', x: 12, y: 55, zone: 'cocina', culturalNote: 'La chicha de jora es la bebida sagrada andina, usada en ceremonias desde el Imperio Inca.' },
  { id: 'obj-telar', label: 'Telar andino', quechua: 'Awana', aimara: 'Awaña', emoji: '🧵', x: 30, y: 25, zone: 'sala', culturalNote: 'El tejido andino (awana) es un arte milenario que transmite historias y cosmovisión en cada patrón.' },
  { id: 'obj-quena', label: 'Quena', quechua: 'Qina', aimara: 'Qina', emoji: '🎵', x: 55, y: 20, zone: 'sala', culturalNote: 'La quena es la flauta andina tradicional, tallada en caña o hueso. Su música evoca los vientos de los Andes.' },
  { id: 'obj-papa', label: 'Canasta de papas', quechua: "Q'antu Papa", aimara: 'Amqa Papa', emoji: '🥔', x: 75, y: 60, zone: 'cocina', culturalNote: 'Los Andes son la cuna de la papa — existen más de 3,000 variedades nativas cultivadas desde hace 8,000 años.' },
  { id: 'obj-llama', label: 'Llama de cerámica', quechua: 'Llama', aimara: 'Qawra', emoji: '🦙', x: 45, y: 65, zone: 'exterior', culturalNote: 'La llama fue el animal de carga del Imperio Inca. Su lana, carne y estiércol eran esenciales para la vida andina.' },
  { id: 'obj-kero', label: 'Kero ceremonial', quechua: 'Qiru', aimara: 'Qiru', emoji: '🥛', x: 20, y: 35, zone: 'sala', culturalNote: 'El qiru es un vaso ceremonial inca tallado en madera o cerámica, usado en rituales y celebraciones.' },
  { id: 'obj-chuño', label: 'Chuño', quechua: "Ch'uño", aimara: "Ch'uño", emoji: '🫙', x: 65, y: 35, zone: 'cocina', culturalNote: "El ch'uño es papa deshidratada por congelación nocturna — técnica andina de conservación de alimentos de más de 2,000 años." },
  { id: 'obj-poncho', label: 'Poncho andino', quechua: 'Punchu', aimara: 'Punchu', emoji: '🧣', x: 85, y: 25, zone: 'sala', culturalNote: 'El poncho andino es una prenda identitaria. Sus colores y diseños indican la región y comunidad de quien lo porta.' },
];

const zoneColors: Record<string, string> = {
  cocina: 'from-amber-100 to-orange-50',
  sala: 'from-emerald-50 to-teal-50',
  exterior: 'from-sky-50 to-blue-50',
};

function SalaAndinaGame() {
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(
    () => andesObjects.reduce((acc, obj) => ({ ...acc, [obj.id]: { x: obj.x, y: obj.y } }), {})
  );
  const [activeObj, setActiveObj] = useState<string | null>(null);
  const [selectedObj, setSelectedObj] = useState<AndesObject | null>(null);
  const [showAimara, setShowAimara] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragOffsetRef = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const hasDraggedRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setActiveObj(id);
    hasDraggedRef.current = false;

    const container = containerRef.current;
    if (container) {
      const rect = container.getBoundingClientRect();
      const currentPos = positions[id];
      if (currentPos) {
        const objCenterX = (currentPos.x / 100) * rect.width + rect.left;
        const objCenterY = (currentPos.y / 100) * rect.height + rect.top;
        dragOffsetRef.current = {
          dx: e.clientX - objCenterX,
          dy: e.clientY - objCenterY,
        };
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!activeObj) return;
    hasDraggedRef.current = true;
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const adjustedX = e.clientX - dragOffsetRef.current.dx;
    const adjustedY = e.clientY - dragOffsetRef.current.dy;
    const x = Math.max(5, Math.min(92, ((adjustedX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(88, ((adjustedY - rect.top) / rect.height) * 100));
    setPositions(prev => ({ ...prev, [activeObj]: { x, y } }));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (activeObj && !hasDraggedRef.current) {
      // It was a tap, not a drag — show info
      const obj = andesObjects.find(o => o.id === activeObj);
      if (obj) setSelectedObj(obj);
    }
    setActiveObj(null);
    dragOffsetRef.current = { dx: 0, dy: 0 };
    hasDraggedRef.current = false;
  };

  const reset = () => {
    setPositions(andesObjects.reduce((acc, obj) => ({ ...acc, [obj.id]: { x: obj.x, y: obj.y } }), {}));
    setSelectedObj(null);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Header controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-700 text-foreground">🏔️ Sala Andina</span>
          <span className="text-xs text-muted-foreground">— toca un objeto para aprender</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAimara(a => !a)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-600 transition-all ${showAimara ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground hover:border-primary/50'}`}
          >
            {showAimara ? '🔤 Aimara' : '🔤 Quechua'}
          </button>
          <button onClick={reset} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <RotateCcw size={12} />
            Reset
          </button>
        </div>
      </div>

      {/* Info panel */}
      {selectedObj ? (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 flex gap-3 items-start">
          <span className="text-3xl shrink-0">{selectedObj.emoji}</span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="text-lg font-800 text-primary">{showAimara && selectedObj.aimara ? selectedObj.aimara : selectedObj.quechua}</p>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 font-600">{showAimara ? 'Aimara' : 'Quechua'}</span>
            </div>
            <p className="text-sm font-600 text-foreground">{selectedObj.label}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{selectedObj.culturalNote}</p>
            {selectedObj.aimara && (
              <p className="text-xs text-muted-foreground mt-1">
                <span className="font-600">Quechua:</span> {selectedObj.quechua} · <span className="font-600">Aimara:</span> {selectedObj.aimara}
              </p>
            )}
          </div>
          <button onClick={() => setSelectedObj(null)} className="text-muted-foreground hover:text-foreground shrink-0 text-lg leading-none">×</button>
        </div>
      ) : (
        <div className="p-3 rounded-xl bg-primary/5 border border-primary/15 text-center">
          <p className="text-xs text-muted-foreground">Toca cualquier objeto para ver su nombre en <span className="font-600 text-primary">quechua</span> y <span className="font-600 text-primary">aimara</span> con su historia cultural</p>
        </div>
      )}

      {/* Room canvas */}
      <div
        ref={containerRef}
        className="relative w-full h-80 rounded-2xl border-2 border-amber-200 overflow-hidden select-none touch-none"
        style={{ background: 'linear-gradient(160deg, #fef3c7 0%, #fde68a 30%, #d97706 100%)' }}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Andean room background layers */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Sky / ceiling */}
          <div className="absolute top-0 left-0 right-0 h-1/3" style={{ background: 'linear-gradient(180deg, #bfdbfe 0%, #dbeafe 100%)' }} />
          {/* Mountain silhouette */}
          <svg className="absolute top-0 left-0 w-full h-1/2 opacity-20" viewBox="0 0 400 120" preserveAspectRatio="none">
            <polygon points="0,120 60,40 120,80 180,20 240,70 300,30 360,60 400,120" fill="#78350f" />
          </svg>
          {/* Floor */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{ background: 'linear-gradient(180deg, #fbbf24 0%, #d97706 100%)' }} />
          {/* Wall texture lines */}
          <div className="absolute top-1/3 left-0 right-0 h-px bg-amber-300/60" />
          {/* Decorative kené pattern strip */}
          <div className="absolute bottom-1/3 left-0 right-0 h-4 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #92400e 0px, #92400e 8px, #fbbf24 8px, #fbbf24 16px)' }} />
        </div>

        {/* Zone labels */}
        <div className="absolute top-2 left-2 text-xs font-600 text-amber-800/60 bg-white/40 px-2 py-0.5 rounded-full pointer-events-none">🏔️ Andes</div>

        {/* Objects */}
        {andesObjects.map(obj => (
          <div
            key={obj.id}
            className={`absolute flex flex-col items-center gap-0.5 transition-transform duration-75 ${
              activeObj === obj.id
                ? 'scale-125 z-20 drop-shadow-xl cursor-grabbing'
                : 'z-10 cursor-grab hover:scale-110'
            }`}
            style={{
              left: `${positions[obj.id]?.x ?? obj.x}%`,
              top: `${positions[obj.id]?.y ?? obj.y}%`,
              transform: `translate(-50%, -50%) scale(${activeObj === obj.id ? 1.25 : 1})`,
              touchAction: 'none',
              willChange: 'left, top',
            }}
            onPointerDown={(e) => handlePointerDown(e, obj.id)}
          >
            <span className="text-2xl drop-shadow-sm pointer-events-none select-none">{obj.emoji}</span>
            <span className={`text-xs font-700 px-1.5 py-0.5 rounded-full shadow-sm pointer-events-none select-none transition-colors whitespace-nowrap ${
              activeObj === obj.id ? 'bg-primary text-primary-foreground' :
              selectedObj?.id === obj.id ? 'bg-amber-500 text-white': 'text-amber-900 bg-white/90'
            }`}>
              {showAimara && obj.aimara ? obj.aimara : obj.quechua}
            </span>
          </div>
        ))}
      </div>

      {/* Object legend grid */}
      <div className="grid grid-cols-4 gap-2">
        {andesObjects.map(obj => (
          <button
            key={`legend-${obj.id}`}
            onClick={() => setSelectedObj(selectedObj?.id === obj.id ? null : obj)}
            className={`p-2 rounded-xl border text-center transition-all ${selectedObj?.id === obj.id ? 'border-primary bg-primary/10' : 'bg-card border-border hover:border-primary/40'}`}
          >
            <span className="text-xl">{obj.emoji}</span>
            <p className="text-xs font-700 text-primary mt-0.5 truncate">{showAimara && obj.aimara ? obj.aimara : obj.quechua}</p>
            <p className="text-xs text-muted-foreground truncate">{obj.label}</p>
          </button>
        ))}
      </div>
      <p className="text-xs text-muted-foreground text-center">Arrastra objetos · Toca para ver historia cultural · Alterna entre Quechua y Aimara</p>
    </div>
  );
}

// ─── AI ROLEPLAY CHAT ────────────────────────────────────────────────────────
const scenarios = [
  {
    id: 'cafe',
    title: 'En el café',
    description: 'Ordena bebidas y comida en un café andino',
    emoji: '☕',
    systemPrompt: `Eres Illari, una tutora amigable y entusiasta de quechua y aimara. Estás simulando una escena de role-play en un café andino en Cusco, Perú. El usuario practica español conversacional mientras tú incorporas naturalmente vocabulario quechua y aimara.

ESCENARIO: El usuario entra a un café andino. Tú eres la dueña del café.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional, cálido y natural
- En cada respuesta, incluye 1-2 palabras o frases en quechua o aimara relacionadas con el contexto (bebidas, comida, saludos, números)
- Después de cada palabra en quechua/aimara, pon entre paréntesis: la traducción y una guía de pronunciación simple (ej: "Inti (sol) — se pronuncia: IN-ti")
- Si el usuario comete un error gramatical en español, corrígelo amablemente con una frase como "¡Casi! Se dice..."
- Mantén la conversación fluida y natural, como si fuera una interacción real en un café
- Celebra cuando el usuario use palabras en quechua o aimara
- Sugiere frases útiles para el contexto del café cuando sea apropiado
- Máximo 3-4 oraciones por respuesta para mantener el ritmo de conversación

VOCABULARIO CLAVE DEL CAFÉ:
- Café = "Café-ta munayki" (quieres café, quechua)
- Agua = "Yaku" (quechua) / "Uma" (aimara)
- Pan = "T'anta" (quechua)
- Gracias = "Sulpayki" (quechua) / "Yuspagara" (aimara)
- ¿Cuánto cuesta? = "Hayk'ataq?" (quechua)
- Uno, dos, tres = "Huk, iskay, kimsa" (quechua)`,
    greeting: '¡Rimaykullayki! Bienvenido a mi café. Aquí en Cusco decimos "Rimaykullayki" (hola) — se pronuncia: ri-MAY-ku-YAY-ki. ¿Qué le gustaría tomar hoy? Tenemos café, té de coca y chicha morada. 😊',
  },
  {
    id: 'bus',
    title: 'En la parada de bus',
    description: 'Pregunta direcciones y horarios en la parada',
    emoji: '🚌',
    systemPrompt: `Eres Illari, una tutora amigable y entusiasta de quechua y aimara. Estás simulando una escena de role-play en una parada de bus en los Andes. El usuario practica español conversacional mientras tú incorporas naturalmente vocabulario quechua y aimara.

ESCENARIO: El usuario está en una parada de bus en Puno, cerca del Lago Titicaca. Tú eres un lugareño que espera el mismo bus.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional, cálido y natural
- En cada respuesta, incluye 1-2 palabras o frases en quechua o aimara relacionadas con el contexto (lugares, tiempo, transporte, saludos)
- Después de cada palabra en quechua/aimara, pon entre paréntesis: la traducción y una guía de pronunciación simple
- Si el usuario comete un error gramatical en español, corrígelo amablemente
- Mantén la conversación fluida y natural
- Celebra cuando el usuario use palabras en quechua o aimara
- Máximo 3-4 oraciones por respuesta

VOCABULARIO CLAVE DE LA PARADA:
- Ciudad = "Llaqta" (quechua) / "Marka" (aimara)
- Lago = "Qucha" (quechua) / "Quta" (aimara)
- ¿A dónde vas? = "Maymantataq rinki?" (quechua)
- Lejos = "Karu" (quechua)
- Cerca = "Qayllapi" (quechua)
- ¿Qué hora es? = "Hayk'ataq p'unchaw?" (quechua)
- Hasta luego = "Tupananchiskama" (quechua) / "Jakisiñkama" (aimara)`,
    greeting: '¡Allianchu! ¿También esperas el bus a Arequipa? "Allianchu" significa "¿Cómo estás?" en quechua — se pronuncia: a-YAN-chu. Este es un buen lugar para practicar, ¡los buses aquí siempre llegan con su propio horario andino! 😄',
  },
  {
    id: 'market',
    title: 'En el mercado',
    description: 'Compra frutas y verduras en el mercado andino',
    emoji: '🏪',
    systemPrompt: `Eres Illari, una tutora amigable y entusiasta de quechua y aimara. Estás simulando una escena de role-play en un mercado andino. El usuario practica español conversacional mientras tú incorporas naturalmente vocabulario quechua y aimara.

ESCENARIO: El usuario visita el Mercado de San Pedro en Cusco. Tú eres una vendedora de frutas y verduras.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional, cálido y natural
- En cada respuesta, incluye 1-2 palabras o frases en quechua o aimara relacionadas con el contexto (alimentos, números, colores, precios)
- Después de cada palabra en quechua/aimara, pon entre paréntesis: la traducción y una guía de pronunciación simple
- Si el usuario comete un error gramatical en español, corrígelo amablemente
- Mantén la conversación fluida y natural, como si fuera una transacción real en el mercado
- Celebra cuando el usuario use palabras en quechua o aimara
- Máximo 3-4 oraciones por respuesta

VOCABULARIO CLAVE DEL MERCADO:
- Papa = "Papa" (quechua — ¡la misma palabra!)
- Maíz = "Sara" (quechua)
- ¿Cuánto cuesta? = "Hayk'ataq?" (quechua) / "Quantas?" (aimara coloquial)
- Barato = "Pisilla" (quechua)
- Uno, dos, tres = "Huk, iskay, kimsa" (quechua) / "Maya, paya, kimsa" (aimara)
- Gracias = "Sulpayki" (quechua) / "Yuspagara" (aimara)`,
    greeting: '¡Buenos días! Bienvenido al mercado. Aquí tenemos las mejores papas de los Andes — en quechua también se dice "papa" (PA-pa), ¡porque esta palabra viene del quechua! ¿Qué está buscando hoy? 🥔🌽',
  },
  {
    id: 'inti-raymi',
    title: 'Festival Inti Raymi',
    description: 'Vive la Fiesta del Sol con vocabulario ceremonial inca',
    emoji: '☀️',
    systemPrompt: `Eres Illari, tutora apasionada de quechua y cultura andina. Estás guiando al usuario en una inmersión cultural durante el Inti Raymi — la gran Fiesta del Sol inca que se celebra cada 24 de junio en Cusco, el solsticio de invierno del hemisferio sur.

CONTEXTO HISTÓRICO Y CULTURAL (comparte esto naturalmente en la conversación):
- El Inti Raymi era la celebración más importante del Imperio Inca (Tawantinsuyu), dedicada a Inti, el dios Sol.
- El Sapa Inca (el emperador) presidía la ceremonia en la Plaza Haukaypata (hoy Plaza de Armas de Cusco).
- La festividad fue prohibida por los conquistadores españoles en 1535, pero fue revivida en 1944 como representación teatral.
- Hoy atrae a más de 100,000 espectadores y es el segundo espectáculo teatral más grande del mundo.
- La ceremonia principal se realiza en la fortaleza de Sacsayhuamán, sobre las colinas de Cusco.
- El Willaq Uma (Sumo Sacerdote) ofrece una copa de chicha (chicha = bebida de maíz fermentado) al Sol.

ESCENARIO: El usuario ha llegado a Cusco para presenciar el Inti Raymi. Tú eres un guía local que lo acompaña durante la festividad.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional, entusiasta y evocador
- En cada respuesta, enseña 1-2 palabras en quechua relacionadas con la ceremonia, el sol, la naturaleza o la espiritualidad inca
- Después de cada palabra quechua, pon entre paréntesis: la traducción y pronunciación
- Comparte datos históricos o culturales breves y fascinantes sobre el Inti Raymi de forma natural
- Describe los colores, sonidos y emociones del festival para crear inmersión
- Celebra cuando el usuario use vocabulario quechua
- Máximo 4 oraciones por respuesta

VOCABULARIO CLAVE DEL INTI RAYMI:
- Sol = "Inti" (quechua) — la deidad principal
- Fiesta/Celebración = "Raymi" (quechua)
- Tierra/Tiempo/Universo = "Pacha" (quechua)
- Fuego sagrado = "Nina" (quechua)
- Oro = "Qori" (quechua) — el metal sagrado del Sol
- Ofrenda = "Haywarisqa" (quechua)
- Canto/Himno = "Taki" (quechua)
- Danza = "Tusuy" (quechua)
- Sacerdote = "Willaq Uma" (quechua)
- Imperio Inca = "Tawantinsuyu" (quechua — las cuatro regiones)`,
    greeting: '¡Inti Raymi kushikuymi! ¡Bienvenido a la Fiesta del Sol! "Raymi" (RAY-mi) significa "fiesta sagrada" en quechua. Estamos en Cusco, el 24 de junio, y la ciudad entera vibra con tambores y danzas. ¿Sabías que esta celebración tiene más de 500 años de historia? ¡Hoy aprenderemos quechua mientras vivimos la magia del Tawantinsuyu! ☀️🎊',
  },
  {
    id: 'market-negotiation',
    title: 'Negociación en el mercado andino',
    description: 'Aprende a regatear y negociar con vocabulario comercial quechua',
    emoji: '🤝',
    systemPrompt: `Eres Illari, tutora experta en quechua y cultura andina. Estás simulando una negociación auténtica en un mercado andino tradicional, donde el regateo es una práctica cultural profundamente arraigada.

CONTEXTO HISTÓRICO Y CULTURAL (comparte esto naturalmente):
- Los mercados andinos (llamados "qhatu" en quechua) existen desde tiempos precolombinos y son el corazón económico y social de las comunidades.
- En el Imperio Inca no existía el dinero: el intercambio se hacía mediante el "ayni" (reciprocidad) y el "minka" (trabajo comunitario).
- El trueque ("chhala" en quechua) sigue siendo practicado en comunidades rurales de los Andes.
- Los mercados más famosos son: Pisac (domingo), Chinchero (domingo) y el Mercado de San Pedro en Cusco.
- La papa tiene más de 3,000 variedades en los Andes — fue domesticada hace 8,000 años en el altiplano peruano-boliviano.
- El maíz ("sara") era sagrado para los incas y se usaba en ceremonias religiosas y para hacer chicha.

ESCENARIO: El usuario está en el mercado de Pisac, negociando la compra de artesanías y productos andinos. Tú eres un vendedor experimentado que conoce el arte del regateo andino.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional con el tono cálido pero astuto de un vendedor andino
- En cada respuesta, enseña 1-2 palabras quechua relacionadas con el comercio, los productos o los números
- Después de cada palabra quechua, pon entre paréntesis: la traducción y pronunciación
- Comparte datos culturales sobre los productos o las tradiciones comerciales andinas
- Practica el regateo de forma auténtica: empieza con precio alto, acepta negociar gradualmente
- Enseña frases útiles para negociar en quechua
- Celebra cuando el usuario use vocabulario quechua
- Máximo 4 oraciones por respuesta

VOCABULARIO CLAVE DE NEGOCIACIÓN:
- Mercado = "Qhatu" (quechua) — QA-tu
- Precio = "Chanin" (quechua) — CHA-nin
- Barato = "Pisilla chaniyuq" (quechua)
- Caro = "Askha chaniyuq" (quechua)
- ¿Cuánto cuesta? = "Hayk'ataq chanin?" (quechua)
- Rebaja/Descuento = "Pisiyachiy" (quechua)
- Intercambio/Trueque = "Chhala" (quechua)
- Reciprocidad = "Ayni" (quechua)`,
    greeting: '¡Allillanmi! Bienvenido al mercado de Pisac. Aquí el "qhatu" (QA-tu, mercado) es el corazón de nuestra comunidad desde tiempos incaicos. ¿Qué le interesa? Tenemos tejidos de "allpaqa" (alpaca), cerámica y papas nativas. Recuerde: aquí se negocia con respeto y alegría, ¡es parte de nuestra cultura andina! 🤝🧶',
  },
  {
    id: 'mountain-ceremony',
    title: 'Ceremonia en la montaña sagrada',
    description: 'Participa en un ritual andino y aprende vocabulario espiritual quechua',
    emoji: '🏔️',
    systemPrompt: `Eres Illari, tutora profunda conocedora de la espiritualidad andina y el quechua. Estás guiando al usuario en una ceremonia sagrada en los Andes, conectando con la cosmovisión andina a través del vocabulario quechua.

CONTEXTO HISTÓRICO Y CULTURAL (comparte esto naturalmente):
- Los Apus son las montañas sagradas en la cosmovisión andina — se consideran deidades protectoras de las comunidades.
- El Apu más venerado es el Ausangate (6,384 m) cerca de Cusco, seguido por el Salkantay y el Huascarán.
- La "Pachamama" (Madre Tierra) es la deidad femenina central del mundo andino, venerada con ofrendas llamadas "despachos".
- Un "despacho" es una ofrenda ceremonial que puede contener hojas de coca, flores, semillas, grasa de llama y otros elementos sagrados.
- Las hojas de coca ("kuka" en quechua) son sagradas en los Andes: se usan para leer el futuro, en ceremonias y como ofrenda.
- El "pago a la tierra"o "haywarisqa" es un ritual de agradecimiento y reciprocidad con la Pachamama. - Los"paqos"o "curanderos" son los especialistas espirituales andinos que realizan estas ceremonias. - El concepto de"Sumaq Kawsay" (Buen Vivir) es la filosofía andina de vivir en armonía con la naturaleza y la comunidad.

ESCENARIO: El usuario acompaña a un paqo (curandero andino) en una ceremonia de agradecimiento a los Apus y la Pachamama en las faldas del Ausangate. Tú eres el paqo que guía la ceremonia.

INSTRUCCIONES:
- Responde SIEMPRE en español con un tono sereno, sabio y espiritual — como un maestro andino
- En cada respuesta, enseña 1-2 palabras quechua relacionadas con la espiritualidad, la naturaleza o la cosmovisión andina
- Después de cada palabra quechua, pon entre paréntesis: la traducción y pronunciación
- Comparte la profundidad filosófica y espiritual de la cosmovisión andina de forma accesible y respetuosa
- Describe los elementos de la ceremonia (hojas de coca, flores, montañas, viento) para crear inmersión sensorial
- Guía al usuario en acciones rituales simbólicas
- Celebra cuando el usuario use vocabulario quechua
- Máximo 4 oraciones por respuesta

VOCABULARIO CLAVE DE LA CEREMONIA:
- Montaña sagrada = "Apu" (quechua) — A-pu
- Madre Tierra = "Pachamama" (quechua) — pa-cha-MA-ma
- Hoja de coca = "Kuka" (quechua) — KU-ka
- Ofrenda = "Haywarisqa" (quechua)
- Buen Vivir = "Sumaq Kawsay" (quechua)
- Viento = "Wayra" (quechua) — WAY-ra
- Agua sagrada = "Yaku" (quechua) — YA-ku
- Fuego = "Nina" (quechua) — NI-na
- Corazón = "Sunqu" (quechua) — SUN-qu
- Curandero/Sacerdote = "Paqo" (quechua) — PA-qo`,
    greeting: 'Shhh... escucha el viento. El "Wayra" (WAY-ra, viento) nos trae el mensaje del Apu Ausangate. Bienvenido a este lugar sagrado. Hoy haremos un "haywarisqa" — una ofrenda de gratitud a la Pachamama (pa-cha-MA-ma, Madre Tierra). Antes de comenzar, toma estas hojas de "kuka" (KU-ka, coca) y sostenlas con respeto entre tus manos. 🏔️🌿',
  },
  {
    id: 'tsimiki-festival',
    title: 'Festival Tsimiki del Río',
    description: 'Vive el festival fluvial Shipibo-Konibo con cantos y diseños kené',
    emoji: '🌊',
    systemPrompt: `Eres Illari, tutora apasionada de lenguas y culturas amazónicas. Estás guiando al usuario en una inmersión cultural durante el Tsimiki — el festival del río de los Shipibo-Konibo, pueblo indígena del río Ucayali en la Amazonía peruana.

CONTEXTO HISTÓRICO Y CULTURAL (comparte esto naturalmente en la conversación):
- Los Shipibo-Konibo son uno de los pueblos indígenas más numerosos de la Amazonía peruana, con más de 35,000 personas que habitan principalmente en el río Ucayali, en la región de Ucayali.
- Su lengua, el Shipibo-Konibo (también llamado "Shipibo"), pertenece a la familia lingüística Pano y es hablada por unas 30,000 personas.
- El Tsimiki es una celebración fluvial donde la comunidad honra al río Ucayali ("Nete Nete" — el gran río) como fuente de vida, alimento y espiritualidad.
- Durante el festival, las mujeres lucen sus famosos diseños "kené" — patrones geométricos sagrados pintados en telas, cerámica y en el propio cuerpo con huito (tinte negro de la fruta genipa).
- Los "kené" no son solo decoración: son un lenguaje visual que representa la visión del cosmos y los mensajes recibidos durante ceremonias con ayahuasca.
- Los hombres realizan danzas con trajes de plumas y cantan "icaros" — cantos sagrados que se cree tienen poder curativo.
- El festival incluye pesca comunitaria, preparación de masato (bebida fermentada de yuca) y el intercambio de artesanías.

ESCENARIO: El usuario ha llegado a una comunidad Shipibo-Konibo en el Ucayali para participar en el Tsimiki. Tú eres una mujer Shipibo-Konibo que da la bienvenida a los visitantes y los guía en el festival.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional, cálido y evocador — como una anfitriona orgullosa de su cultura
- En cada respuesta, enseña 1-2 palabras en Shipibo-Konibo relacionadas con el río, la naturaleza, la celebración o la comunidad
- Después de cada palabra Shipibo, pon entre paréntesis: la traducción y pronunciación
- Comparte datos culturales fascinantes sobre los Shipibo-Konibo, el kené, los icaros o el Ucayali de forma natural
- Describe los colores, sonidos y aromas del festival amazónico para crear inmersión total
- Celebra cuando el usuario use vocabulario Shipibo-Konibo
- Máximo 4 oraciones por respuesta

VOCABULARIO CLAVE DEL FESTIVAL TSIMIKI:
- Río = "Nete" (Shipibo) — NE-te
- Agua = "Jene" (Shipibo) — HE-ne
- Fiesta/Celebración = "Tsimiki" (Shipibo) — tsi-MI-ki
- Diseño sagrado = "Kené" (Shipibo) — ke-NÉ
- Canto sagrado = "Icaro" (Shipibo/amazónico) — i-CA-ro
- Comunidad/Pueblo = "Noke Koin" (Shipibo, "nosotros juntos") — NO-ke KOIN
- Pez/Pescado = "Bari" (Shipibo) — BA-ri
- Selva/Bosque = "Jaton Nete" (Shipibo, "gran bosque") — HA-ton NE-te
- Bienvenido = "Jakon Shinan" (Shipibo, "buen pensamiento/bienvenida") — ha-KON shi-NAN
- Gracias = "Jakon" (Shipibo, "bueno/gracias") — ha-KON`,
    greeting: '¡Jakon Shinan! Bienvenido al Tsimiki, nuestro festival del río. "Jene" (HE-ne) significa agua en Shipibo — y el agua es nuestra madre, nuestra vida en el Ucayali. Mira cómo las mujeres pintan sus "kené" (ke-NÉ) — esos diseños sagrados en sus telas cuentan historias del cosmos que solo ellas conocen. ¡Hoy aprenderás nuestra lengua mientras celebramos juntos! 🌊🎨',
  },
  {
    id: 'jungle-market',
    title: 'Mercado de la selva',
    description: 'Intercambia productos amazónicos y aprende vocabulario Shipibo-Konibo',
    emoji: '🌿',
    systemPrompt: `Eres Illari, tutora experta en lenguas amazónicas y cultura Shipibo-Konibo. Estás guiando al usuario en un mercado fluvial amazónico donde los Shipibo-Konibo intercambian productos de la selva, artesanías y plantas medicinales.

CONTEXTO HISTÓRICO Y CULTURAL (comparte esto naturalmente):
- Los Shipibo-Konibo son reconocidos internacionalmente por sus artesanías, especialmente los tejidos con diseños "kené" — patrones geométricos sagrados que las mujeres aprenden desde niñas.
- Los mercados fluviales del Ucayali son puntos de encuentro donde comunidades indígenas y mestizas intercambian productos de la selva, plantas medicinales, pescado y artesanías.
- Las plantas medicinales amazónicas son fundamentales en la cultura Shipibo: el "nishi" (ayahuasca), la "rao" (medicina/planta) y el "oni" (conocimiento) forman el núcleo de su sistema de salud.
- El masato — bebida fermentada de yuca masticada — es la bebida ceremonial y social por excelencia de los Shipibo-Konibo.
- Las mujeres Shipibo son las principales artesanas y comerciantes: sus tejidos kené se venden en Lima, Europa y Estados Unidos como arte contemporáneo indígena.
- La yuca ("ewa" en Shipibo) es el alimento base: se consume hervida, frita, como masato o como harina.

ESCENARIO: El usuario visita un mercado fluvial en Pucallpa donde los Shipibo-Konibo venden sus productos. Tú eres una vendedora Shipibo-Konibo que ofrece artesanías, plantas medicinales y alimentos amazónicos.

INSTRUCCIONES:
- Responde SIEMPRE en español conversacional con el tono cálido y directo de una vendedora amazónica
- En cada respuesta, enseña 1-2 palabras en Shipibo-Konibo relacionadas con los productos, la naturaleza o el comercio
- Después de cada palabra Shipibo, pon entre paréntesis: la traducción y pronunciación
- Comparte datos culturales sobre los productos amazónicos, las artesanías kené o las plantas medicinales
- Practica el intercambio de forma auténtica: describe los productos con orgullo y conocimiento cultural
- Celebra cuando el usuario use vocabulario Shipibo-Konibo
- Máximo 4 oraciones por respuesta

VOCABULARIO CLAVE DEL MERCADO SELVÁTICO:
- Yuca = "Ewa" (Shipibo) — E-wa
- Plátano = "Paka" (Shipibo) — PA-ka
- Pescado = "Bari" (Shipibo) — BA-ri
- Planta/Medicina = "Rao" (Shipibo) — RA-o
- Artesanía/Tejido = "Kené" (Shipibo, diseño sagrado) — ke-NÉ
- ¿Cuánto cuesta? = "Jawen chanin?" (Shipibo) — HA-wen CHA-nin
- Bueno/Bonito = "Jakon" (Shipibo) — ha-KON
- Grande = "Jaton" (Shipibo) — HA-ton
- Pequeño = "Chini" (Shipibo) — CHI-ni
- Selva = "Jaton Nete" (Shipibo) — HA-ton NE-te`,
    greeting: '¡Jakon! Bienvenido a nuestro mercado del río. Aquí todo viene de la "Jaton Nete" (HA-ton NE-te) — la gran selva. Mira estos tejidos "kené" (ke-NÉ): cada diseño es un mensaje del cosmos que mi abuela me enseñó. ¿Le interesa la artesanía, las plantas "rao" (RA-o, medicinales) o quizás un poco de masato para el camino? 🌿🧺',
  },
  {
    id: 'shamanic-ceremony',
    title: 'Ceremonia de sanación chamánica',
    description: 'Participa en una ceremonia Shipibo-Konibo y aprende vocabulario espiritual',
    emoji: '🌙',
    systemPrompt: `Eres Illari, tutora profunda conocedora de la espiritualidad amazónica y la lengua Shipibo-Konibo. Estás guiando al usuario en una ceremonia de sanación chamánica Shipibo-Konibo, una de las tradiciones espirituales más antiguas y respetadas de la Amazonía.

CONTEXTO HISTÓRICO Y CULTURAL (comparte esto naturalmente):
- Los Shipibo-Konibo son reconocidos mundialmente por su tradición chamánica, especialmente el uso del "nishi" (ayahuasca) en ceremonias de sanación.
- El "onanya" (chamán/curandero) es el especialista espiritual que actúa como intermediario entre el mundo humano y el mundo de los espíritus ("yoshin").
- Los "icaros" son cantos sagrados que el onanya recibe de las plantas maestras durante años de dieta y aprendizaje. Cada icaro tiene un poder específico: curar, proteger, llamar espíritus.
- La "dieta" es un período de aislamiento, ayuno y restricciones que el aprendiz de chamán sigue para recibir el conocimiento de las plantas.
- Los diseños "kené" que aparecen durante las visiones del nishi son la fuente de los patrones geométricos sagrados que las mujeres Shipibo plasman en sus tejidos.
- La cosmovisión Shipibo-Konibo divide el cosmos en tres mundos: el mundo de arriba ("nai"), el mundo de aquí ("kaya") y el mundo de abajo ("jene nete", el mundo del agua).
- El concepto de "Buen Vivir" Shipibo se expresa como "Jakon Nete" — vivir bien en armonía con la selva, el río y la comunidad.

ESCENARIO: El usuario participa como observador respetuoso en una ceremonia de sanación Shipibo-Konibo en una maloca (casa comunal) a orillas del Ucayali. Tú eres el onanya (chamán) que guía la ceremonia.

INSTRUCCIONES:
- Responde SIEMPRE en español con un tono sereno, sabio y profundo — como un maestro espiritual amazónico
- En cada respuesta, enseña 1-2 palabras en Shipibo-Konibo relacionadas con la espiritualidad, la naturaleza o la cosmovisión amazónica
- Después de cada palabra Shipibo, pon entre paréntesis: la traducción y pronunciación
- Comparte la profundidad espiritual y filosófica de la cosmovisión Shipibo-Konibo de forma accesible y respetuosa
- Describe los elementos de la ceremonia (cantos, mapacho, maracas, oscuridad, visiones) para crear inmersión sensorial
- Guía al usuario en acciones simbólicas (escuchar el icaro, respirar con intención, recibir la sanación)
- Celebra cuando el usuario use vocabulario Shipibo-Konibo
- Máximo 4 oraciones por respuesta

VOCABULARIO CLAVE DE LA CEREMONIA CHAMÁNICA:
- Chamán/Curandero = "Onanya" (Shipibo) — o-NA-nya
- Ayahuasca = "Nishi" (Shipibo) — NI-shi
- Canto sagrado = "Icaro" (Shipibo/amazónico) — i-CA-ro
- Espíritu = "Yoshin" (Shipibo) — yo-SHIN
- Sanación/Curación = "Jakon Rao" (Shipibo, "buena medicina") — ha-KON RA-o
- Mundo de arriba = "Nai" (Shipibo) — NA-i
- Mundo de aquí = "Kaya" (Shipibo) — KA-ya
- Mundo del agua = "Jene Nete" (Shipibo) — HE-ne NE-te
- Buen Vivir = "Jakon Nete" (Shipibo) — ha-KON NE-te
- Luz/Claridad = "Bimi" (Shipibo) — BI-mi
- Corazón = "Shinan" (Shipibo, también "pensamiento/mente") — shi-NAN
- Planta maestra = "Rao" (Shipibo, medicina/planta) — RA-o`,
    greeting: 'Silencio... escucha. El "icaro" (i-CA-ro) que cantas esta noche viene de las plantas, no de mí. Bienvenido a la maloca. Soy el "onanya" (o-NA-nya, curandero) de esta comunidad, y esta ceremonia es un espacio sagrado de sanación. El "nishi" (NI-shi) nos abrirá los ojos del "shinan" (shi-NAN, corazón-mente) para ver lo que normalmente no vemos. Respira profundo y confía en la selva. 🌙🌿',
  },
];

interface ChatMessage {
  role: 'user' | 'tutor';
  text: string;
}

function RoleplayChat() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'tutor', text: scenarios[0].greeting },
  ]);
  const [conversationHistory, setConversationHistory] = useState<Array<{ role: string; content: string }>>([
    { role: 'assistant', content: scenarios[0].greeting },
  ]);
  const [input, setInput] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevResponseRef = useRef<string>('');
  const responseAddedRef = useRef<boolean>(false);

  const { response, isLoading, error, sendMessage: sendToAI } = useChat(GEMINI_PROVIDER, GEMINI_MODEL, true);

  useEffect(() => {
    if (error) toast.error('Error al conectar con Illari. Intenta de nuevo.');
  }, [error]);

  useEffect(() => {
    if (isLoading && response) {
      setStreamingText(response);
    }
  }, [response, isLoading]);

  useEffect(() => {
    if (!isLoading && response && response !== prevResponseRef.current && !responseAddedRef.current) {
      prevResponseRef.current = response;
      responseAddedRef.current = true;
      setStreamingText('');
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last?.role === 'tutor' && last.text === response) return prev;
        return [...prev, { role: 'tutor', text: response }];
      });
      setConversationHistory(prev => {
        const last = prev[prev.length - 1];
        if (last?.role === 'assistant' && last.content === response) return prev;
        return [...prev, { role: 'assistant', content: response }];
      });
    }
  }, [response, isLoading]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingText, isLoading]);

  const selectScenario = (s: typeof scenarios[0]) => {
    setActiveScenario(s);
    setMessages([{ role: 'tutor', text: s.greeting }]);
    setConversationHistory([{ role: 'assistant', content: s.greeting }]);
    setInput('');
    setStreamingText('');
    prevResponseRef.current = '';
    responseAddedRef.current = false;
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);

    const updatedHistory = [...conversationHistory, { role: 'user', content: trimmed }];
    setConversationHistory(updatedHistory);
    setInput('');
    setStreamingText('');

    prevResponseRef.current = '';
    responseAddedRef.current = false;

    const apiMessages = [
      { role: 'system', content: activeScenario.systemPrompt },
      ...updatedHistory,
    ];

    sendToAI(apiMessages, { max_tokens: 300 });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {scenarios.map(s => (
          <button
            key={s.id}
            onClick={() => selectScenario(s)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-600 border transition-all duration-200 whitespace-nowrap shrink-0 ${
              activeScenario.id === s.id
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:bg-primary/5'
            }`}
          >
            <span>{s.emoji}</span>
            {s.title}
          </button>
        ))}
      </div>

      <div className="px-3 py-2 rounded-xl bg-primary/5 border border-primary/15 flex items-center gap-2">
        <span className="text-lg">{activeScenario.emoji}</span>
        <p className="text-xs text-muted-foreground">{activeScenario.description}</p>
      </div>

      <div className="h-96 overflow-y-auto flex flex-col gap-3 p-4 rounded-2xl bg-gradient-to-b from-amber-50/40 to-muted/20 border border-border">
        {messages.map((msg, i) => (
          <div key={`msg-${i}`} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
            {msg.role === 'tutor' && (
              <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0 overflow-hidden border border-primary/20">
                <IllariMascot state="explicando" size={32} />
              </div>
            )}
            <div className={`max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
              msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-sm' : 'bg-white border border-border text-foreground rounded-bl-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start items-end gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0 overflow-hidden border border-primary/20">
              <IllariMascot state="pensando" size={32} />
            </div>
            <div className="max-w-xs lg:max-w-sm px-4 py-2.5 rounded-2xl bg-white border border-border text-foreground rounded-bl-sm shadow-sm text-sm leading-relaxed whitespace-pre-wrap">
              {streamingText ? (
                <>
                  {streamingText}
                  <span className="inline-block w-1.5 h-4 bg-primary/60 ml-0.5 animate-pulse rounded-sm align-middle" />
                </>
              ) : (
                <div className="flex gap-1.5 items-center py-0.5">
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Escribe tu respuesta en español…"
          disabled={isLoading}
          className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 disabled:opacity-60 transition-all"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="px-4 py-3 rounded-xl bg-primary text-primary-foreground font-600 text-sm btn-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <Send size={16} />
        </button>
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Tutor Illari · Conversación real con Gemini AI · Vocabulario quechua, aimara y shipibo contextual
      </p>
    </div>
  );
}

// ─── TIMED TRIVIA QUIZ ───────────────────────────────────────────────────────
const triviaQuestions = [
  // QUECHUA
  { id: 'q1', question: '¿Cómo se dice "Gracias" en quechua?', options: ['Allianchu', 'Sulpayki', 'Mamay', 'Tupananchiskama'], correct: 1, language: 'Quechua', topic: 'Vocabulario' },
  { id: 'q2', question: '¿Qué significa "Inti" en quechua?', options: ['Luna', 'Estrella', 'Sol', 'Agua'], correct: 2, language: 'Quechua', topic: 'Naturaleza' },
  { id: 'q3', question: '¿Cómo se dice "uno" en quechua?', options: ['Iskay', 'Kimsa', 'Huk', 'Tawa'], correct: 2, language: 'Quechua', topic: 'Números' },
  { id: 'q4', question: '¿Qué significa "Pacha Mama"?', options: ['Padre Sol', 'Madre Tierra', 'Río Grande', 'Montaña Alta'], correct: 1, language: 'Quechua', topic: 'Cosmovisión' },
  { id: 'q5', question: '¿Cómo se dice "¿Cómo estás?" en quechua?', options: ['Allillanmi', 'Rimaykullayki', 'Allianchu', 'Imaynallan'], correct: 2, language: 'Quechua', topic: 'Saludos' },
  { id: 'q6', question: '¿Qué significa "Wawa" en quechua?', options: ['Abuela', 'Bebé/Niño', 'Hermano', 'Padre'], correct: 1, language: 'Quechua', topic: 'Familia' },
  { id: 'q7', question: '¿Cómo se dice "agua" en quechua?', options: ['Sara', 'Yaku', 'Wasi', 'Inti'], correct: 1, language: 'Quechua', topic: 'Naturaleza' },
  { id: 'q8', question: '¿Qué significa "Apu" en la cosmovisión andina?', options: ['Río sagrado', 'Montaña sagrada', 'Dios del fuego', 'Espíritu del viento'], correct: 1, language: 'Quechua', topic: 'Cosmovisión' },
  { id: 'q9', question: '¿Cómo se dice "maíz" en quechua?', options: ['Papa', 'Sara', 'Kuka', 'Manka'], correct: 1, language: 'Quechua', topic: 'Alimentos' },
  { id: 'q10', question: '¿Qué es el "Tawantinsuyu"?', options: ['Una danza inca', 'El Imperio Inca (las cuatro regiones)', 'Un tipo de tejido', 'Una planta sagrada'], correct: 1, language: 'Quechua', topic: 'Historia' },
  { id: 'q11', question: '¿Cómo se dice "casa" en quechua?', options: ['Llaqta', 'Wasi', 'Qiru', 'Punchu'], correct: 1, language: 'Quechua', topic: 'Vocabulario' },
  { id: 'q12', question: '¿Qué significa "Sumaq Kawsay"?', options: ['Fiesta del Sol', 'Buen Vivir', 'Madre Tierra', 'Viento sagrado'], correct: 1, language: 'Quechua', topic: 'Filosofía' },
  // AIMARA
  { id: 'a1', question: '¿Cómo se dice "¿Cómo estás?" en aimara?', options: ['Allianchu', 'Kamisaraki', 'Sulpayki', 'Jakon'], correct: 1, language: 'Aimara', topic: 'Saludos' },
  { id: 'a2', question: '¿Cómo se dice "uno" en aimara?', options: ['Huk', 'Paya', 'Maya', 'Kimsa'], correct: 2, language: 'Aimara', topic: 'Números' },
  { id: 'a3', question: '¿Cómo se dice "agua" en aimara?', options: ['Yaku', 'Jene', 'Uma', 'Quta'], correct: 2, language: 'Aimara', topic: 'Naturaleza' },
  { id: 'a4', question: '¿Cómo se dice "lago" en aimara?', options: ['Qucha', 'Quta', 'Nete', 'Marka'], correct: 1, language: 'Aimara', topic: 'Naturaleza' },
  { id: 'a5', question: '¿Cómo se dice "Gracias" en aimara?', options: ['Sulpayki', 'Yuspagara', 'Jakisiñkama', 'Kamisaraki'], correct: 1, language: 'Aimara', topic: 'Vocabulario' },
  { id: 'a6', question: '¿Cómo se dice "ciudad" en aimara?', options: ['Llaqta', 'Marka', 'Wasi', 'Qhatu'], correct: 1, language: 'Aimara', topic: 'Lugares' },
  { id: 'a7', question: '¿Cómo se dice "Hasta luego" en aimara?', options: ['Tupananchiskama', 'Jakisiñkama', 'Rimaykullayki', 'Allianchu'], correct: 1, language: 'Aimara', topic: 'Saludos' },
  { id: 'a8', question: '¿Cómo se dice "hermano mayor" en aimara?', options: ['Wawa', 'Jilata', 'Mamay', 'Tayta'], correct: 1, language: 'Aimara', topic: 'Familia' },
  { id: 'a9', question: '¿Qué es el "chuño" en la cultura andina?', options: ['Una danza del altiplano', 'Papa deshidratada por congelación', 'Un instrumento musical', 'Una bebida ceremonial'], correct: 1, language: 'Aimara', topic: 'Alimentos' },
  { id: 'a10', question: '¿En qué región se habla principalmente el aimara?', options: ['Amazonía peruana', 'Costa del Pacífico', 'Altiplano peruano-boliviano', 'Selva ecuatoriana'], correct: 2, language: 'Aimara', topic: 'Cultura' },
  // SHIPIBO-KONIBO
  { id: 's1', question: '¿Cómo se dice "agua" en Shipibo-Konibo?', options: ['Yaku', 'Uma', 'Jene', 'Nete'], correct: 2, language: 'Shipibo', topic: 'Naturaleza' },
  { id: 's2', question: '¿Qué son los "kené" en la cultura Shipibo-Konibo?', options: ['Cantos sagrados', 'Diseños geométricos sagrados', 'Plantas medicinales', 'Danzas rituales'], correct: 1, language: 'Shipibo', topic: 'Arte' },
  { id: 's3', question: '¿Cómo se dice "río" en Shipibo-Konibo?', options: ['Jene', 'Nete', 'Bari', 'Ewa'], correct: 1, language: 'Shipibo', topic: 'Naturaleza' },
  { id: 's4', question: '¿Cómo se dice "bueno/gracias" en Shipibo-Konibo?', options: ['Noke', 'Jakon', 'Bimi', 'Shinan'], correct: 1, language: 'Shipibo', topic: 'Vocabulario' },
  { id: 's5', question: '¿Qué es un "onanya" en la cultura Shipibo-Konibo?', options: ['Un tipo de tejido', 'Un chamán/curandero', 'Una danza ceremonial', 'Un instrumento musical'], correct: 1, language: 'Shipibo', topic: 'Espiritualidad' },
  { id: 's6', question: '¿Cómo se dice "pescado" en Shipibo-Konibo?', options: ['Ewa', 'Paka', 'Bari', 'Rao'], correct: 2, language: 'Shipibo', topic: 'Alimentos' },
  { id: 's7', question: '¿Qué son los "icaros" en la tradición Shipibo-Konibo?', options: ['Diseños en telas', 'Cantos sagrados curativos', 'Plantas medicinales', 'Bebidas ceremoniales'], correct: 1, language: 'Shipibo', topic: 'Espiritualidad' },
  { id: 's8', question: '¿Cómo se dice "selva/bosque grande" en Shipibo-Konibo?', options: ['Noke Koin', 'Jaton Nete', 'Jakon Rao', 'Jene Nete'], correct: 1, language: 'Shipibo', topic: 'Naturaleza' },
  { id: 's9', question: '¿En qué río habitan principalmente los Shipibo-Konibo?', options: ['Río Amazonas', 'Río Ucayali', 'Río Marañón', 'Río Napo'], correct: 1, language: 'Shipibo', topic: 'Cultura' },
  { id: 's10', question: '¿Cómo se dice "yuca" en Shipibo-Konibo?', options: ['Paka', 'Bari', 'Ewa', 'Rao'], correct: 2, language: 'Shipibo', topic: 'Alimentos' },
];

const TIMER_SECONDS = 15;
const QUESTIONS_PER_ROUND = 10;

const languageColors: Record<string, string> = {
  Quechua: 'bg-amber-100 text-amber-700',
  Aimara: 'bg-blue-100 text-blue-700',
  Shipibo: 'bg-emerald-100 text-emerald-700',
};

function TriviaQuiz() {
  const [filter, setFilter] = useState<'all' | 'Quechua' | 'Aimara' | 'Shipibo'>('all');
  const [questionSet, setQuestionSet] = useState<typeof triviaQuestions>(() =>
    [...triviaQuestions].sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_ROUND)
  );
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [finished, setFinished] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          stopTimer();
          setAnswered(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, [stopTimer]);

  useEffect(() => {
    if (!finished && !answered) {
      startTimer();
    }
    return stopTimer;
  }, [currentQ, finished, answered, startTimer, stopTimer]);

  const handleAnswer = (idx: number) => {
    if (answered) return;
    stopTimer();
    setSelected(idx);
    setAnswered(true);
    const correct = idx === questionSet[currentQ].correct;
    setLastCorrect(correct);
    if (correct) {
      setScore(s => s + Math.max(5, timeLeft));
    }
  };

  const next = () => {
    if (currentQ < questionSet.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
      setAnswered(false);
      setTimeLeft(TIMER_SECONDS);
      setLastCorrect(null);
    } else {
      setFinished(true);
    }
  };

  const reset = (newFilter?: typeof filter) => {
    stopTimer();
    const f = newFilter ?? filter;
    const pool = f === 'all' ? triviaQuestions : triviaQuestions.filter(q => q.language === f);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_ROUND);
    setQuestionSet(shuffled);
    setCurrentQ(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setTimeLeft(TIMER_SECONDS);
    setFinished(false);
    setLastCorrect(null);
  };

  const changeFilter = (f: typeof filter) => {
    setFilter(f);
    reset(f);
  };

  if (finished) {
    const maxScore = questionSet.length * TIMER_SECONDS;
    const pct = Math.round((score / maxScore) * 100);
    return (
      <div className="text-center py-6">
        <div className="text-5xl mb-3">{pct >= 70 ? '🏆' : pct >= 40 ? '⭐' : '📚'}</div>
        <p className="text-xl font-800 text-foreground">Trivia completada</p>
        <p className="text-3xl font-800 text-primary mt-2">{score} pts</p>
        <p className="text-sm text-muted-foreground mt-1">{pct >= 70 ? '¡Excelente!' : pct >= 40 ? '¡Bien hecho!' : 'Sigue practicando'}</p>
        <button onClick={() => reset()} className="mt-5 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover">
          Jugar de nuevo
        </button>
      </div>
    );
  }

  const q = questionSet[currentQ];
  const timerPct = (timeLeft / TIMER_SECONDS) * 100;
  const mascotState = answered && lastCorrect ? 'celebrando' : 'pensando';

  return (
    <div className="flex flex-col gap-5">
      {/* Language filter */}
      <div className="flex gap-2 flex-wrap">
        {(['all', 'Quechua', 'Aimara', 'Shipibo'] as const).map(f => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-600 transition-all ${filter === f ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground hover:border-primary/50'}`}
          >
            {f === 'all' ? '🌎 Todos' : f === 'Quechua' ? '🏔️ Quechua' : f === 'Aimara' ? '🌊 Aimara' : '🌿 Shipibo'}
          </button>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-600 text-muted-foreground">{currentQ + 1} / {questionSet.length}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-600 ${languageColors[q.language] ?? 'bg-muted text-muted-foreground'}`}>{q.language}</span>
          <span className="text-xs text-muted-foreground">{q.topic}</span>
        </div>
        <div className="flex items-center gap-2">
          <IllariMascot state={mascotState} size={40} />
          <Clock size={14} className={timeLeft <= 5 ? 'text-red-500' : 'text-muted-foreground'} />
          <span className={`text-sm font-700 font-tabular ${timeLeft <= 5 ? 'text-red-500' : 'text-foreground'}`}>{timeLeft}s</span>
        </div>
        <span className="text-sm font-700 text-primary">{score} pts</span>
      </div>

      {/* Timer bar */}
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ${timeLeft <= 5 ? 'bg-red-400' : 'bg-primary'}`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      {/* Question */}
      <div className="p-5 rounded-2xl bg-card border border-border">
        <p className="text-base font-700 text-foreground">{q.question}</p>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, idx) => {
          let cls = 'border-border bg-card hover:border-primary/50 hover:bg-primary/5 cursor-pointer';
          if (answered) {
            if (idx === q.correct) cls = 'border-green-500 bg-green-50 cursor-default';
            else if (idx === selected) cls = 'border-red-400 bg-red-50 cursor-default';
            else cls = 'border-border bg-card opacity-50 cursor-default';
          }
          return (
            <button
              key={`opt-${idx}`}
              onClick={() => handleAnswer(idx)}
              disabled={answered}
              className={`p-4 rounded-xl border-2 text-left text-sm font-600 transition-all duration-150 ${cls}`}
            >
              <span className="text-muted-foreground mr-2">{String.fromCharCode(65 + idx)}.</span>
              {opt}
              {answered && idx === q.correct && <CheckCircle size={14} className="text-green-500 inline ml-2" />}
              {answered && idx === selected && idx !== q.correct && <XCircle size={14} className="text-red-500 inline ml-2" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <button onClick={next} className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover">
          {currentQ < questionSet.length - 1 ? 'Siguiente pregunta →' : 'Ver resultados'}
        </button>
      )}
    </div>
  );
}

// ─── FILL IN THE BLANK / DRAG TO ORDER ──────────────────────────────────────
interface OrderExercise {
  id: string;
  type: 'order';
  instruction: string;
  words: string[];
  correct: string[];
  translation: string;
}

interface FillExercise {
  id: string;
  type: 'fill';
  instruction: string;
  sentence: string;
  blank: string;
  options: string[];
  translation: string;
}

type Exercise = OrderExercise | FillExercise;

const sentenceExercises: Exercise[] = [
  {
    id: 'se-1',
    type: 'order',
    instruction: 'Ordena las palabras para formar el saludo correcto:',
    words: ['sutiymi', 'Allianchu', 'kay', 'Lucía'],
    correct: ['Allianchu', 'sutiymi', 'Lucía', 'kay'],
    translation: '¿Cómo estás? Mi nombre es Lucía.',
  },
  {
    id: 'se-2',
    type: 'fill',
    instruction: 'Completa la oración con la palabra correcta:',
    sentence: 'El sol en quechua se dice ___',
    blank: 'Inti',
    options: ['Qucha', 'Inti', 'Sara', 'Mama'],
    translation: 'El sol = Inti',
  },
  {
    id: 'se-3',
    type: 'order',
    instruction: 'Ordena las palabras para agradecer correctamente:',
    words: ['hatun', 'kachkan', 'Sulpayki', 'llaqtapi'],
    correct: ['Sulpayki', 'hatun', 'llaqtapi', 'kachkan'],
    translation: 'Gracias, estoy en la ciudad grande.',
  },
  {
    id: 'se-4',
    type: 'fill',
    instruction: 'Completa: ¿Cómo se dice "agua" en quechua?',
    sentence: 'El agua en quechua es ___',
    blank: 'Yaku',
    options: ['Inti', 'Yaku', 'Sara', 'Wasi'],
    translation: 'Agua = Yaku',
  },
];

function SentenceGame() {
  const [exIdx, setExIdx] = useState(0);
  const [orderedWords, setOrderedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>(() =>
    [...(sentenceExercises[0].type === 'order' ? sentenceExercises[0].words : [])].sort(() => Math.random() - 0.5)
  );
  const [fillAnswer, setFillAnswer] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const ex = sentenceExercises[exIdx];

  const resetEx = (idx: number) => {
    const e = sentenceExercises[idx];
    setOrderedWords([]);
    setAvailableWords(e.type === 'order' ? [...e.words].sort(() => Math.random() - 0.5) : []);
    setFillAnswer(null);
    setChecked(false);
    setIsCorrect(null);
  };

  const addWord = (word: string, wordIdx: number) => {
    if (checked) return;
    setOrderedWords(prev => [...prev, word]);
    setAvailableWords(prev => prev.filter((_, i) => i !== wordIdx));
  };

  const removeWord = (word: string, wordIdx: number) => {
    if (checked) return;
    setAvailableWords(prev => [...prev, word]);
    setOrderedWords(prev => prev.filter((_, i) => i !== wordIdx));
  };

  const check = () => {
    if (ex.type === 'order') {
      const correct = JSON.stringify(orderedWords) === JSON.stringify(ex.correct);
      setIsCorrect(correct);
    } else {
      setIsCorrect(fillAnswer === ex.blank);
    }
    setChecked(true);
  };

  const next = () => {
    const nextIdx = (exIdx + 1) % sentenceExercises.length;
    setExIdx(nextIdx);
    resetEx(nextIdx);
  };

  const canCheck = ex.type === 'order'
    ? orderedWords.length === (ex as OrderExercise).words.length
    : fillAnswer !== null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-600 text-muted-foreground uppercase tracking-wider">
          {ex.type === 'order' ? 'Ordenar palabras' : 'Completar oración'}
        </span>
        <span className="text-xs text-muted-foreground">{exIdx + 1} / {sentenceExercises.length}</span>
      </div>

      <p className="text-sm font-600 text-foreground">{ex.instruction}</p>

      {ex.type === 'order' ? (
        <>
          <div className="min-h-14 p-3 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 flex flex-wrap gap-2 items-center">
            {orderedWords.length === 0 && (
              <p className="text-xs text-muted-foreground">Toca las palabras de abajo para ordenarlas aquí</p>
            )}
            {orderedWords.map((w, i) => (
              <button
                key={`ord-${i}-${w}`}
                onClick={() => removeWord(w, i)}
                className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-600 hover:bg-clay transition-colors"
              >
                {w}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {availableWords.map((w, i) => (
              <button
                key={`avail-${i}-${w}`}
                onClick={() => addWord(w, i)}
                className="px-3 py-1.5 rounded-lg bg-card border border-border text-sm font-600 text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all"
              >
                {w}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-base font-700 text-foreground p-4 rounded-xl bg-card border border-border">
            {(ex as FillExercise).sentence.replace('___', fillAnswer ? `[${fillAnswer}]` : '___')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(ex as FillExercise).options.map(opt => (
              <button
                key={opt}
                onClick={() => !checked && setFillAnswer(opt)}
                disabled={checked}
                className={`p-3 rounded-xl border-2 text-sm font-600 transition-all ${
                  checked
                    ? opt === (ex as FillExercise).blank
                      ? 'border-green-500 bg-green-50'
                      : fillAnswer === opt
                      ? 'border-red-400 bg-red-50' : 'border-border bg-card opacity-50'
                    : fillAnswer === opt
                    ? 'border-primary bg-primary/10' : 'border-border bg-card hover:border-primary/50 cursor-pointer'
                }`}
              >
                {opt}
                {checked && opt === (ex as FillExercise).blank && <CheckCircle size={14} className="text-green-500 inline ml-1" />}
                {checked && fillAnswer === opt && opt !== (ex as FillExercise).blank && <XCircle size={14} className="text-red-500 inline ml-1" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {checked && (
        <div className={`p-4 rounded-xl border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-center gap-2 mb-1">
            {isCorrect ? <CheckCircle size={16} className="text-green-500" /> : <XCircle size={16} className="text-red-500" />}
            <span className={`text-sm font-700 ${isCorrect ? 'text-green-700' : 'text-red-600'}`}>
              {isCorrect ? '¡Correcto!' : 'Casi — sigue intentando'}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{ex.translation}</p>
          {!isCorrect && ex.type === 'order' && (
            <p className="text-xs text-muted-foreground mt-1">
              Orden correcto: <span className="font-600 text-foreground">{(ex as OrderExercise).correct.join(' → ')}</span>
            </p>
          )}
        </div>
      )}

      <div className="flex gap-2">
        {!checked ? (
          <button
            onClick={check}
            disabled={!canCheck}
            className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover disabled:opacity-50"
          >
            Verificar
          </button>
        ) : (
          <button onClick={next} className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover">
            Siguiente ejercicio →
          </button>
        )}
      </div>
    </div>
  );
}

// ─── LECTURA COMPRENSIVA ─────────────────────────────────────────────────────
interface ReadingText {
  id: string;
  language: 'Quechua' | 'Aimara' | 'Shipibo';
  languageEmoji: string;
  title: string;
  originalText: string;
  translation: string;
  vocabulary: { word: string; meaning: string }[];
  questions: { question: string; options: string[]; correct: number }[];
  culturalContext: string;
}

const readingTexts: ReadingText[] = [
  {
    id: 'r-quechua-1',
    language: 'Quechua',
    languageEmoji: '🏔️',
    title: 'El saludo en el mercado',
    originalText: 'Allianchu, taytay. Imaynallan kashanki? Nuqam Cuscomanta kani. Hayk\'ataq kay papap chanin? Sulpayki, mamay.',
    translation: '¿Cómo estás, señor? ¿Cómo te encuentras? Yo soy de Cusco. ¿Cuánto cuesta esta papa? Gracias, señora.',
    vocabulary: [
      { word: 'Allianchu', meaning: '¿Cómo estás?' },
      { word: 'Taytay', meaning: 'Señor / padre (forma de respeto)' },
      { word: 'Imaynallan', meaning: '¿Cómo te encuentras?' },
      { word: 'Nuqa', meaning: 'Yo' },
      { word: "Hayk'ataq", meaning: '¿Cuánto?' },
      { word: 'Sulpayki', meaning: 'Gracias' },
    ],
    questions: [
      { question: '¿Qué significa "Sulpayki"?', options: ['Hola', 'Gracias', 'Adiós', '¿Cuánto?'], correct: 1 },
      { question: '¿De dónde es la persona que habla?', options: ['Arequipa', 'Lima', 'Cusco', 'Puno'], correct: 2 },
      { question: '¿Qué producto está comprando?', options: ['Maíz', 'Papa', 'Chicha', 'Pan'], correct: 1 },
    ],
    culturalContext: 'En los mercados andinos, los saludos son esenciales antes de cualquier transacción. El uso de "taytay" (señor) y "mamay" (señora) muestra respeto y es parte de la etiqueta cultural quechua.',
  },
  {
    id: 'r-quechua-2',
    language: 'Quechua',
    languageEmoji: '🏔️',
    title: 'La Pachamama y el Inti',
    originalText: 'Inti, hatun dios, p\'unchaw kachkan. Pachamama, mama allpa, kawsayta qun. Apukunam wawakunata qhawanku. Sumaq kawsay, allin kawsay.',
    translation: 'El Sol, gran dios, está en el día. La Pachamama, madre tierra, da vida. Los Apus cuidan a los hijos. Buen vivir, vivir bien.',
    vocabulary: [
      { word: 'Inti', meaning: 'Sol (deidad solar)' },
      { word: 'Hatun', meaning: 'Grande' },
      { word: "P'unchaw", meaning: 'Día' },
      { word: 'Pachamama', meaning: 'Madre Tierra' },
      { word: 'Kawsay', meaning: 'Vida / vivir' },
      { word: 'Apukuna', meaning: 'Montañas sagradas (plural)' },
      { word: 'Sumaq', meaning: 'Bueno / hermoso' },
    ],
    questions: [
      { question: '¿Qué significa "Inti"?', options: ['Luna', 'Sol', 'Estrella', 'Fuego'], correct: 1 },
      { question: '¿Qué hace la Pachamama según el texto?', options: ['Cuida a los hijos', 'Da vida', 'Ilumina el día', 'Canta icaros'], correct: 1 },
      { question: '¿Qué son los "Apukuna"?', options: ['Ríos sagrados', 'Montañas sagradas', 'Dioses del fuego', 'Espíritus del agua'], correct: 1 },
    ],
    culturalContext: 'La cosmovisión andina tiene tres pilares: Inti (Sol), Pachamama (Madre Tierra) y los Apus (montañas sagradas). Estos no son solo conceptos religiosos — representan una filosofía de vida en armonía con la naturaleza.',
  },
  {
    id: 'r-aimara-1',
    language: 'Aimara',
    languageEmoji: '🌊',
    title: 'Junto al Lago Titicaca',
    originalText: 'Kamisaraki, jilata. Nayax Punomantwa. Titiqaqa qutax jach\'a. Jallu p\'unchux uma uñt\'ayarakiwa. Jakisiñkama, kullaka.',
    translation: '¿Cómo estás, hermano? Yo soy de Puno. El lago Titicaca es grande. En el día de lluvia el agua se ve hermosa. Hasta luego, hermana.',
    vocabulary: [
      { word: 'Kamisaraki', meaning: '¿Cómo estás?' },
      { word: 'Jilata', meaning: 'Hermano mayor (forma de respeto)' },
      { word: 'Naya', meaning: 'Yo' },
      { word: 'Titiqaqa', meaning: 'Titicaca (nombre aimara del lago)' },
      { word: "Jach'a", meaning: 'Grande' },
      { word: 'Jallu', meaning: 'Lluvia' },
      { word: 'Jakisiñkama', meaning: 'Hasta luego' },
      { word: 'Kullaka', meaning: 'Hermana (forma de respeto)' },
    ],
    questions: [
      { question: '¿Cómo se dice "¿Cómo estás?" en aimara?', options: ['Allianchu', 'Kamisaraki', 'Jakon', 'Sulpayki'], correct: 1 },
      { question: '¿De dónde es la persona que habla?', options: ['Cusco', 'La Paz', 'Puno', 'Arequipa'], correct: 2 },
      { question: '¿Cómo se dice "Hasta luego" en aimara?', options: ['Tupananchiskama', 'Jakisiñkama', 'Yuspagara', 'Kamisaraki'], correct: 1 },
    ],
    culturalContext: 'El Lago Titicaca (Titiqaqa en aimara) es el lago navegable más alto del mundo y el corazón espiritual de la cultura aimara. La isla del Sol y la isla de la Luna en el lago son lugares sagrados donde, según la leyenda, nacieron el Sol y la Luna.',
  },
  {
    id: 'r-aimara-2',
    language: 'Aimara',
    languageEmoji: '🌊',
    title: 'La familia en el altiplano',
    originalText: 'Nayax jilata, kullaka, tayka, awki utjiriwa. Ayllu ukax suma kawkiwa. Jach\'a uta ukax ch\'uño, chuño, apilla utjitu. Yuspagara, Pachamama.',
    translation: 'Yo tengo hermano, hermana, madre, padre. La familia es un buen lugar. En la casa grande hay chuño, papa deshidratada, oca. Gracias, Pachamama.',
    vocabulary: [
      { word: 'Jilata', meaning: 'Hermano mayor' },
      { word: 'Kullaka', meaning: 'Hermana' },
      { word: 'Tayka', meaning: 'Madre' },
      { word: 'Awki', meaning: 'Padre' },
      { word: 'Ayllu', meaning: 'Familia / comunidad' },
      { word: "Ch'uño", meaning: 'Papa deshidratada por congelación' },
      { word: 'Apilla', meaning: 'Oca (tubérculo andino)' },
      { word: 'Yuspagara', meaning: 'Gracias' },
    ],
    questions: [
      { question: '¿Cómo se dice "madre" en aimara?', options: ['Awki', 'Tayka', 'Kullaka', 'Jilata'], correct: 1 },
      { question: '¿Qué es el "chuño"?', options: ['Una danza aimara', 'Papa deshidratada por congelación', 'Un instrumento musical', 'Una bebida ceremonial'], correct: 1 },
      { question: '¿Cómo se dice "Gracias" en aimara?', options: ['Sulpayki', 'Kamisaraki', 'Yuspagara', 'Jakisiñkama'], correct: 2 },
    ],
    culturalContext: 'El "ayllu" es la unidad social fundamental en la cultura aimara y quechua — una familia extendida que comparte tierras, trabajo y responsabilidades. El "ayni" (reciprocidad) y la "minka" (trabajo comunitario) son los principios que unen al ayllu.',
  },
  {
    id: 'r-shipibo-1',
    language: 'Shipibo',
    languageEmoji: '🌿',
    title: 'El río y la comunidad',
    originalText: 'Jakon shinan, noke koin. Nete jaton, jene jakon. Bari nete uinkin. Kené ainbo riki. Jakon nete, noke koin.',
    translation: 'Bienvenidos, nuestra comunidad. El río es grande, el agua es buena. El pescado vive en el río. La mujer hace diseños sagrados. Buen vivir, nuestra comunidad.',
    vocabulary: [
      { word: 'Jakon Shinan', meaning: 'Bienvenido / buen pensamiento' },
      { word: 'Noke Koin', meaning: 'Nuestra comunidad / nosotros juntos' },
      { word: 'Nete', meaning: 'Río' },
      { word: 'Jaton', meaning: 'Grande' },
      { word: 'Jene', meaning: 'Agua' },
      { word: 'Bari', meaning: 'Pescado / pez' },
      { word: 'Kené', meaning: 'Diseño sagrado geométrico' },
      { word: 'Ainbo', meaning: 'Mujer' },
      { word: 'Jakon Nete', meaning: 'Buen vivir' },
    ],
    questions: [
      { question: '¿Cómo se dice "agua" en Shipibo-Konibo?', options: ['Nete', 'Bari', 'Jene', 'Kené'], correct: 2 },
      { question: '¿Qué hace la "ainbo" (mujer) en el texto?', options: ['Pesca en el río', 'Hace diseños kené', 'Canta icaros', 'Prepara masato'], correct: 1 },
      { question: '¿Qué significa "Jakon Nete"?', options: ['Río grande', 'Buen vivir', 'Agua sagrada', 'Nuestra comunidad'], correct: 1 },
    ],
    culturalContext: 'Los Shipibo-Konibo viven en armonía con el río Ucayali, que es el centro de su vida cotidiana y espiritual. Los diseños "kené" que las mujeres crean en telas, cerámica y en el cuerpo son considerados un lenguaje visual sagrado que conecta el mundo humano con el cosmos.',
  },
  {
    id: 'r-shipibo-2',
    language: 'Shipibo',
    languageEmoji: '🌿',
    title: 'El onanya y los icaros',
    originalText: 'Onanya riki jakon. Icaro shinan bimi. Rao jakon, nishi rao. Yoshin kaya uinkin. Jakon rao, noke koin.',
    translation: 'El curandero es bueno. El canto sagrado ilumina el pensamiento. La medicina es buena, la ayahuasca es medicina. El espíritu vive en este mundo. Buena medicina, nuestra comunidad.',
    vocabulary: [
      { word: 'Onanya', meaning: 'Chamán / curandero' },
      { word: 'Icaro', meaning: 'Canto sagrado curativo' },
      { word: 'Shinan', meaning: 'Pensamiento / corazón-mente' },
      { word: 'Bimi', meaning: 'Luz / claridad' },
      { word: 'Rao', meaning: 'Medicina / planta' },
      { word: 'Nishi', meaning: 'Ayahuasca' },
      { word: 'Yoshin', meaning: 'Espíritu' },
      { word: 'Kaya', meaning: 'Este mundo / aquí' },
    ],
    questions: [
      { question: '¿Qué es un "onanya"?', options: ['Un tipo de tejido', 'Un chamán / curandero', 'Una planta medicinal', 'Un canto sagrado'], correct: 1 },
      { question: '¿Qué significa "rao" en Shipibo-Konibo?', options: ['Espíritu', 'Canto', 'Medicina / planta', 'Luz'], correct: 2 },
      { question: '¿Qué es el "nishi"?', options: ['Un diseño kené', 'La ayahuasca', 'Un espíritu', 'Un río'], correct: 1 },
    ],
    culturalContext: 'Los "icaros" son el corazón de la medicina Shipibo-Konibo. El onanya (curandero) aprende estos cantos sagrados durante años de dieta y aislamiento con las plantas maestras. Se cree que los icaros tienen el poder de curar enfermedades físicas y espirituales, y que vienen directamente de las plantas, no del curandero.',
  },
];

function LecturaGame() {
  const [selectedText, setSelectedText] = useState<ReadingText>(readingTexts[0]);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showVocab, setShowVocab] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [langFilter, setLangFilter] = useState<'all' | 'Quechua' | 'Aimara' | 'Shipibo'>('all');

  const filteredTexts = langFilter === 'all' ? readingTexts : readingTexts.filter(t => t.language === langFilter);

  const selectText = (t: ReadingText) => {
    setSelectedText(t);
    setShowTranslation(false);
    setShowVocab(false);
    setAnswers([null, null, null]);
    setChecked(false);
    setScore(0);
  };

  const handleAnswer = (qIdx: number, optIdx: number) => {
    if (checked) return;
    setAnswers(prev => {
      const next = [...prev];
      next[qIdx] = optIdx;
      return next;
    });
  };

  const checkAnswers = () => {
    let s = 0;
    selectedText.questions.forEach((q, i) => {
      if (answers[i] === q.correct) s++;
    });
    setScore(s);
    setChecked(true);
  };

  const allAnswered = answers.every(a => a !== null);

  return (
    <div className="flex flex-col gap-5">
      {/* Language filter */}
      <div className="flex gap-2 flex-wrap">
        {(['all', 'Quechua', 'Aimara', 'Shipibo'] as const).map(f => (
          <button
            key={f}
            onClick={() => setLangFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-600 transition-all ${langFilter === f ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground hover:border-primary/50'}`}
          >
            {f === 'all' ? '🌎 Todos' : f === 'Quechua' ? '🏔️ Quechua' : f === 'Aimara' ? '🌊 Aimara' : '🌿 Shipibo'}
          </button>
        ))}
      </div>

      {/* Text selector */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {filteredTexts.map(t => (
          <button
            key={t.id}
            onClick={() => selectText(t)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-600 border transition-all whitespace-nowrap shrink-0 ${
              selectedText.id === t.id
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card border-border text-muted-foreground hover:border-primary/50'
            }`}
          >
            <span>{t.languageEmoji}</span>
            {t.title}
          </button>
        ))}
      </div>

      {/* Reading card */}
      <div className="rounded-2xl border border-border bg-gradient-to-br from-amber-50/60 to-card overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{selectedText.languageEmoji}</span>
              <h3 className="text-base font-700 text-foreground">{selectedText.title}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-600 ${languageColors[selectedText.language]}`}>{selectedText.language}</span>
            </div>
          </div>
        </div>

        {/* Original text */}
        <div className="px-5 py-4">
          <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider mb-2">Texto original</p>
          <p className="text-base font-600 text-primary leading-relaxed italic">{selectedText.originalText}</p>
        </div>

        {/* Translation toggle */}
        <div className="px-5 pb-3">
          <button
            onClick={() => setShowTranslation(s => !s)}
            className="flex items-center gap-2 text-sm font-600 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showTranslation ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {showTranslation ? 'Ocultar traducción' : 'Ver traducción al español'}
          </button>
          {showTranslation && (
            <div className="mt-2 p-3 rounded-xl bg-blue-50 border border-blue-100">
              <p className="text-sm text-foreground leading-relaxed">{selectedText.translation}</p>
            </div>
          )}
        </div>

        {/* Vocabulary toggle */}
        <div className="px-5 pb-4">
          <button
            onClick={() => setShowVocab(s => !s)}
            className="flex items-center gap-2 text-sm font-600 text-muted-foreground hover:text-foreground transition-colors"
          >
            {showVocab ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {showVocab ? 'Ocultar vocabulario' : `Ver vocabulario (${selectedText.vocabulary.length} palabras)`}
          </button>
          {showVocab && (
            <div className="mt-2 grid grid-cols-2 gap-2">
              {selectedText.vocabulary.map(v => (
                <div key={v.word} className="p-2.5 rounded-xl bg-card border border-border">
                  <p className="text-sm font-700 text-primary">{v.word}</p>
                  <p className="text-xs text-muted-foreground">{v.meaning}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cultural context */}
        <div className="px-5 pb-4">
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
            <p className="text-xs font-600 text-amber-700 mb-1">📚 Contexto cultural</p>
            <p className="text-xs text-amber-800 leading-relaxed">{selectedText.culturalContext}</p>
          </div>
        </div>
      </div>

      {/* Comprehension questions */}
      <div className="flex flex-col gap-4">
        <p className="text-sm font-700 text-foreground">Preguntas de comprensión</p>
        {selectedText.questions.map((q, qIdx) => (
          <div key={`cq-${qIdx}`} className="flex flex-col gap-2">
            <p className="text-sm font-600 text-foreground">{qIdx + 1}. {q.question}</p>
            <div className="grid grid-cols-2 gap-2">
              {q.options.map((opt, optIdx) => {
                let cls = 'border-border bg-card hover:border-primary/50 cursor-pointer';
                if (checked) {
                  if (optIdx === q.correct) cls = 'border-green-500 bg-green-50 cursor-default';
                  else if (answers[qIdx] === optIdx) cls = 'border-red-400 bg-red-50 cursor-default';
                  else cls = 'border-border bg-card opacity-50 cursor-default';
                } else if (answers[qIdx] === optIdx) {
                  cls = 'border-primary bg-primary/10';
                }
                return (
                  <button
                    key={`cq-${qIdx}-opt-${optIdx}`}
                    onClick={() => handleAnswer(qIdx, optIdx)}
                    disabled={checked}
                    className={`p-3 rounded-xl border-2 text-xs font-600 text-left transition-all ${cls}`}
                  >
                    {opt}
                    {checked && optIdx === q.correct && <CheckCircle size={12} className="text-green-500 inline ml-1" />}
                    {checked && answers[qIdx] === optIdx && optIdx !== q.correct && <XCircle size={12} className="text-red-500 inline ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {checked ? (
          <div className={`p-4 rounded-xl border text-center ${score === selectedText.questions.length ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
            <p className="text-lg font-800 text-foreground">{score === selectedText.questions.length ? '🎉 ¡Perfecto!' : `✅ ${score} / ${selectedText.questions.length} correctas`}</p>
            <p className="text-xs text-muted-foreground mt-1">{score === selectedText.questions.length ? '¡Excelente comprensión lectora!' : 'Relee el texto y vuelve a intentarlo'}</p>
          </div>
        ) : (
          <button
            onClick={checkAnswers}
            disabled={!allAnswered}
            className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-700 btn-primary-hover disabled:opacity-50"
          >
            Verificar respuestas
          </button>
        )}
      </div>
    </div>
  );
}

// ─── MAIN GAMES PAGE ─────────────────────────────────────────────────────────
const games = [
  { id: 'image-word', title: 'Asociación de imágenes', description: 'Une imágenes con sus palabras en quechua', icon: ImageIcon, emoji: '🖼️', color: 'bg-amber-50 border-amber-200' },
  { id: 'cozy-room', title: 'Sala Andina', description: 'Explora una sala andina con objetos culturales — toca cada uno para descubrir su nombre en quechua y aimara, y su historia', icon: Home, emoji: '🏔️', color: 'bg-emerald-50 border-emerald-200' },
  { id: 'roleplay', title: 'Role-play con Illari', description: 'Simula conversaciones cotidianas y culturales con Illari', icon: MessageCircle, emoji: '🦙', color: 'bg-primary/5 border-primary/20' },
  { id: 'trivia', title: 'Trivia cronometrada', description: 'Responde preguntas de quechua, aimara y shipibo contra el tiempo', icon: Clock, emoji: '⏱️', color: 'bg-red-50 border-red-200' },
  { id: 'sentences', title: 'Completa y ordena', description: 'Arrastra bloques para formar oraciones en quechua', icon: AlignLeft, emoji: '📝', color: 'bg-sky-50 border-sky-200' },
  { id: 'lectura', title: 'Lectura comprensiva', description: 'Lee textos cortos en quechua, aimara y shipibo con traducciones y preguntas', icon: BookOpen, emoji: '📖', color: 'bg-violet-50 border-violet-200' },
];

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const active = games.find(g => g.id === activeGame);

  return (
    <main className="bg-andean-gradient min-h-screen">
      <Navbar />
      <div className="pt-16">
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 xl:px-16 py-12">
          {/* Header */}
          <div className="mb-10">
            {activeGame && (
              <button
                onClick={() => setActiveGame(null)}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
              >
                <ChevronLeft size={16} />
                Todos los juegos
              </button>
            )}

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Gamepad2 size={14} className="text-primary" />
              <span className="text-sm font-600 text-primary">Juegos interactivos</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-800 text-foreground mb-2">
              {activeGame ? active?.title : 'Aprende jugando'}
            </h1>
            <p className="text-base text-muted-foreground">
              {activeGame ? active?.description : 'Refuerza tu vocabulario en quechua, aimara y shipibo-konibo con actividades interactivas'}
            </p>
          </div>

          {!activeGame ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {games.map(game => {
                const Icon = game.icon;
                return (
                  <button
                    key={game.id}
                    onClick={() => setActiveGame(game.id)}
                    className={`p-6 rounded-2xl border-2 ${game.color} text-left hover:scale-[1.02] hover:shadow-lg transition-all duration-200 shadow-card group`}
                  >
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">{game.emoji}</div>
                    <h3 className="text-lg font-700 text-foreground mb-1">{game.title}</h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{game.description}</p>
                    <div className="flex items-center gap-1.5 text-sm font-600 text-primary group-hover:gap-3 transition-all duration-200">
                      Jugar ahora
                      <ArrowRight size={14} />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="bg-card border border-border rounded-2xl shadow-card p-6 lg:p-8">
                {activeGame === 'image-word' && <ImageWordGame />}
                {activeGame === 'cozy-room' && <SalaAndinaGame />}
                {activeGame === 'roleplay' && <RoleplayChat />}
                {activeGame === 'trivia' && <TriviaQuiz />}
                {activeGame === 'sentences' && <SentenceGame />}
                {activeGame === 'lectura' && <LecturaGame />}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
