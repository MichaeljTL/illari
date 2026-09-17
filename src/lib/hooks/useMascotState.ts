'use client';

import { useState, useCallback } from 'react';
import type { IllariState } from '@/components/IllariMascot';

export type MascotContext =
  | 'home' |'lesson' |'question' |'listening' |'explaining' |'correct' |'incorrect' |'goodbye' |'idle' |'thinking' |'celebrating';

const CONTEXT_TO_STATE: Record<MascotContext, IllariState> = {
  home: 'saludando',
  lesson: 'leyendo',
  question: 'pensando',
  listening: 'escuchando',
  explaining: 'explicando',
  correct: 'celebrando',
  incorrect: 'pensando',
  goodbye: 'despidiendose',
  idle: 'idle',
  thinking: 'pensando',
  celebrating: 'celebrando',
};

export function useMascotState(initialContext: MascotContext = 'idle') {
  const [context, setContext] = useState<MascotContext>(initialContext);
  const [mascotState, setMascotState] = useState<IllariState>(
    CONTEXT_TO_STATE[initialContext]
  );

  const setMascotContext = useCallback((newContext: MascotContext, duration?: number) => {
    setContext(newContext);
    setMascotState(CONTEXT_TO_STATE[newContext]);

    if (duration) {
      setTimeout(() => {
        setContext('idle');
        setMascotState('idle');
      }, duration);
    }
  }, []);

  const celebrate = useCallback((durationMs = 2000) => {
    setMascotContext('celebrating', durationMs);
  }, [setMascotContext]);

  const think = useCallback((durationMs = 1500) => {
    setMascotContext('thinking', durationMs);
  }, [setMascotContext]);

  const explain = useCallback(() => {
    setMascotContext('explaining');
  }, [setMascotContext]);

  const listen = useCallback(() => {
    setMascotContext('listening');
  }, [setMascotContext]);

  const greet = useCallback((durationMs = 2400) => {
    setMascotContext('home', durationMs);
  }, [setMascotContext]);

  return {
    mascotState,
    context,
    setMascotContext,
    celebrate,
    think,
    explain,
    listen,
    greet,
  };
}
