'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import Buddy from '@/components/Buddy';
import Logo from '@/components/Logo';

export default function LessonEnd() {
  const { child, wordbook, lessonType, setScreen } = useGameStore();
  
  // Count newly learned words
  const masteredWords = wordbook.filter(w => w.status === 'mastered');
  const practicingWords = wordbook.filter(w => w.status === 'practicing');
  
  const title = lessonType === 'bee' 
    ? 'You finished the Bee!' 
    : 'You did it!';
  
  const subtitle = lessonType === 'bee'
    ? `You unlocked ${masteredWords.length} new words!`
    : `You discovered long A.`;

  const handleOpenWordbook = () => {
    setScreen('wordbook');
  };

  const handleNextLesson = () => {
    setScreen('gate');
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <Logo size={32} wordClassName="font-display font-bold text-xl text-navy" />
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Buddy celebration */}
        {child?.buddyLetter && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <Buddy letter={child.buddyLetter} size="xl" />
          </motion.div>
        )}
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-4xl font-bold text-navy text-center mt-6"
        >
          {title}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 text-center mt-2"
        >
          {subtitle}
        </motion.p>
        
        {/* Words unlocked card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card mt-8 w-full max-w-sm"
        >
          <div className="text-center mb-4">
            <span className="text-2xl">📖</span>
            <h3 className="font-bold text-navy mt-2">
              You unlocked {wordbook.length} new words!
            </h3>
          </div>
          
          {/* Word chips */}
          <div className="flex flex-wrap gap-2 justify-center">
            {wordbook.slice(0, 10).map((word) => (
              <span
                key={word.word}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  word.status === 'mastered'
                    ? 'bg-mint text-green-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {word.word}
                {word.status === 'mastered' && ' ★'}
              </span>
            ))}
          </div>
        </motion.div>
        
        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 w-full max-w-sm space-y-3"
        >
          <motion.button
            onClick={handleOpenWordbook}
            className="btn-primary w-full"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Open my Wordbook
          </motion.button>
          
          <button
            onClick={handleNextLesson}
            className="text-purple font-medium text-center w-full"
          >
            Next lesson
          </button>
        </motion.div>
      </main>
    </div>
  );
}
