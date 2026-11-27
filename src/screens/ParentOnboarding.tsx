'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import Logo from '@/components/Logo';

type Step = 'intro' | 'name' | 'age' | 'email';

export default function ParentOnboarding() {
  const {
    screen,
    setupName,
    setupAge,
    setupEmail,
    setSetupName,
    setSetupAge,
    setSetupEmail,
    createChild,
    setScreen,
  } = useGameStore();

  const [currentStep, setCurrentStep] = useState<Step>(screen as Step);

  const handleNext = () => {
    switch (currentStep) {
      case 'intro':
        setCurrentStep('name');
        setScreen('name');
        break;
      case 'name':
        if (setupName.trim()) {
          setCurrentStep('age');
          setScreen('age');
        }
        break;
      case 'age':
        setCurrentStep('email');
        setScreen('email');
        break;
      case 'email':
        // Create child and move to welcome
        createChild();
        setScreen('welcome');
        break;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'intro':
        return (
          <div className="text-center">
            <div className="text-6xl mb-6">✨</div>
            <h1 className="font-display text-4xl font-bold text-navy mb-4">
              Spelling is hard.
              <br />
              We made it <span className="text-purple">fun.</span>
            </h1>
            <p className="text-gray-600 text-lg mb-8 max-w-md">
              Five-minute adventures that help kids become confident spellers.
            </p>
            <motion.button
              onClick={handleNext}
              className="btn-primary text-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free →
            </motion.button>
            <p className="text-sm text-gray-500 mt-4">No signup needed to try.</p>
          </div>
        );

      case 'name':
        return (
          <div className="w-full max-w-md">
            <h2 className="font-display text-3xl font-bold text-navy text-center mb-2">
              What's your child's name?
            </h2>
            <p className="text-gray-600 text-center mb-6">
              We'll use this to personalize their adventure.
            </p>
            <input
              type="text"
              value={setupName}
              onChange={(e) => setSetupName(e.target.value)}
              placeholder="First name"
              className="w-full px-4 py-4 text-xl rounded-xl border-2 border-gray-200 focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/20 mb-6"
              autoFocus
            />
            <motion.button
              onClick={handleNext}
              disabled={!setupName.trim()}
              className={`btn-primary w-full ${!setupName.trim() ? 'opacity-50' : ''}`}
              whileHover={setupName.trim() ? { scale: 1.02 } : {}}
              whileTap={setupName.trim() ? { scale: 0.98 } : {}}
            >
              Continue
            </motion.button>
          </div>
        );

      case 'age':
        return (
          <div className="w-full max-w-md">
            <h2 className="font-display text-3xl font-bold text-navy text-center mb-2">
              How old is {setupName}?
            </h2>
            <p className="text-gray-600 text-center mb-6">
              We'll adjust the starting point based on their age.
            </p>
            
            {/* Age selector */}
            <div className="flex justify-center gap-2 mb-6 flex-wrap">
              {[5, 6, 7, 8, 9, 10, 11, 12].map((age) => (
                <motion.button
                  key={age}
                  onClick={() => setSetupAge(age)}
                  className={`w-14 h-14 rounded-xl font-bold text-xl transition-all ${
                    setupAge === age
                      ? 'bg-purple text-white'
                      : 'bg-white border-2 border-gray-200 text-navy hover:border-purple'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {age}
                </motion.button>
              ))}
            </div>
            
            <motion.button
              onClick={handleNext}
              className="btn-primary w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Continue
            </motion.button>
          </div>
        );

      case 'email':
        return (
          <div className="w-full max-w-md">
            <h2 className="font-display text-3xl font-bold text-navy text-center mb-2">
              Your email (optional)
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Get {setupName}'s results and track progress.
            </p>
            <input
              type="email"
              value={setupEmail}
              onChange={(e) => setSetupEmail(e.target.value)}
              placeholder="parent@email.com"
              className="w-full px-4 py-4 text-xl rounded-xl border-2 border-gray-200 focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/20 mb-6"
            />
            
            {/* Consent note */}
            <p className="text-xs text-gray-500 text-center mb-6">
              By continuing, you agree to our Terms of Service and Privacy Policy.
              We follow COPPA guidelines to protect children's privacy.
            </p>
            
            <motion.button
              onClick={handleNext}
              className="btn-primary w-full"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start {setupName}'s Adventure
            </motion.button>
            
            <button
              onClick={handleNext}
              className="text-gray-500 text-sm text-center w-full mt-4"
            >
              Skip for now
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-center px-4 py-6">
        <Link href="/" aria-label="Spellzy home">
          <Logo size={44} wordClassName="font-display font-bold text-2xl text-navy" />
        </Link>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full flex flex-col items-center"
        >
          {renderStep()}
        </motion.div>
      </main>
      
      {/* Progress dots */}
      {currentStep !== 'intro' && (
        <div className="flex justify-center gap-2 pb-8">
          {['name', 'age', 'email'].map((step) => (
            <div
              key={step}
              className={`w-2 h-2 rounded-full ${
                step === currentStep ? 'bg-purple' : 
                ['name', 'age', 'email'].indexOf(step) < ['name', 'age', 'email'].indexOf(currentStep)
                  ? 'bg-purple/50'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
