'use client';

import { motion } from 'framer-motion';

interface BuddyProps {
  letter: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
  mood?: 'idle' | 'talk' | 'cheer';
  className?: string;
}

// Buddy colors by letter
const BUDDY_COLORS: Record<string, { bg: string; face: string }> = {
  'l': { bg: '#86EFAC', face: '#166534' }, // Green pickle
  'b': { bg: '#93C5FD', face: '#1E40AF' }, // Blue
  'm': { bg: '#93C5FD', face: '#1E40AF' }, // Blue (twin)
  'd': { bg: '#FCD34D', face: '#92400E' }, // Yellow
  'f': { bg: '#FCA5A5', face: '#991B1B' }, // Red
  'g': { bg: '#C4B5FD', face: '#5B21B6' }, // Purple
  'h': { bg: '#FDBA74', face: '#9A3412' }, // Orange
  'j': { bg: '#6EE7B7', face: '#065F46' }, // Teal
  'k': { bg: '#F9A8D4', face: '#9D174D' }, // Pink
  'n': { bg: '#A5B4FC', face: '#3730A3' }, // Indigo
  'p': { bg: '#FDE047', face: '#854D0E' }, // Lime
  'r': { bg: '#F87171', face: '#7F1D1D' }, // Rose
  's': { bg: '#67E8F9', face: '#155E75' }, // Cyan
  't': { bg: '#D8B4FE', face: '#6B21A8' }, // Violet
};

const SIZE_MAP = {
  sm: { width: 48, height: 64 },
  md: { width: 80, height: 100 },
  lg: { width: 120, height: 150 },
  xl: { width: 160, height: 200 },
};

export default function Buddy({ letter, size = 'md', animate = true, mood = 'idle', className = '' }: BuddyProps) {
  const colors = BUDDY_COLORS[letter.toLowerCase()] || BUDDY_COLORS['l'];
  const dimensions = SIZE_MAP[size];
  const motionTarget = !animate
    ? undefined
    : mood === 'talk'
      ? { scale: [1, 1.07, 0.98, 1], rotate: [0, -3, 3, 0] }
      : mood === 'cheer'
        ? { y: [0, -18, 0], rotate: [0, -8, 8, 0] }
        : { y: [0, -5, 0] };
  
  return (
    <motion.div
      className={`relative ${className}`}
      style={{ width: dimensions.width, height: dimensions.height }}
      animate={motionTarget}
      transition={{ duration: mood === 'idle' ? 2 : 0.45, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Body - Pickle/Capsule shape */}
      <svg
        viewBox="0 0 80 100"
        width={dimensions.width}
        height={dimensions.height}
        className="drop-shadow-lg"
      >
        {/* Body */}
        <ellipse
          cx="40"
          cy="50"
          rx="30"
          ry="40"
          fill={colors.bg}
          stroke="#166534"
          strokeWidth="2"
        />
        
        {/* Highlight */}
        <ellipse
          cx="30"
          cy="35"
          rx="8"
          ry="12"
          fill="white"
          opacity="0.4"
        />
        
        {/* Eyes */}
        <circle cx="30" cy="45" r="6" fill="white" />
        <circle cx="50" cy="45" r="6" fill="white" />
        <circle cx="31" cy="46" r="3" fill={colors.face} />
        <circle cx="51" cy="46" r="3" fill={colors.face} />
        <circle cx="32" cy="45" r="1" fill="white" />
        <circle cx="52" cy="45" r="1" fill="white" />
        
        {/* Cheeks */}
        <circle cx="22" cy="55" r="4" fill="#FDA4AF" opacity="0.6" />
        <circle cx="58" cy="55" r="4" fill="#FDA4AF" opacity="0.6" />
        
        {/* Smile */}
        <path
          d="M 32 58 Q 40 65 48 58"
          fill="none"
          stroke={colors.face}
          strokeWidth="2"
          strokeLinecap="round"
        />
        
        {/* Arms */}
        <ellipse cx="12" cy="55" rx="6" ry="4" fill={colors.bg} stroke="#166534" strokeWidth="1" />
        <ellipse cx="68" cy="55" rx="6" ry="4" fill={colors.bg} stroke="#166534" strokeWidth="1" />
        
        {/* Feet */}
        <ellipse cx="30" cy="92" rx="8" ry="5" fill={colors.bg} stroke="#166534" strokeWidth="1" />
        <ellipse cx="50" cy="92" rx="8" ry="5" fill={colors.bg} stroke="#166534" strokeWidth="1" />
      </svg>
    </motion.div>
  );
}

// Buddy card for selection
interface BuddyCardProps {
  letter: string;
  name: string;
  selected?: boolean;
  onClick?: () => void;
}

export function BuddyCard({ letter, name, selected = false, onClick }: BuddyCardProps) {
  return (
    <motion.button
      onClick={onClick}
      className={`
        relative p-4 rounded-2xl border-2 transition-all
        ${selected 
          ? 'border-purple bg-purple/5 shadow-lg' 
          : 'border-gray-200 bg-white hover:border-purple/50'
        }
      `}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {selected && (
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 badge badge-purple text-xs">
          YOUR LETTER
        </div>
      )}
      <div className="flex flex-col items-center gap-2">
        <Buddy letter={letter} size="lg" />
        <span className="text-3xl font-bold text-navy">{letter}</span>
        <span className="text-sm text-gray-500">{name}</span>
      </div>
    </motion.button>
  );
}
