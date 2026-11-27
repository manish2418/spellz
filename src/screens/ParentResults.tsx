'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { summarizeSkills } from '@/engine/engine';
import { WORLDS } from '@/data/curriculum';
import Logo from '@/components/Logo';

export default function ParentResults() {
  const { child, placementResult, setScreen, simulateCheckout, isPaid } = useGameStore();
  
  const currentWorld = WORLDS.find(w => w.stageId === (placementResult?.stage || 2));
  const skillSummary = placementResult ? summarizeSkills(placementResult.skills) : null;

  const handleStartAdventure = () => {
    if (!isPaid) {
      simulateCheckout(); // For prototype
    }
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
        {/* Placement badge */}
        <div className="text-center mb-6">
          <span className="text-sm text-amber-600 font-medium">
            PLACEMENT • AGE {child?.age}-{(child?.age || 7) + 1}
          </span>
        </div>
        
        {/* Main heading */}
        <h1 className="font-display text-3xl font-bold text-navy text-center mb-2">
          {child?.name}'s starting point
        </h1>
        <p className="text-gray-600 text-center mb-8">
          We found the sweet spot! Here is {child?.name}'s tailored reading quest through the islands.
        </p>
        
        {/* Map preview */}
        <div className="card mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-success">📍</span>
            <span className="text-sm text-success font-medium">{child?.name} starts here</span>
          </div>
          <div className="bg-gradient-to-b from-amber-50 to-amber-100 rounded-xl p-4 mb-4">
            <div className="text-center">
              <span className="text-4xl mb-2 block">{currentWorld?.icon}</span>
              <h3 className="font-bold text-navy">{currentWorld?.name}</h3>
              <p className="text-sm text-gray-600">{currentWorld?.description}</p>
            </div>
          </div>
        </div>
        
        {/* Score */}
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-4xl font-bold text-purple">
                {placementResult?.score || 75}%
              </div>
              <div className="text-sm text-gray-500">
                {placementResult?.skills.filter(s => s.demonstrated).length || 8} of{' '}
                {placementResult?.skills.length || 9}
              </div>
              <div className="text-xs text-gray-400">Skills demonstrated*</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-navy">World {placementResult?.stage || 2}</div>
              <div className="text-sm text-gray-500">Recommended start</div>
            </div>
          </div>
        </div>
        
        {/* Skills summary */}
        {skillSummary && (
          <>
            {/* Strengths */}
            {skillSummary.strengths.length > 0 && (
              <div className="card mb-4 border-l-4 border-success">
                <h3 className="font-bold text-navy mb-2 flex items-center gap-2">
                  <span className="text-success">✓</span> WHAT {child?.name?.toUpperCase()} KNOWS
                </h3>
                <p className="text-gray-600 text-sm">
                  {skillSummary.strengths.length} skills
                </p>
                <p className="text-sm text-gray-500">
                  {skillSummary.strengths.map(s => s.skillName).join(', ')}
                </p>
              </div>
            )}
            
            {/* To practice */}
            {skillSummary.toPractice.length > 0 && (
              <div className="card mb-4 border-l-4 border-amber-400">
                <h3 className="font-bold text-navy mb-2 flex items-center gap-2">
                  <span className="text-amber-500">◆</span> WHAT TO STRENGTHEN
                </h3>
                <p className="text-gray-600 text-sm">
                  {skillSummary.toPractice.length} priority skill{skillSummary.toPractice.length > 1 ? 's' : ''}
                </p>
                <p className="text-sm text-gray-500">
                  {skillSummary.toPractice.map(s => s.skillName).join(', ')}
                </p>
              </div>
            )}
          </>
        )}
        
        {/* Next milestone */}
        <div className="card mb-8 bg-purple/5 border border-purple/20">
          <h3 className="font-bold text-purple mb-2">◼ NEXT MILESTONE</h3>
          <p className="font-semibold text-navy">Long vowel confidence</p>
          <p className="text-sm text-gray-600">
            Spell new words using learned vowel patterns.
          </p>
          <div className="flex gap-2 mt-2">
            <span className="px-2 py-1 bg-white rounded text-sm">rain</span>
            <span className="px-2 py-1 bg-white rounded text-sm">play</span>
            <span className="px-2 py-1 bg-white rounded text-sm">eight</span>
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center">
          <motion.button
            onClick={handleStartAdventure}
            className="btn-primary text-lg w-full max-w-sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Start {child?.name}'s Personalized Adventure →
          </motion.button>
          <p className="text-sm text-gray-500 mt-3">
            The first lesson is free. No card needed.
          </p>
        </div>
        
        {/* Disclaimer */}
        <p className="text-xs text-gray-400 text-center mt-8">
          *A 12-item screening is not a standardized reading or spelling diagnostic.
        </p>
      </main>
    </div>
  );
}
