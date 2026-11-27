'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import Header from '@/components/Header';
import Scene from '@/components/Scene';
import Logo from '@/components/Logo';

type FilterType = 'all' | 'mastered' | 'practicing';

export default function Wordbook() {
  const { wordbook, setScreen, startReview } = useGameStore();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredWords = wordbook.filter(word => {
    if (filter === 'all') return true;
    return word.status === filter;
  });

  const masteredCount = wordbook.filter(w => w.status === 'mastered').length;
  const practicingCount = wordbook.filter(w => w.status === 'practicing').length;

  const handlePracticeAgain = () => {
    startReview();
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
        <Logo size={32} wordClassName="font-display font-bold text-xl text-navy" />
        <button
          onClick={() => setScreen('map')}
          className="text-purple font-medium"
        >
          Map
        </button>
      </header>
      
      <main className="flex-1 px-4 py-6">
        {/* Title */}
        <div className="mb-6">
          <span className="text-xs text-gray-500 font-medium tracking-wide">📖 MAGIC WORDBOOK</span>
          <h1 className="font-display text-3xl font-bold text-navy mt-1">
            {wordbook.length} words collected
          </h1>
        </div>
        
        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`badge ${filter === 'all' ? 'badge-purple' : 'bg-gray-100 text-gray-600'}`}
          >
            All {wordbook.length}
          </button>
          <button
            onClick={() => setFilter('mastered')}
            className={`badge ${filter === 'mastered' ? 'badge-green' : 'bg-gray-100 text-gray-600'}`}
          >
            ★ Mastered {masteredCount}
          </button>
          <button
            onClick={() => setFilter('practicing')}
            className={`badge ${filter === 'practicing' ? 'badge-amber' : 'bg-gray-100 text-gray-600'}`}
          >
            🌱 Practicing {practicingCount}
          </button>
        </div>
        
        {/* Word cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredWords.map((word, index) => (
            <motion.div
              key={word.word}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card relative overflow-hidden"
            >
              {/* New badge */}
              {index < 3 && (
                <span className="absolute top-2 left-2 badge badge-green text-xs">NEW</span>
              )}
              
              {/* Scene */}
              <Scene word={word.word} className="h-24 mb-3" />
              
              {/* Word */}
              <h3 className="font-display text-2xl font-bold text-navy">
                <span className="text-purple">
                  {word.word.includes('ai') ? word.word.replace('ai', '') : 
                   word.word.includes('ay') ? word.word.replace('ay', '') : word.word}
                </span>
                {word.word.includes('ai') && <span className="text-sky-500">ai</span>}
                {word.word.includes('ay') && <span className="text-amber-500">ay</span>}
              </h3>
              
              {/* Pattern and status */}
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-500">
                  {word.word.includes('ai') ? 'ai in the middle' : 
                   word.word.includes('ay') ? 'ay at the end' : ''}
                </span>
                <span className={`text-xs font-medium ${
                  word.status === 'mastered' ? 'text-green-600' : 'text-amber-600'
                }`}>
                  🌱 {word.status === 'mastered' ? 'Mastered' : 'Practicing'}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Empty state */}
        {filteredWords.length === 0 && (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">📖</span>
            <p className="text-gray-500">No words yet. Start a lesson to collect words!</p>
          </div>
        )}
        
        {/* Practice button */}
        {practicingCount > 0 && (
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              {practicingCount} word{practicingCount > 1 ? 's' : ''} want more practice.
            </p>
            <motion.button
              onClick={handlePracticeAgain}
              className="btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Practice again
            </motion.button>
          </div>
        )}
      </main>
    </div>
  );
}
