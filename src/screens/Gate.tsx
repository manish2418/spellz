'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import Buddy from '@/components/Buddy';
import Logo from '@/components/Logo';

// Simple math problems for grown-up check
const MATH_PROBLEMS = [
  { question: 'What is eight times eight?', answer: '64' },
  { question: 'What is seven times six?', answer: '42' },
  { question: 'What is nine times seven?', answer: '63' },
  { question: 'What is six times eight?', answer: '48' },
];

export default function Gate() {
  const { child, setScreen, isPaid } = useGameStore();
  const [showCheck, setShowCheck] = useState(false);
  const [problem] = useState(() => MATH_PROBLEMS[Math.floor(Math.random() * MATH_PROBLEMS.length)]);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(false);

  const handleImGrownUp = () => {
    setShowCheck(true);
  };

  const handleBackToMap = () => {
    setScreen('map');
  };

  const handleSubmit = () => {
    if (answer === problem.answer) {
      // Correct - go to parent view
      setScreen(isPaid ? 'report' : 'snapshot');
    } else {
      setError(true);
      setAnswer('');
    }
  };

  const handleKeyPress = (key: string) => {
    if (answer.length < 3) {
      setAnswer(prev => prev + key);
      setError(false);
    }
  };

  const handleDelete = () => {
    setAnswer(prev => prev.slice(0, -1));
    setError(false);
  };

  if (showCheck) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3">
          <Logo size={32} wordClassName="font-display font-bold text-xl text-navy" />
          <button
            onClick={() => setShowCheck(false)}
            className="text-purple font-medium"
          >
            Back
          </button>
          <span className="badge badge-amber">FOR GROWN-UPS</span>
        </header>
        
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <span className="text-sm text-gray-500 font-medium mb-2">GROWN-UP CHECK</span>
          
          <h1 className="font-display text-3xl font-bold text-navy text-center mb-2">
            {problem.question}
          </h1>
          
          {error && (
            <p className="text-amber-600 text-sm mb-4">Not quite. Here's a new one.</p>
          )}
          
          {/* Answer display */}
          <div className="flex gap-2 mb-6">
            <div className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center text-3xl font-bold ${
              answer.length >= 1 ? 'border-purple bg-purple/5' : 'border-gray-200'
            }`}>
              {answer[0] || ''}
            </div>
            <div className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center text-3xl font-bold ${
              answer.length >= 2 ? 'border-purple bg-purple/5' : 'border-gray-200'
            }`}>
              {answer[1] || ''}
            </div>
          </div>
          
          {/* Number pad */}
          <div className="grid grid-cols-3 gap-2 max-w-xs">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <motion.button
                key={num}
                onClick={() => handleKeyPress(num.toString())}
                className="keyboard-key w-16 h-16 text-2xl"
                whileTap={{ scale: 0.9 }}
              >
                {num}
              </motion.button>
            ))}
            <motion.button
              onClick={() => handleKeyPress('0')}
              className="keyboard-key w-16 h-16 text-2xl col-start-2"
              whileTap={{ scale: 0.9 }}
            >
              0
            </motion.button>
            <motion.button
              onClick={handleDelete}
              className="keyboard-key w-16 h-16 text-xl"
              whileTap={{ scale: 0.9 }}
            >
              ⌫
            </motion.button>
          </div>
          
          {/* Submit */}
          {answer.length >= 2 && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={handleSubmit}
              className="btn-primary mt-6"
            >
              Check
            </motion.button>
          )}
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-center px-4 py-3">
        <Logo size={32} wordClassName="font-display font-bold text-xl text-navy" />
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Buddy */}
        {child?.buddyLetter && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <Buddy letter={child.buddyLetter} size="xl" />
          </motion.div>
        )}
        
        {/* Message */}
        <h1 className="font-display text-3xl font-bold text-navy text-center mt-6">
          Go get a grown-up!
        </h1>
        <p className="text-gray-600 text-center mt-2">
          I want to show them your adventure.
        </p>
        
        {/* Actions */}
        <div className="mt-8 space-y-3 w-full max-w-sm">
          <motion.button
            onClick={handleImGrownUp}
            className="btn-primary w-full"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            I'm a grown-up
          </motion.button>
          
          <button
            onClick={handleBackToMap}
            className="text-purple font-medium text-center w-full"
          >
            Back to my map
          </button>
        </div>
      </main>
    </div>
  );
}
