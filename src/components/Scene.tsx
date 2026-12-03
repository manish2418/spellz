'use client';

import { motion } from 'framer-motion';

interface SceneProps {
  word: string;
  showWord?: boolean;
  graphemes?: string[];
  className?: string;
}

// Simple SVG illustrations for words
const ILLUSTRATIONS: Record<string, React.ReactNode> = {
  rain: (
    <svg viewBox="0 0 100 80" className="w-full h-full">
      {/* Cloud */}
      <ellipse cx="40" cy="30" rx="20" ry="15" fill="#E2E8F0" />
      <ellipse cx="55" cy="25" rx="18" ry="13" fill="#E2E8F0" />
      <ellipse cx="65" cy="32" rx="15" ry="12" fill="#E2E8F0" />
      {/* Rain drops */}
      <line x1="35" y1="45" x2="30" y2="60" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <line x1="45" y1="48" x2="40" y2="63" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <line x1="55" y1="45" x2="50" y2="60" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <line x1="65" y1="47" x2="60" y2="62" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  
  tail: (
    <svg viewBox="0 0 100 60" className="w-full h-full">
      {/* Cat body */}
      <ellipse cx="50" cy="40" rx="25" ry="15" fill="#D4A574" />
      {/* Head */}
      <circle cx="30" cy="35" r="12" fill="#D4A574" />
      {/* Ears */}
      <polygon points="22,25 25,15 30,25" fill="#D4A574" />
      <polygon points="35,25 38,15 42,25" fill="#D4A574" />
      {/* Eyes */}
      <circle cx="27" cy="33" r="2" fill="#1F2937" />
      <circle cx="33" cy="33" r="2" fill="#1F2937" />
      {/* Tail */}
      <path d="M 75 40 Q 85 30 80 20" fill="none" stroke="#D4A574" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  
  mail: (
    <svg viewBox="0 0 100 60" className="w-full h-full">
      {/* Envelope */}
      <rect x="20" y="15" width="60" height="40" rx="3" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      {/* Flap */}
      <path d="M 20 15 L 50 35 L 80 15" fill="none" stroke="#D97706" strokeWidth="2" />
      {/* Decorative lines */}
      <line x1="30" y1="45" x2="50" y2="45" stroke="#D97706" strokeWidth="1" opacity="0.5" />
      <line x1="30" y1="50" x2="45" y2="50" stroke="#D97706" strokeWidth="1" opacity="0.5" />
    </svg>
  ),
  
  snail: (
    <svg viewBox="0 0 100 60" className="w-full h-full">
      {/* Shell */}
      <circle cx="55" cy="35" r="18" fill="#FCD34D" stroke="#B45309" strokeWidth="2" />
      <path d="M 55 25 Q 65 35 55 45" fill="none" stroke="#B45309" strokeWidth="1.5" />
      {/* Body */}
      <ellipse cx="35" cy="45" rx="20" ry="8" fill="#86EFAC" />
      {/* Head */}
      <circle cx="20" cy="40" r="6" fill="#86EFAC" />
      {/* Eye stalks */}
      <line x1="18" y1="35" x2="15" y2="28" stroke="#86EFAC" strokeWidth="2" />
      <circle cx="15" cy="27" r="2" fill="#1F2937" />
      <line x1="23" y1="35" x2="26" y2="28" stroke="#86EFAC" strokeWidth="2" />
      <circle cx="26" cy="27" r="2" fill="#1F2937" />
    </svg>
  ),
  
  default: (
    <svg viewBox="0 0 100 60" className="w-full h-full">
      {/* Simple decorative shape */}
      <circle cx="50" cy="30" r="20" fill="#E9D5FF" opacity="0.5" />
      <circle cx="50" cy="30" r="12" fill="#C4B5FD" opacity="0.5" />
    </svg>
  ),
};

function wordHue(word: string): number {
  return [...word].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
}

function GeneratedScene({ word }: { word: string }) {
  const hue = wordHue(word || 'spell');
  const blobs = [0, 1, 2];

  return (
    <svg viewBox="0 0 200 120" className="w-full h-full">
      {blobs.map((blob) => (
        <motion.circle
          key={blob}
          cx={50 + blob * 50}
          cy={58}
          r={18 + blob * 4}
          fill={`hsl(${(hue + blob * 40) % 360} 80% 72%)`}
          initial={{ y: 12, scale: 0.6, opacity: 0 }}
          animate={{ y: [0, -8, 0], scale: 1, opacity: 0.9 }}
          transition={{ delay: blob * 0.08, duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <motion.circle
        cx="100"
        cy="28"
        r="8"
        fill="#FDE68A"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
    </svg>
  );
}

export default function Scene({ word, showWord = false, graphemes = [], className = '' }: SceneProps) {
  const illustration = ILLUSTRATIONS[word.toLowerCase()];

  return (
    <div className={`scene relative ${className}`}>
      <motion.div
        className="absolute top-2 left-4 w-8 h-4 bg-white/60 rounded-full"
        animate={{ x: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-4 right-6 w-2 h-2 bg-amber-300 rounded-full"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      
      <div className="flex items-center justify-center min-h-[150px] p-4">
        <motion.div
          key={word}
          className="w-full max-w-[200px]"
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          {illustration ?? <GeneratedScene word={word} />}
        </motion.div>
      </div>
      
      {/* Word display */}
      {showWord && graphemes.length > 0 && (
        <motion.div
          className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {graphemes.map((g, i) => (
            <span
              key={i}
              className="px-2 py-1 bg-white/80 rounded text-lg font-bold text-navy"
            >
              {g}
            </span>
          ))}
        </motion.div>
      )}
      
      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-mint/50 to-transparent" />
    </div>
  );
}
