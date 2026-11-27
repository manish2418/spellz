'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { WORLDS } from '@/data/curriculum';
import Logo from '@/components/Logo';

export default function Snapshot() {
  const { child, wordbook, placementResult, simulateCheckout, setScreen } = useGameStore();
  
  const currentWorld = WORLDS.find(w => w.stageId === (child?.currentStage || 2));
  const masteredCount = wordbook.filter(w => w.status === 'mastered').length;
  const practicingCount = wordbook.filter(w => w.status === 'practicing').length;

  const handleSubscribe = () => {
    simulateCheckout();
    setScreen('map');
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <Logo size={32} wordClassName="font-display font-bold text-xl text-navy" />
          <span className="badge badge-amber">FOR GROWN-UPS</span>
        </div>
      </header>
      
      <main className="max-w-2xl mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8">
          <span className="text-sm text-gray-500 font-medium">
            LEO'S SPELLING SNAPSHOT • AGE {child?.age}-{(child?.age || 7) + 1}
          </span>
          <h1 className="font-display text-3xl font-bold text-navy mt-2">
            {child?.name} knows the basics.
            <br />
            <span className="text-purple">Here's what comes next.</span>
          </h1>
          <p className="text-gray-600 mt-2">
            {child?.name} demonstrated several foundational spelling skills.
            Long vowel patterns are the next area to strengthen.
          </p>
        </div>
        
        {/* Score card */}
        <div className="card mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-5xl font-bold text-purple">
                {placementResult?.score || 75}%
              </div>
              <div className="text-sm text-gray-500">
                {placementResult?.skills.filter(s => s.demonstrated).length || 8} of{' '}
                {placementResult?.skills.length || 9} skills demonstrated
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-navy text-lg">World {child?.currentStage || 2}</div>
              <div className="text-sm text-gray-500">Recommended start</div>
            </div>
          </div>
        </div>
        
        {/* Journey visualization */}
        <div className="card mb-6">
          <h3 className="text-sm text-gray-500 font-medium mb-4">{child?.name}'s spelling journey</h3>
          <div className="flex items-center justify-between text-sm">
            <span>Foundations</span>
            <span className="text-purple font-medium">▲ {child?.name} starts here</span>
            <span>World 2</span>
            <span className="text-gray-400">Advanced</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full mt-2 relative">
            <div 
              className="h-full bg-purple rounded-full"
              style={{ width: `${((child?.currentStage || 2) / 6) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Skills breakdown */}
        <div className="grid gap-4 mb-6">
          <div className="card border-l-4 border-success">
            <h3 className="font-bold text-success mb-1">✓ WHAT {child?.name?.toUpperCase()} KNOWS</h3>
            <p className="font-semibold text-navy">8 skills</p>
            <p className="text-sm text-gray-500">
              Foundations demonstrated in the screening.
            </p>
          </div>
          
          <div className="card border-l-4 border-amber-400">
            <h3 className="font-bold text-amber-600 mb-1">◆ WHAT TO STRENGTHEN</h3>
            <p className="font-semibold text-navy">1 priority skill</p>
            <p className="text-sm text-gray-500">
              Focus practice where {child?.name} needs it most.
            </p>
            <span className="inline-block mt-2 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
              Long A
            </span>
          </div>
          
          <div className="card border-l-4 border-purple">
            <h3 className="font-bold text-purple mb-1">◼ NEXT MILESTONE</h3>
            <p className="font-semibold text-navy">Long vowel confidence</p>
            <p className="text-sm text-gray-500">
              Spell new words using learned vowel patterns.
            </p>
            <div className="flex gap-2 mt-2">
              <span className="px-2 py-1 bg-purple/10 rounded text-sm text-purple">rain</span>
              <span className="px-2 py-1 bg-purple/10 rounded text-sm text-purple">play</span>
              <span className="px-2 py-1 bg-purple/10 rounded text-sm text-purple">eight</span>
            </div>
          </div>
        </div>
        
        {/* Progress chart placeholder */}
        <div className="card mb-8">
          <h3 className="font-bold text-navy mb-4">Watch {child?.name}'s spelling grow</h3>
          <div className="h-32 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
            Progress chart (after subscription)
          </div>
        </div>
        
        {/* CTA */}
        <div className="card bg-gradient-to-b from-purple/5 to-purple/10 border-purple/20">
          <div className="text-center">
            <h3 className="font-display text-xl font-bold text-navy mb-2">
              {child?.name}'s Personalized Learning Plan
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Five-minute lessons · Targeted skill review · Spelling growth reports
            </p>
            <div className="text-3xl font-bold text-purple mb-2">
              $9.99 <span className="text-lg font-normal text-gray-500">/ month</span>
            </div>
            <motion.button
              onClick={handleSubscribe}
              className="btn-primary w-full max-w-xs"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Unlock {child?.name}'s Learning Plan →
            </motion.button>
            <p className="text-xs text-gray-500 mt-3">
              Monthly subscription · Review full terms at checkout
            </p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center mt-8 text-xs text-gray-400">
          <p>
            Prototype: A 12-item screening is not a standardized reading or spelling diagnostic.
          </p>
        </div>
      </main>
    </div>
  );
}
