'use client';

import React, { useEffect, useRef, useState } from 'react';
import { withBasePath } from '@/lib/publicPath';

export type IllariState =
  | 'idle' | 'saludando' | 'despidiendose' | 'leyendo' | 'escuchando' | 'pensando' | 'explicando' | 'celebrando';

interface IllariMascotProps {
  state?: IllariState;
  size?: number;
  className?: string;
}

const SPRITE_CONFIG: Record<
  IllariState,
  { src: string; cols: number; rows: number; totalFrames: number; duration: number }
> = {
  idle:         { src: withBasePath('/assets/images/idle-1789612858264.png'),         cols: 3, rows: 2, totalFrames: 6, duration: 2500 },
  saludando:    { src: withBasePath('/assets/images/saludando-1789612936943.png'),    cols: 3, rows: 2, totalFrames: 6, duration: 1200 },
  despidiendose:{ src: withBasePath('/assets/images/despidiendose-1789612858272.png'),cols: 3, rows: 2, totalFrames: 6, duration: 1200 },
  leyendo:      { src: withBasePath('/assets/images/leyendo-1789612858602.png'),      cols: 3, rows: 2, totalFrames: 6, duration: 2000 },
  escuchando:   { src: withBasePath('/assets/images/escuchando-1789612858906.png'),   cols: 3, rows: 2, totalFrames: 6, duration: 1500 },
  pensando:     { src: withBasePath('/assets/images/pensando-1789613581349.png'),     cols: 3, rows: 2, totalFrames: 6, duration: 1500 },
  explicando:   { src: withBasePath('/assets/images/explicando-1789613581343.png'),   cols: 3, rows: 2, totalFrames: 6, duration: 1500 },
  celebrando:   { src: withBasePath('/assets/images/celebrando-1789613580325.png'),   cols: 3, rows: 2, totalFrames: 6, duration: 1200 },
};

let _styleInjected = false;
function injectSpriteStyles() {
  if (_styleInjected || typeof document === 'undefined') return;
  _styleInjected = true;
  const style = document.createElement('style');
  style.textContent = `
    @keyframes illari-walk-x {
      from { background-position-x: 0px; }
      to   { background-position-x: calc(var(--illari-frame-w) * -3); }
    }
    @keyframes illari-walk-y {
      0%,  49.99% { background-position-y: 0px; }
      50%, 100%   { background-position-y: calc(var(--illari-frame-h) * -1); }
    }
    .illari-sprite {
      image-rendering: auto;
      will-change: background-position;
      background-repeat: no-repeat;
    }
    .illari-layer {
      position: absolute;
      inset: 0;
      transition: opacity 0.2s ease-in-out;
    }
  `;
  document.head.appendChild(style);
}

export default function IllariMascot({ state = 'idle', size = 200, className = '' }: IllariMascotProps) {
  const [visibleState, setVisibleState] = useState<IllariState>(state);
  const [nextState, setNextState]       = useState<IllariState | null>(null);
  const [fading, setFading]             = useState(false);
  const prevRef = useRef<IllariState>(state);

  useEffect(() => { injectSpriteStyles(); }, []);

  useEffect(() => {
    if (state === prevRef.current) return;
    prevRef.current = state;

    setNextState(state);
    setFading(false);

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setFading(true));
    });
    const timer = setTimeout(() => {
      setVisibleState(state);
      setNextState(null);
      setFading(false);
    }, 240);

    return () => { cancelAnimationFrame(raf1); clearTimeout(timer); };
  }, [state]);

  const renderLayer = (s: IllariState, opacity: number, zIndex: number) => {
    const cfg = SPRITE_CONFIG[s];
    const fw = size;
    const fh = size;
    const sw = fw * cfg.cols;
    const sh = fh * cfg.rows;
    const dur = cfg.duration / 1000;

    return (
      <div
        key={`${s}-${zIndex}`}
        className="illari-sprite illari-layer"
        style={{
          width: fw,
          height: fh,
          backgroundImage: `url(${cfg.src})`,
          backgroundSize: `${sw}px ${sh}px`,
          backgroundPosition: '0px 0px',
          // CSS custom props for keyframe calc
          ['--illari-frame-w' as string]: `${fw}px`,
          ['--illari-frame-h' as string]: `${fh}px`,
          animation: [
            `illari-walk-x ${dur}s steps(3, end) infinite`,
            cfg.rows > 1 ? `illari-walk-y ${dur}s steps(1, end) infinite` : '',
          ].filter(Boolean).join(', '),
          opacity,
          zIndex,
        }}
        role="img"
        aria-label={`Illari — ${s}`}
      />
    );
  };

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
    >
      {renderLayer(visibleState, 1, 0)}
      {nextState && renderLayer(nextState, fading ? 1 : 0, 1)}
    </div>
  );
}
