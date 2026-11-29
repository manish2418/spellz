'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { LONG_A_LESSON } from '@/data/curriculum';
import { ProgressHeader } from '@/components/Header';
import Tile, { TileRow, DropZone } from '@/components/Tile';
import SpeakerButton from '@/components/SpeakerButton';
import Keyboard from '@/components/Keyboard';
import Scene from '@/components/Scene';
import Buddy from '@/components/Buddy';
import { speak, playSuccessSound, playNeutralSound, speakSound } from '@/audio/audio';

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
    setScreen,
  } = useGameStore();

  const step = LONG_A_LESSON[currentLessonStep] || LONG_A_LESSON[0];
  const currentItem = lessonItems[currentItemIndex] || step.items[0];
  const totalItems = lessonItems.length || step.items.length;

  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedTiles, setSelectedTiles] = useState<string[]>([]);
  const [availableTiles, setAvailableTiles] = useState<string[]>([]);
  const [heardSounds, setHeardSounds] = useState<string[]>([]);

  // Reset state when item changes
  useEffect(() => {
    setTypedAnswer('');
    setSelectedTiles([]);
    if (currentItem?.graphemes) {
      // Shuffle graphemes for Build mode
      const shuffled = [...currentItem.graphemes].sort(() => Math.random() - 0.5);
      // Add some distractors
      const distractors = ['ay', 'ai', 'eigh'].filter(d => !currentItem.graphemes.includes(d));
      setAvailableTiles([...shuffled, distractors[0]].sort(() => Math.random() - 0.5));
    }
  }, [currentItemIndex, currentLessonStep, currentItem]);

  // Speak instruction on step change
  useEffect(() => {
    if (!muted && step?.audioInstruction) {
      speak(step.audioInstruction);
    }
  }, [currentLessonStep, muted, step]);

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

  const handleMeetTap = (sound: string) => {
    setHeardSounds((prev) => (prev.includes(sound) ? prev : [...prev, sound]));
    if (!muted) {
      speakSound(sound);
    }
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
              {['ai', 'ay', 'eigh'].map((sound) => (
                <Tile
                  key={sound}
                  content={sound}
                  size="lg"
                  color="lavender"
                  selected={heardSounds.includes(sound)}
                  onClick={() => handleMeetTap(sound)}
                />
              ))}
            </div>
            <p className="text-gray-600 mt-6">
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
                text={currentItem?.sentence || `Find the long A sound in ${currentItem?.word}`}
                size="md"
                variant="filled"
              />
              <h2 className="font-display text-xl font-bold text-navy">
                Tap the letters that say ā
              </h2>
            </div>
            
            {/* Word display */}
            <div className="flex justify-center gap-2 mb-6">
              {currentItem?.word.split('').map((letter, i) => (
                <span key={i} className="text-4xl font-bold text-navy px-2 py-1 bg-white rounded-lg border-2 border-gray-200">
                  {letter}
                </span>
              ))}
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
                text={`Build the word ${currentItem?.word}`}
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
                <Tile
                  key={`${tile}-${i}`}
                  content={tile}
                  size="lg"
                  color={tile === 'ai' ? 'sky' : tile === 'ay' ? 'butter' : 'peach'}
                  onClick={() => handleTileSelect(tile)}
                  disabled={selectedTiles.includes(tile)}
                />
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
        currentStep={currentItemIndex}
        totalSteps={totalItems}
        label={STEP_LABELS[currentLessonStep] || 'PRACTICE'}
        onClose={handleClose}
      />
      
      <main className="flex-1 flex flex-col items-center px-4 py-6">
        {/* Main content */}
        <div className="flex-1 flex flex-col items-center justify-center w-full">
          {renderStepContent()}
        </div>
        
        {/* Feedback */}
        <AnimatePresence>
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
            <Buddy letter={child.buddyLetter} size="md" />
          </motion.div>
        )}
      </main>
    </div>
  );
}
