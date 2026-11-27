'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import Header from '@/components/Header';
import Buddy from '@/components/Buddy';
import { WORLDS } from '@/data/curriculum';

export default function WorldMap() {
  const { child, setScreen, startLesson, startBee, wordbook } = useGameStore();
  
  const currentWorld = WORLDS.find(w => w.stageId === (child?.currentStage || 2));
  const wordsCount = wordbook.length;
  
  const handleStartLesson = () => {
    startLesson();
  };

  const handleOpenWordbook = () => {
    setScreen('wordbook');
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Header showBuddy />
      
      <main className="flex-1 flex flex-col px-4 py-6">
        {/* Greeting */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-3xl font-bold text-navy">
            Hi, {child?.name}
          </h1>
          
          {/* Wordbook button */}
          <motion.button
            onClick={handleOpenWordbook}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border-2 border-gray-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-lg">📖</span>
            <span className="font-bold text-navy">{wordsCount}</span>
            <span className="text-sm text-gray-500">WORDS</span>
          </motion.button>
        </div>
        
        {/* Current lesson card */}
        <motion.div
          className="card-dashed relative overflow-hidden mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Banner image placeholder */}
          <div className="bg-gradient-to-b from-amber-100 to-amber-200 rounded-xl p-6 mb-4 relative">
            <div className="absolute top-4 right-4 w-8 h-8 bg-amber-400 rounded-full" />
            <div className="absolute bottom-4 left-4 w-12 h-12 bg-rose-300 rounded-full" />
            <div className="h-20" />
          </div>
          
          <div className="text-center">
            <span className="text-sm text-purple font-medium">START HERE</span>
            <h2 className="font-display text-2xl font-bold text-navy mt-1">
              {currentWorld?.name || 'Pattern Park'}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              Lesson 3 of 8 · 6 min
            </p>
            <p className="text-gray-500 text-sm">
              Meet the Long A Family
            </p>
            
            <motion.button
              onClick={handleStartLesson}
              className="btn-primary mt-4 w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start lesson
            </motion.button>
          </div>
          
          {/* Buddy */}
          {child?.buddyLetter && (
            <div className="absolute top-4 right-4">
              <Buddy letter={child.buddyLetter} size="md" />
            </div>
          )}
        </motion.div>
        
        {/* Worlds grid */}
        <div className="mb-6">
          <span className="text-xs text-gray-500 font-medium tracking-wide">YOUR WORLDS</span>
          <div className="grid grid-cols-3 gap-3 mt-3">
            {WORLDS.slice(0, 6).map((world, index) => {
              const isActive = world.stageId === child?.currentStage;
              const isPast = world.stageId < (child?.currentStage || 2);
              
              return (
                <motion.div
                  key={world.id}
                  className={`
                    p-3 rounded-xl text-center border-2 transition-all
                    ${isActive 
                      ? 'border-purple bg-purple/5' 
                      : isPast 
                      ? 'border-gray-200 bg-white' 
                      : 'border-gray-100 bg-gray-50 opacity-60'
                    }
                  `}
                  whileHover={isActive || isPast ? { scale: 1.02 } : {}}
                >
                  <div className="text-2xl mb-1">{world.icon}</div>
                  <div className={`text-xs font-medium ${isActive ? 'text-purple' : 'text-gray-600'}`}>
                    {world.name}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        
        {/* Parent link */}
        <button 
          onClick={() => setScreen('snapshot')}
          className="text-purple text-sm font-medium text-center underline"
        >
          Grown-ups: lesson report
        </button>
      </main>
    </div>
  );
}
