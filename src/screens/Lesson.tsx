'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { LONG_A_LESSON } from '@/data/curriculum';
import { exampleForPattern } from '@/data/wordBank';
import { ProgressHeader } from '@/components/Header';
import Tile, { DropZone } from '@/components/Tile';
import SpeakerButton from '@/components/SpeakerButton';
import Keyboard from '@/components/Keyboard';
import Scene from '@/components/Scene';
import Buddy from '@/components/Buddy';
import { onSpeakingChange, playSuccessSound, speakParts, speakPattern } from '@/audio/audio';

const STEP_LABELS = ['MEET', 'FIND IT', 'BUILD IT', 'SPELL IT', 'CHALLENGE'];

export default function Lesson() {
  const {
    child,
    currentLessonStep,
    currentItemIndex,
    lessonItems,
    lessonType,
    currentAttempts,
    showFeedback,
    feedbackMessage,
    feedbackType,
    muted,
    submitLessonAnswer,
    nextLessonItem,
    nextLessonStep,
    ensureLessonPlan,
    setScreen,
  } = useGameStore();

  const step = LONG_A_LESSON[currentLessonStep] || LONG_A_LESSON[0];
  const currentItem = lessonItems[currentItemIndex] || step.items[0];
  const totalItems = lessonItems.length || step.items.length;

  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [availableTiles, setAvailableTiles] = useState<string[]>([]);
  const [heardSounds, setHeardSounds] = useState<string[]>([]);
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [exampleWord, setExampleWord] = useState('');
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    ensureLessonPlan();
  }, [ensureLessonPlan]);

  useEffect(() => onSpeakingChange(setSpeaking), []);

  // Reset state when item changes
  useEffect(() => {
    setTypedAnswer('');
    setSelectedTiles([]);
    if (currentItem?.graphemes && step.type === 'build') {
      const shuffled = [...currentItem.graphemes].sort(() => Math.random() - 0.5);
      const distractors = ['ay', 'ai', 'eigh'].filter((pattern) => !currentItem.graphemes.includes(pattern));
      setAvailableTiles([...shuffled, distractors[0]].sort(() => Math.random() - 0.5));
    }
  }, [currentItemIndex, currentLessonStep, currentItem, step.type]);

  // Speak the step, then the current word. Each new word gets its own voice prompt.
  useEffect(() => {
    if (muted) return;

    const instruction = step.audioInstruction ?? step.instruction;

    if (step.type === 'meet') {
      void speakParts([{ text: instruction, rate: 0.9, pitch: 1.06 }]);
      return;
    }

    const patternOnly = ['ai', 'ay', 'eigh'].includes(currentItem?.word ?? '');
    if (!currentItem?.word || patternOnly) return;

    const parts = currentItemIndex === 0
      ? [
          { text: instruction, rate: 0.92, pitch: 1.04 },
          { text: currentItem.word, rate: 0.74, pitch: 1.12 },
        ]
      : [{ text: currentItem.word, rate: 0.74, pitch: 1.12 }];

    void speakParts(parts);
  }, [currentLessonStep, currentItemIndex, currentItem?.word, muted, step.type, step.audioInstruction, step.instruction]);

  // Auto-advance after correct answer
  useEffect(() => {
    if (showFeedback && feedbackType === 'success') {
      if (!muted) playSuccessSound();
      
      const timer = setTimeout(() => {
        nextLessonItem();
      }, 1500);
      
      return () => clearTimeout(timer);
    }
  }, [showFeedback, feedbackType, muted, nextLessonItem]);

  const handleTileSelect = (tile: string) => {
    if (step.type === 'find') {
      // Find mode: select the vowel pattern
      submitLessonAnswer(tile);
    } else if (step.type === 'build') {
      // Build mode: add tile to selection
      setSelectedTiles([...selectedTiles, tile]);
      setAvailableTiles(availableTiles.filter((t, i) => 
        availableTiles.indexOf(tile) !== i || selectedTiles.includes(tile)
      ));
      
      // Check if complete
      const newSelected = [...selectedTiles, tile];
      if (newSelected.length === currentItem.graphemes.length) {
        const answer = newSelected.join('');
        submitLessonAnswer(answer);
      }
    }
  };

  const handleMeetTap = async (sound: string) => {
    const example = exampleForPattern(sound);
    setHeardSounds((prev) => (prev.includes(sound) ? prev : [...prev, sound]));
    setActiveSound(sound);
    setExampleWord(example);
    if (!muted) {
      await speakPattern(example);
    }
    setActiveSound((current) => (current === sound ? null : current));
  };

  const handleSpellSubmit = () => {
    submitLessonAnswer(typedAnswer);
  };

  const handleClose = () => {
    setScreen('map');
  };

  // Render content based on step type
  const renderStepContent = () => {
    switch (step.type) {
      case 'meet':
        return (
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-navy mb-6">
              {step.instruction}
            </h2>
            <div className="flex justify-center gap-4">
              {['ai', 'ay', 'eigh'].map((sound, index) => (
                <motion.div
                  key={sound}
                  className="relative"
                  initial={{ opacity: 0, y: 16, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 16, delay: index * 0.08 }}
                >
                  {activeSound === sound && (
                    <motion.span
                      className="absolute inset-0 rounded-xl border-4 border-purple"
                      initial={{ scale: 1, opacity: 0.7 }}
                      animate={{ scale: 1.35, opacity: 0 }}
                      transition={{ duration: 0.7, repeat: Infinity }}
                    />
                  )}
                  <Tile
                    content={sound}
                    size="lg"
                    color={sound === 'ai' ? 'sky' : sound === 'ay' ? 'butter' : 'lavender'}
                    selected={heardSounds.includes(sound)}
                    onClick={() => handleMeetTap(sound)}
                  />
                </motion.div>
              ))}
            </div>
            <AnimatePresence mode="wait">
              {exampleWord && (
                <motion.p
                  key={exampleWord}
                  className="mt-6 font-display text-2xl font-bold text-purple"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                >
                  Like in {exampleWord}
                </motion.p>
              )}
            </AnimatePresence>
            <p className="text-gray-600 mt-3">
              {heardSounds.length === 3
                ? 'You heard all three. Tap Next.'
                : 'Tap each one to hear the sound.'}
            </p>
            <motion.button
              onClick={() => nextLessonStep()}
              className="btn-primary mt-8"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Next →
            </motion.button>
          </div>
        );

      case 'find':
        return (
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <SpeakerButton
                word={currentItem?.word}
                text={currentItem?.sentence || currentItem?.word || ''}
                size="md"
                variant="filled"
              />
              <h2 className="font-display text-xl font-bold text-navy">
                Tap the letters that say ā
              </h2>
            </div>
            
            {/* Word display */}
            <div className="flex justify-center gap-2 mb-6">
              {currentItem?.word.split('').map((letter, i) => {
                const vowelStart = currentItem.graphemes.slice(0, currentItem.vowelIndex).join('').length;
                const vowel = currentItem.graphemes[currentItem.vowelIndex] ?? '';
                const isVowel = i >= vowelStart && i < vowelStart + vowel.length;
                return (
                  <motion.span
                    key={`${currentItem.word}-${i}`}
                    className={`text-4xl font-bold px-2 py-1 bg-white rounded-lg border-2 ${
                      isVowel ? 'border-purple text-purple' : 'border-gray-200 text-navy'
                    }`}
                    initial={{ opacity: 0, y: 14, scale: 0.8 }}
                    animate={isVowel ? { opacity: 1, y: [0, -4, 0], scale: 1 } : { opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: i * 0.05, duration: isVowel ? 1.2 : 0.3, repeat: isVowel ? Infinity : 0 }}
                  >
                    {letter}
                  </motion.span>
                );
              })}
            </div>
            
            {/* Pattern options */}
            <div className="flex justify-center gap-3">
              {['ai', 'ay', 'eigh'].map((pattern) => (
                <Tile
                  key={pattern}
                  content={pattern}
                  size="lg"
                  color={pattern === 'ai' ? 'sky' : pattern === 'ay' ? 'butter' : 'lavender'}
                  onClick={() => handleTileSelect(pattern)}
                />
              ))}
            </div>
          </div>
        );

      case 'build':
        return (
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <SpeakerButton
                word={currentItem?.word}
                text={currentItem?.sentence || currentItem?.word || ''}
                size="md"
                variant="filled"
              />
              <h2 className="font-display text-xl font-bold text-navy">
                Listen, then build it
              </h2>
            </div>
            
            {/* Scene with illustration */}
            <Scene word={currentItem?.word || ''} className="mb-4" />
            
            {/* Drop zones */}
            <div className="flex justify-center gap-2 mb-6">
              {currentItem?.graphemes.map((_, i) => (
                <DropZone
                  key={i}
                  filled={i < selectedTiles.length}
                  content={selectedTiles[i]}
                  size="lg"
                />
              ))}
            </div>
            
            {/* Available tiles */}
            <div className="flex justify-center gap-2 flex-wrap">
              {availableTiles.map((tile, i) => (
                <motion.div
                  key={`${currentItem?.word}-${tile}-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Tile
                    content={tile}
                    size="lg"
                    color={tile === 'ai' ? 'sky' : tile === 'ay' ? 'butter' : tile === 'eigh' ? 'lavender' : 'peach'}
                    onClick={() => handleTileSelect(tile)}
                    disabled={selectedTiles.includes(tile)}
                  />
                </motion.div>
              ))}
            </div>
            
            {/* Undo button */}
            {selectedTiles.length > 0 && (
              <button
                onClick={() => {
                  const removed = selectedTiles[selectedTiles.length - 1];
                  setSelectedTiles(selectedTiles.slice(0, -1));
                  setAvailableTiles([...availableTiles, removed]);
                }}
                className="mt-4 text-purple font-medium"
              >
                ↩ Undo
              </button>
            )}
          </div>
        );

      case 'spell':
      case 'challenge':
        return (
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <SpeakerButton
                word={currentItem?.word}
                text={currentItem?.sentence || currentItem?.word || ''}
                size="md"
                variant="filled"
              />
              <h2 className="font-display text-xl font-bold text-navy">
                Spell what you hear
              </h2>
            </div>
            
            {/* Scene */}
            <Scene word={currentItem?.word || ''} className="mb-4" />
            
            {/* Input */}
            <input
              type="text"
              value={typedAnswer}
              onChange={(e) => setTypedAnswer(e.target.value.toLowerCase())}
              className="input-word w-full mb-4"
              placeholder=""
              autoFocus
            />
            
            {/* Keyboard */}
            <Keyboard
              onKeyPress={(key) => setTypedAnswer(prev => prev + key)}
              onDelete={() => setTypedAnswer(prev => prev.slice(0, -1))}
              onDone={handleSpellSubmit}
              doneEnabled={typedAnswer.length >= 2}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-cream flex flex-col">
        <ProgressHeader
        currentStep={step.type === 'meet' ? heardSounds.length : currentItemIndex}
        totalSteps={step.type === 'meet' ? 3 : totalItems}
        label={STEP_LABELS[currentLessonStep] || 'PRACTICE'}
        onClose={handleClose}
      />
      
      <main className="flex-1 flex flex-col items-center px-4 py-6">
        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lessonType}-${currentLessonStep}-${currentItemIndex}`}
              className="w-full flex flex-col items-center"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Feedback */}
        <AnimatePresence>
          {showFeedback && feedbackType === 'success' && (
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
              {Array.from({ length: 10 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full"
                  style={{ background: ['#A78BFA', '#FDE68A', '#86EFAC', '#93C5FD', '#F9A8D4'][i % 5] }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                  animate={{
                    x: Math.cos((i / 10) * Math.PI * 2) * 140,
                    y: Math.sin((i / 10) * Math.PI * 2) * 90,
                    opacity: 0,
                    scale: 1,
                  }}
                  transition={{ duration: 0.7 }}
                />
              ))}
            </div>
          )}
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`fixed bottom-24 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full font-semibold ${
                feedbackType === 'success' ? 'bg-success text-white' :
                feedbackType === 'hint' ? 'bg-amber-100 text-amber-800' :
                'bg-gray-100 text-gray-700'
              }`}
            >
              {feedbackMessage}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Buddy */}
        {child?.buddyLetter && (
          <motion.div
            className="mt-auto pt-4"
            animate={showFeedback && feedbackType === 'success' ? { y: [0, -10, 0] } : {}}
          >
            <Buddy
              letter={child.buddyLetter}
              size="md"
              mood={showFeedback && feedbackType === 'success' ? 'cheer' : speaking ? 'talk' : 'idle'}
            />
          </motion.div>
        )}
      </main>
    </div>
  );
}
