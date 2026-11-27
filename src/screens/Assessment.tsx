'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { getAssessmentQuestions } from '@/data/questions';
import Header, { ProgressHeader } from '@/components/Header';
import Tile from '@/components/Tile';
import SpeakerButton from '@/components/SpeakerButton';
import Buddy from '@/components/Buddy';
import Keyboard from '@/components/Keyboard';
import { speak, playNeutralSound } from '@/audio/audio';

export default function Assessment() {
  const {
    child,
    assessmentAnswers,
    currentQuestionIndex,
    placementResult,
    submitAssessmentAnswer,
    completeAssessment,
    muted,
  } = useGameStore();

  const questions = getAssessmentQuestions(child?.grade || '2');
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const isComplete = currentQuestionIndex >= totalQuestions;

  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showingFeedback, setShowingFeedback] = useState(false);

  useEffect(() => {
    // Speak the question
    if (!muted && currentQuestion) {
      speak(currentQuestion.audioPrompt || currentQuestion.prompt);
    }
  }, [currentQuestionIndex, muted, currentQuestion]);

  useEffect(() => {
    // Check if assessment is complete
    if (isComplete && placementResult) {
      setTimeout(() => {
        completeAssessment();
      }, 1000);
    }
  }, [isComplete, placementResult, completeAssessment]);

  const handleOptionSelect = (option: string) => {
    if (showingFeedback) return;
    
    setSelectedOption(option);
    const isCorrect = option === currentQuestion?.correctAnswer;
    
    // Always show neutral feedback for assessment
    setShowingFeedback(true);
    if (!muted) playNeutralSound();
    
    setTimeout(() => {
      submitAssessmentAnswer(option, isCorrect);
      setSelectedOption(null);
      setShowingFeedback(false);
    }, 800);
  };

  const handleSpellSubmit = () => {
    if (showingFeedback || !typedAnswer) return;
    
    const isCorrect = typedAnswer.toLowerCase().trim() === currentQuestion?.correctAnswer.toLowerCase();
    
    setShowingFeedback(true);
    if (!muted) playNeutralSound();
    
    setTimeout(() => {
      submitAssessmentAnswer(typedAnswer, isCorrect);
      setTypedAnswer('');
      setShowingFeedback(false);
    }, 800);
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="font-display text-3xl font-bold text-navy mb-2">All done!</h2>
          <p className="text-gray-600">Let's see your adventure map...</p>
        </motion.div>
      </div>
    );
  }

  const isSpellQuestion = currentQuestion.type === 'spell';

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <ProgressHeader
        currentStep={currentQuestionIndex}
        totalSteps={totalQuestions}
        label="ADVENTURE"
      />
      
      <main className="flex-1 flex flex-col items-center px-4 py-6">
        {/* Question card */}
        <div className="card w-full max-w-md p-6 mb-6">
          <h2 className="font-display text-2xl font-bold text-navy text-center mb-4">
            {currentQuestion.prompt}
          </h2>
          
          {/* Speaker button */}
          <div className="flex justify-center mb-6">
            <SpeakerButton
              text={currentQuestion.audioPrompt || currentQuestion.prompt}
              size="lg"
              variant="filled"
            />
          </div>
          
          {/* Options or Keyboard */}
          {isSpellQuestion ? (
            <div className="space-y-4">
              <input
                type="text"
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value.toLowerCase())}
                className="input-word w-full"
                placeholder=""
                autoFocus
              />
            </div>
          ) : (
            <div className="flex justify-center gap-3 flex-wrap">
              {currentQuestion.options?.map((option) => (
                <Tile
                  key={option}
                  content={option}
                  size="lg"
                  selected={selectedOption === option}
                  onClick={() => handleOptionSelect(option)}
                  disabled={showingFeedback}
                />
              ))}
            </div>
          )}
        </div>
        
        {/* Keyboard for spell questions */}
        {isSpellQuestion && (
          <div className="w-full max-w-md">
            <Keyboard
              onKeyPress={(key) => setTypedAnswer(prev => prev + key)}
              onDelete={() => setTypedAnswer(prev => prev.slice(0, -1))}
              onDone={handleSpellSubmit}
              doneEnabled={typedAnswer.length >= 2}
            />
          </div>
        )}
        
        {/* Buddy */}
        {child?.buddyLetter && (
          <motion.div className="mt-auto pt-4">
            <Buddy letter={child.buddyLetter} size="md" />
          </motion.div>
        )}
      </main>
    </div>
  );
}
