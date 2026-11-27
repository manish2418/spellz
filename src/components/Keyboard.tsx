'use client';

import { motion } from 'framer-motion';
import { Delete } from 'lucide-react';
import { playClickSound } from '@/audio/audio';

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onDone: () => void;
  doneEnabled?: boolean;
}

const ROWS = [
  ['a', 'b', 'c', 'd', 'e', 'f', 'g'],
  ['h', 'i', 'j', 'k', 'l', 'm', 'n'],
  ['o', 'p', 'q', 'r', 's', 't', 'u'],
  ['v', 'w', 'x', 'y', 'z'],
];

export default function Keyboard({ onKeyPress, onDelete, onDone, doneEnabled = false }: KeyboardProps) {
  const handleKeyPress = (key: string) => {
    playClickSound();
    onKeyPress(key);
  };

  const handleDelete = () => {
    playClickSound();
    onDelete();
  };

  return (
    <div className="flex flex-col gap-2 w-full max-w-md mx-auto">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex justify-center gap-1.5">
          {row.map((key) => (
            <motion.button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="keyboard-key"
              whileTap={{ scale: 0.9 }}
            >
              {key}
            </motion.button>
          ))}
          
          {/* Add delete button to last row */}
          {rowIndex === ROWS.length - 1 && (
            <motion.button
              onClick={handleDelete}
              className="keyboard-key w-12"
              whileTap={{ scale: 0.9 }}
            >
              <Delete className="w-5 h-5 mx-auto" />
            </motion.button>
          )}
        </div>
      ))}
      
      {/* Done button */}
      <motion.button
        onClick={onDone}
        disabled={!doneEnabled}
        className={`
          w-full py-3 rounded-full font-bold text-lg mt-2
          ${doneEnabled
            ? 'bg-success text-white'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }
        `}
        whileTap={doneEnabled ? { scale: 0.98 } : {}}
      >
        ✓ Done
      </motion.button>
    </div>
  );
}
