'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { BUDDIES } from '@/types';
import { BuddyCard } from '@/components/Buddy';
import Header from '@/components/Header';

export default function ChildWelcome() {
  const { child, selectBuddy, setScreen } = useGameStore();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleBuddySelect = (index: number) => {
    setSelectedIndex(index);
    selectBuddy(BUDDIES[index]);
  };

  const handleContinue = () => {
    if (selectedIndex !== null) {
      setScreen('warmup');
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Header showBuddy={false} />
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="font-display text-4xl font-bold text-navy mb-2">
            Hi, {child?.name || 'Friend'}!
          </h1>
          <p className="text-gray-600 text-lg">Pick your buddy.</p>
        </motion.div>

        <div className="flex gap-4 mb-8 flex-wrap justify-center">
          {BUDDIES.map((buddy, index) => (
            <motion.div
              key={buddy.letter}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <BuddyCard
                letter={buddy.letter}
                name={buddy.name}
                selected={selectedIndex === index}
                onClick={() => handleBuddySelect(index)}
              />
            </motion.div>
          ))}
        </div>

        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <p className="text-xl text-navy font-semibold">
              I'm {BUDDIES[selectedIndex].letter.toUpperCase()}! Let's discover some word magic!
            </p>
          </motion.div>
        )}

        <motion.button
          onClick={handleContinue}
          disabled={selectedIndex === null}
          className={`btn-primary text-xl ${selectedIndex === null ? 'opacity-50' : ''}`}
          whileHover={selectedIndex !== null ? { scale: 1.02 } : {}}
          whileTap={selectedIndex !== null ? { scale: 0.98 } : {}}
        >
          Let's go
        </motion.button>
      </main>
    </div>
  );
}
