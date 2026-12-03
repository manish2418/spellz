'use client';

type SpeakPart = {
  text: string;
  rate?: number;
  pitch?: number;
};

const speakingListeners = new Set<(speaking: boolean) => void>();

export function onSpeakingChange(listener: (speaking: boolean) => void): () => void {
  speakingListeners.add(listener);
  return () => speakingListeners.delete(listener);
}

function setSpeaking(speaking: boolean) {
  speakingListeners.forEach((listener) => listener(speaking));
}

let audioContext: AudioContext | null = null;
let speakToken = 0;
let cachedVoice: SpeechSynthesisVoice | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  if (audioContext.state === 'suspended') {
    void audioContext.resume();
  }
  return audioContext;
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    return Promise.resolve([]);
  }

  const existing = window.speechSynthesis.getVoices();
  if (existing.length > 0) return Promise.resolve(existing);

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.addEventListener('voiceschanged', finish, { once: true });
    window.setTimeout(finish, 600);
  });
}

function voiceScore(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  let score = 0;
  if (lang.startsWith('en')) score += 4;
  if (lang === 'en-us' || lang === 'en-gb') score += 3;
  if (/natural|neural|premium|enhanced|google|samantha/.test(name)) score += 8;
  if (/female|samantha|karen|moira|serena|fiona|victoria|zira|aria|jenny/.test(name)) score += 3;
  if (/espeak|compact|robot|zarvox/.test(name)) score -= 6;
  if (voice.localService) score += 1;
  return score;
}

async function getVoice(): Promise<SpeechSynthesisVoice | null> {
  if (cachedVoice) return cachedVoice;
  const voices = await loadVoices();
  const best = [...voices].sort((a, b) => voiceScore(b) - voiceScore(a))[0];
  cachedVoice = best ?? null;
  return cachedVoice;
}

function speakUtterance(utterance: SpeechSynthesisUtterance): Promise<void> {
  const synth = window.speechSynthesis;
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(timeout);
      window.clearInterval(kick);
      resolve();
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    synth.resume();
    synth.speak(utterance);
    const kick = window.setInterval(() => {
      if (synth.paused) synth.resume();
    }, 250);
    const timeout = window.setTimeout(finish, 9000);
  });
}

export async function speakParts(parts: SpeakPart[]): Promise<void> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  const token = ++speakToken;
  const voice = await getVoice();
  if (token !== speakToken) return;

  const synth = window.speechSynthesis;
  synth.resume();
  synth.cancel();
  await wait(50);
  if (token !== speakToken) return;

  setSpeaking(true);
  try {
    for (const part of parts) {
      if (token !== speakToken || !part.text.trim()) return;
      const utterance = new SpeechSynthesisUtterance(part.text);
      utterance.rate = part.rate ?? 0.86;
      utterance.pitch = part.pitch ?? 1.08;
      utterance.lang = voice?.lang || 'en-US';
      if (voice) utterance.voice = voice;
      await speakUtterance(utterance);
    }
  } finally {
    if (token === speakToken) setSpeaking(false);
  }
}

export function speak(
  text: string,
  options?: { rate?: number; pitch?: number }
): Promise<void> {
  return speakParts([{ text, rate: options?.rate, pitch: options?.pitch }]);
}

export function speakWord(word: string): Promise<void> {
  return speakParts([{ text: word, rate: 0.74, pitch: 1.12 }]);
}

// Say the long A sound, then a real example word. Letter names like "A I" sound wrong.
export function speakPattern(example: string): Promise<void> {
  return speakParts([
    { text: 'ay', rate: 0.62, pitch: 1.2 },
    { text: `like in ${example}`, rate: 0.86, pitch: 1.05 },
  ]);
}

export function playClip(clipId: string, text: string): Promise<void> {
  void clipId;
  return speak(text);
}

export function playSuccessSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, now);
      const start = now + index * 0.08;
      gainNode.gain.setValueAtTime(0.0001, start);
      gainNode.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
      oscillator.start(start);
      oscillator.stop(start + 0.24);
    });
  } catch (error) {
    console.warn('Could not play success sound', error);
  }
}

export function playClickSound(): void {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    gainNode.gain.setValueAtTime(0.16, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.08);
  } catch (error) {
    console.warn('Could not play click sound', error);
  }
}

export function playNeutralSound(): void {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, ctx.currentTime);
    gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.12);
  } catch (error) {
    console.warn('Could not play neutral sound', error);
  }
}
