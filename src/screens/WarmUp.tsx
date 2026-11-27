'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { PRACTICE_QUESTION } from '@/data/questions';
import Header, { ProgressHeader } from '@/components/Header';
import Tile from '@/components/Tile';
import SpeakerButton from '@/components/SpeakerButton';
import Buddy from '@/components/Buddy';
import { speak, playSuccessSound, playNeutralSound } from '@/audio/audio';

export default function WarmUp() {
  const { child, setScreen, muted } = useGameStore();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    // Speak the instruction on mount
    if (!muted) {
      speak(PRACTICE_QUESTION.audioPrompt || PRACTICE_QUESTION.prompt);
    }
  }, [muted]);

  const handleOptionSelect = (option: string) => {
    if (isCorrect) return; // Already answered correctly
    
    setSelectedOption(option);
    const correct = option === PRACTICE_QUESTION.correctAnswer;
    
    if (correct) {
      setIsCorrect(true);
      setFeedback("That's it! Now let's go on an adventure!");
      if (!muted) playSuccessSound();
      
      // Auto-advance after delay
      setTimeout(() => {
        setScreen('assess');
      }, 2000);
    } else {
      setAttempts(a => a + 1);
      setFeedback('Not yet. Listen once more.');
      if (!muted) {
        playNeutralSound();
        speak(PRACTICE_QUESTION.audioPrompt || PRACTICE_QUESTION.prompt);
      }
      
      // Reset selection after a moment
      setTimeout(() => {
        setSelectedOption(null);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Header showClose showBuddy />
      
      <main className="flex-1 flex flex-col items-center px-4 py-8">
        {/* Badge */}
        <span className="badge badge-purple mb-6">PRACTICE</span>
        
        {/* Practice card */}
        <div className="card-dashed w-full max-w-md p-6 mb-8">
          <h2 className="font-display text-2xl font-bold text-navy text-center mb-6">
            {PRACTICE_QUESTION.prompt}
          </h2>
          
          {/* Speaker button */}
          <div className="flex justify-center mb-6">
            <SpeakerButton
              text={PRACTICE_QUESTION.audioPrompt || PRACTICE_QUESTION.prompt}
              size="lg"
              variant="filled"
            />
          </div>
          
          {/* Options */}
          <div className="flex justify-center gap-4">
            {PRACTICE_QUESTION.options?.map((option) => (
              <Tile
                key={option}
                content={option}
                size="lg"
                selected={selectedOption === option}
                correct={isCorrect === true && selectedOption === option}
                onClick={() => handleOptionSelect(option)}
              />
            ))}
          </div>
        </div>
        
        {/* Feedback */}
        <AnimatePresence>
          {feedback && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`text-xl font-semibold text-center mb-4 ${
                isCorrect ? 'text-success' : 'text-navy'
              }`}
            >
              {feedback}
            </motion.p>
          )}
        </AnimatePresence>
        
        {/* Buddy */}
        {child?.buddyLetter && (
          <motion.div
            animate={isCorrect ? { y: [0, -10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <Buddy letter={child.buddyLetter} size="lg" />
          </motion.div>
        )}
      </main>
    </div>
  );
}
