'use client';

import { motion } from 'framer-motion';
import { X, Volume2, VolumeX, Sparkles, Moon } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import Buddy from './Buddy';
import Logo from './Logo';

interface HeaderProps {
  showClose?: boolean;
  showBuddy?: boolean;
  onClose?: () => void;
}

export default function Header({ showClose = false, showBuddy = true, onClose }: HeaderProps) {
  const { child, calmMode, muted, toggleCalmMode, toggleMuted, setScreen } = useGameStore();
  
  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      setScreen('map');
    }
  };

  return (
    <header className="flex items-center justify-between px-4 py-3 bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
      {/* Left: Close or Logo */}
      <div className="flex items-center gap-3">
        {showClose ? (
          <motion.button
            onClick={handleClose}
            className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-5 h-5 text-navy" />
          </motion.button>
        ) : (
          <Logo size={32} wordClassName="font-display font-bold text-xl text-navy" />
        )}
      </div>
      
      {/* Right: Controls and Buddy */}
      <div className="flex items-center gap-2">
        {/* Buddy mini */}
        {showBuddy && child?.buddyLetter && (
          <div className="w-10 h-10 rounded-full bg-mint flex items-center justify-center overflow-hidden">
            <Buddy letter={child.buddyLetter} size="sm" animate={false} />
          </div>
        )}
        
        {/* Calm mode toggle */}
        <motion.button
          onClick={toggleCalmMode}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            calmMode ? 'bg-purple text-white' : 'bg-white border-2 border-gray-200 text-navy'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={calmMode ? 'Normal mode' : 'Calm mode'}
        >
          {calmMode ? <Moon className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
        </motion.button>
        
        {/* Sound toggle */}
        <motion.button
          onClick={toggleMuted}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
            muted ? 'bg-gray-200 text-gray-500' : 'bg-white border-2 border-gray-200 text-navy'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </motion.button>
      </div>
    </header>
  );
}

// Progress header for lessons
interface ProgressHeaderProps {
  currentStep: number;
  totalSteps: number;
  label?: string;
  onClose?: () => void;
}

export function ProgressHeader({ currentStep, totalSteps, label, onClose }: ProgressHeaderProps) {
  return (
    <div className="flex flex-col gap-2">
      <Header showClose onClose={onClose} />
      
      {/* Progress bar */}
      <div className="px-4 pb-2">
        <div className="flex items-center gap-2">
          {/* Progress dots */}
          <div className="flex gap-1.5 flex-1">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`progress-dot ${
                  i < currentStep
                    ? 'progress-dot-complete'
                    : i === currentStep
                    ? 'progress-dot-active'
                    : 'progress-dot-inactive'
                }`}
              />
            ))}
          </div>
        </div>
        
        {label && (
          <div className="text-center mt-2">
            <span className="badge badge-purple text-xs uppercase tracking-wide">
              {label}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
