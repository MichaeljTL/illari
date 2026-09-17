export type SpeechLanguage = 'quechua' | 'aimara' | 'shipibo';

const LANGUAGE_PREFERENCES: Record<SpeechLanguage, string[]> = {
  quechua: ['qu-PE', 'qu', 'es-PE', 'es'],
  aimara: ['ay-PE', 'ay', 'es-PE', 'es'],
  shipibo: ['es-PE', 'es'],
};

interface SpeakOptions {
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakWord(text: string, language: SpeechLanguage, options: SpeakOptions = {}) {
  if (
    typeof window === 'undefined' ||
    !('speechSynthesis' in window) ||
    !('SpeechSynthesisUtterance' in window)
  ) {
    options.onError?.();
    return false;
  }

  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  const preferences = LANGUAGE_PREFERENCES[language];
  const voices = synth.getVoices();

  const voice = preferences
    .map((preferredLanguage) =>
      voices.find((candidate) => {
        const candidateLanguage = candidate.lang.toLowerCase();
        const preferred = preferredLanguage.toLowerCase();
        return candidateLanguage === preferred || candidateLanguage.startsWith(`${preferred}-`);
      })
    )
    .find(Boolean);

  if (voice) utterance.voice = voice;
  // Most devices do not include native Quechua, Aimara or Shipibo voices yet.
  // Spanish (Peru) keeps playback working instead of failing silently.
  utterance.lang = voice?.lang || 'es-PE';
  utterance.rate = 0.78;
  utterance.pitch = 1;
  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = () => options.onError?.();

  synth.cancel();
  synth.resume();
  synth.speak(utterance);
  return true;
}
