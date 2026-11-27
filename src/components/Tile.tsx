'use client';

import { motion } from 'framer-motion';
import { playClickSound } from '@/audio/audio';

interface TileProps {
  content: string;
  color?: 'butter' | 'mint' | 'peach' | 'lavender' | 'sky' | 'rose';
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
  correct?: boolean;
  incorrect?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'px-3 py-2 text-lg min-w-[48px]',
  md: 'px-5 py-3 text-2xl min-w-[64px]',
  lg: 'px-6 py-4 text-3xl min-w-[80px]',
};

const COLOR_CLASSES = {
  butter: 'bg-butter',
  mint: 'bg-mint',
  peach: 'bg-peach',
  lavender: 'bg-lavender',
  sky: 'bg-sky',
  rose: 'bg-rose',
};

export default function Tile({
  content,
  color = 'butter',
  size = 'md',
  selected = false,
  correct = false,
  incorrect = false,
  disabled = false,
  onClick,
  className = '',
}: TileProps) {
  const handleClick = () => {
    if (disabled) return;
    playClickSound();
    onClick?.();
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={disabled}
      className={`
        tile ${SIZE_CLASSES[size]} ${COLOR_CLASSES[color]}
        ${selected ? 'ring-2 ring-purple ring-offset-2' : ''}
        ${correct ? 'ring-2 ring-success ring-offset-2 bg-mint' : ''}
        ${incorrect ? 'ring-2 ring-error ring-offset-2' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      layout
    >
      {content}
    </motion.button>
  );
}

// Draggable tile for Build mode
interface DraggableTileProps extends TileProps {
  onDragEnd?: (position: { x: number; y: number }) => void;
}

export function DraggableTile({
  content,
  color = 'butter',
  size = 'md',
  onDragEnd,
  ...props
}: DraggableTileProps) {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      onDragEnd={(e, info) => {
        onDragEnd?.({ x: info.point.x, y: info.point.y });
      }}
      whileDrag={{ scale: 1.1, zIndex: 100 }}
      className="cursor-grab active:cursor-grabbing"
    >
      <Tile content={content} color={color} size={size} {...props} />
    </motion.div>
  );
}

// Drop zone for Build mode
interface DropZoneProps {
  filled?: boolean;
  content?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function DropZone({ filled = false, content = '', size = 'md' }: DropZoneProps) {
  return (
    <div
      className={`
        ${SIZE_CLASSES[size]}
        rounded-xl border-2 border-dashed border-amber-300
        bg-amber-50/50 flex items-center justify-center
        font-bold text-amber-400
        ${filled ? 'border-solid border-purple bg-lavender/30 text-navy' : ''}
      `}
    >
      {filled ? content : ''}
    </div>
  );
}

// Tile row display
interface TileRowProps {
  graphemes: string[];
  highlightIndex?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function TileRow({ graphemes, highlightIndex = -1, size = 'md' }: TileRowProps) {
  const colors: TileProps['color'][] = ['butter', 'sky', 'peach', 'lavender', 'mint', 'rose'];
  
  return (
    <div className="flex gap-2 justify-center">
      {graphemes.map((g, i) => (
        <Tile
          key={i}
          content={g}
          size={size}
          color={i === highlightIndex ? 'lavender' : colors[i % colors.length]}
        />
      ))}
    </div>
  );
}
