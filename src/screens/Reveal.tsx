'use client';

import { motion } from 'framer-motion';
import { Check, Star, Circle } from 'lucide-react';
import { useGameStore } from '@/stores/gameStore';
import Header from '@/components/Header';
import Buddy from '@/components/Buddy';
import { WORLDS } from '@/data/curriculum';

export default function Reveal() {
  const { child, setScreen, placementResult } = useGameStore();
  
  const currentWorld = WORLDS.find(w => w.stageId === (child?.currentStage || 2));
  
  // Map items for the adventure path
  const mapItems = [
    { id: 1, name: 'Vowel Finder', icon: '📖', status: 'complete' },
    { id: 2, name: 'Word Builder', icon: '🧱', status: 'complete' },
    { id: 3, name: 'Magic E', icon: '✨', status: 'upcoming' },
    { id: 4, name: 'Long A Discovery', icon: '🌧️', status: 'current', badge: 'START HERE' },
    { id: 5, name: 'Vowel Teams', icon: '🤝', status: 'locked' },
  ];

  const handleShowGrownUp = () => {
    setScreen('results');
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <Header showBuddy />
      
      <main className="flex-1 flex flex-col items-center px-4 py-8">
        {/* Badge */}
        <span className="badge badge-amber mb-4">YOUR ADVENTURE</span>
        
        {/* Title */}
        <h1 className="font-display text-3xl font-bold text-navy text-center mb-8">
          {child?.name}'s map
        </h1>
        
        {/* Adventure path */}
        <div className="relative w-full max-w-sm">
          {/* Connecting line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-amber-200 rounded-full" 
               style={{ height: 'calc(100% - 40px)', top: '20px' }} />
          
          {/* Map items */}
          <div className="space-y-6">
            {mapItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                {/* Status icon */}
                <div className={`
                  relative z-10 w-16 h-16 rounded-full flex items-center justify-center
                  ${item.status === 'complete' ? 'bg-mint border-2 border-green-400' :
                    item.status === 'current' ? 'bg-purple border-4 border-purple-300 ring-4 ring-purple/20' :
                    item.status === 'upcoming' ? 'bg-white border-2 border-gray-300' :
                    'bg-gray-100 border-2 border-gray-200'}
                `}>
                  {item.status === 'complete' && (
                    <Check className="w-6 h-6 text-green-600" />
                  )}
                  {item.status === 'current' && (
                    <Star className="w-6 h-6 text-white" />
                  )}
                  {item.status === 'upcoming' && (
                    <span className="text-2xl">{item.icon}</span>
                  )}
                  {item.status === 'locked' && (
                    <span className="text-2xl opacity-40">{item.icon}</span>
                  )}
                </div>
                
                {/* Item details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${
                      item.status === 'locked' ? 'text-gray-400' : 'text-navy'
                    }`}>
                      {item.name}
                    </span>
                    {item.badge && (
                      <span className="badge badge-purple text-xs">{item.badge}</span>
                    )}
                  </div>
                </div>
                
                {/* Buddy appears at current item */}
                {item.status === 'current' && child?.buddyLetter && (
                  <Buddy letter={child.buddyLetter} size="sm" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Call to action */}
        <div className="mt-auto pt-8 text-center">
          <p className="text-lg text-navy mb-4">Your adventure starts here!</p>
          
          <motion.button
            onClick={handleShowGrownUp}
            className="btn-primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Show a grown-up
          </motion.button>
        </div>
      </main>
    </div>
  );
}
