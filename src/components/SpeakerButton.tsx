'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { speakParts } from '@/audio/audio';
import { useGameStore } from '@/stores/gameStore';

interface SpeakerButtonProps {
  text: string;
  word?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'filled';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-14 h-14',
};

const ICON_SIZE = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-7 h-7',
};

export default function SpeakerButton({
  text,
  word,
  size = 'md',
  variant = 'default',
  className = '',
}: SpeakerButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const { muted } = useGameStore();

  const handleClick = async () => {
    if (muted || isPlaying) return;
    
    setIsPlaying(true);
    const parts = word && word.toLowerCase() !== text.toLowerCase()
      ? [
          { text: word, rate: 0.74, pitch: 1.12 },
          { text, rate: 0.9, pitch: 1.05 },
        ]
      : [{ text, rate: 0.84, pitch: 1.06 }];
    await speakParts(parts);
    setIsPlaying(false);
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={muted}
      className={`
        relative ${SIZE_MAP[size]} rounded-full flex items-center justify-center
        ${variant === 'filled'
          ? 'bg-purple text-white'
          : 'bg-white border-2 border-purple text-purple'
        }
        ${muted ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple hover:text-white'}
        transition-colors
        ${className}
      `}
      whileHover={!muted ? { scale: 1.05 } : {}}
      whileTap={!muted ? { scale: 0.95 } : {}}
      animate={isPlaying ? { scale: [1, 1.08, 1] } : {}}
      transition={{ duration: 0.45, repeat: isPlaying ? Infinity : 0 }}
    >
      {isPlaying && (
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-purple"
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 1.7, opacity: 0 }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
      <Volume2 className={ICON_SIZE[size]} />
    </motion.button>
  );
}
