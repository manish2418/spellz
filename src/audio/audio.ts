'use client';

// Audio clip registry (empty for now - fill with recorded audio URLs)
const AUDIO_CLIPS: Record<string, string> = {};

// Web Audio context for sound effects
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

// Play a clip (recorded audio if available, else browser speech)
export async function playClip(
  clipId: string,
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    voice?: string;
  }
): Promise<void> {
  // Check for recorded audio first
  const audioUrl = AUDIO_CLIPS[clipId];
  if (audioUrl) {
    return playRecordedAudio(audioUrl);
  }
  
  // Fall back to browser speech
  return speak(text, options);
}

// Play recorded audio
async function playRecordedAudio(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const audio = new Audio(url);
    audio.onended = () => resolve();
    audio.onerror = () => reject(new Error('Failed to play audio'));
    audio.play();
  });
}

// Browser text-to-speech
export function speak(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    voice?: string;
  }
): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve();
      return;
    }
    
    // Chrome leaves speech paused after cancel, so resume before speaking again.
    window.speechSynthesis.resume();
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate ?? 0.9;
    utterance.pitch = options?.pitch ?? 1.0;
    
    // Try to find a good voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      v => v.lang.startsWith('en') && v.name.includes('Female')
    ) || voices.find(v => v.lang.startsWith('en'));
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();
    
    window.speechSynthesis.speak(utterance);
  });
}

// Speak a phoneme/sound
export function speakSound(sound: string): Promise<void> {
  // Map graphemes to pronunciations
  const pronunciations: Record<string, string> = {
    'ai': 'A I says long A',
    'ay': 'A Y says long A',
    'eigh': 'E I G H says long A',
    'ee': 'long E',
    'ea': 'long E',
    'oa': 'long O',
    'ow': 'long O',
    'igh': 'long I',
  };
  
  const text = pronunciations[sound] || sound;
  return speak(text, { rate: 0.7 });
}

// Sound effects using Web Audio API
export function playSuccessSound(): void {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
    oscillator.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2); // G5
    
    gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
  } catch (e) {
    console.warn('Could not play success sound', e);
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
    
    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.1);
  } catch (e) {
    console.warn('Could not play click sound', e);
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
    
    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    
    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.warn('Could not play neutral sound', e);
  }
}
