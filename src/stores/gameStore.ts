'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Screen, Child, Parent, Answer, WordProgress, SkillProgress, Buddy, BUDDIES, LessonItem, AnswerOutcome } from '@/types';
import { PRACTICE_QUESTION, getGradeFromAge } from '@/data/questions';
import { LONG_A_LESSON } from '@/data/curriculum';
import { generateLongAPlan, generatePracticeSet, rememberWords } from '@/data/wordBank';
import { runEngine } from '@/engine/engine';
import { diagnose, hintLine, successLine, determineOutcome, countsAsMastery } from '@/engine/hints';

interface GameState {
  // Current screen
  screen: Screen;
  
  // Parent data
  parent: Parent | null;
  
  // Child data
  child: Child | null;
  
  // Setup flow
  setupName: string;
  setupAge: number;
  setupEmail: string;
  
  // Assessment state
  assessmentAnswers: Answer[];
  currentQuestionIndex: number;
  placementResult: {
    stage: number;
    unit: number;
    skills: SkillProgress[];
    score: number;
  } | null;
  
  // Lesson state
  currentLessonStep: number;
  currentItemIndex: number;
  lessonItems: LessonItem[];
  lessonPlan: LessonItem[][];
  recentWords: string[];
  lessonType: 'lesson' | 'bee' | 'review';
  
  // Current item state
  currentAttempts: number;
  currentHintsUsed: number;
  currentResponse: string;
  feedbackMessage: string;
  showFeedback: boolean;
  feedbackType: 'neutral' | 'success' | 'hint';
  
  // Wordbook
  wordbook: WordProgress[];
  
  // Settings
  calmMode: boolean;
  muted: boolean;
  
  // Subscription
  isPaid: boolean;
  
  // Actions
  setScreen: (screen: Screen) => void;
  setSetupName: (name: string) => void;
  setSetupAge: (age: number) => void;
  setSetupEmail: (email: string) => void;
  
  // Child actions
  selectBuddy: (buddy: Buddy) => void;
  createChild: () => void;
  
  // Assessment actions
  submitAssessmentAnswer: (response: string, isCorrect: boolean) => void;
  completeAssessment: () => void;
  
  // Lesson actions
  startLesson: () => void;
  startBee: () => void;
  startReview: () => void;
  ensureLessonPlan: () => void;
  submitLessonAnswer: (response: string) => void;
  nextLessonItem: () => void;
  nextLessonStep: () => void;
  
  // Settings
  toggleCalmMode: () => void;
  toggleMuted: () => void;
  
  // Subscription
  simulateCheckout: () => void;
  
  // Reset
  reset: () => void;
}

function lessonItemsForStep(
  lessonType: 'lesson' | 'bee' | 'review',
  stepIndex: number,
  fallback: LessonItem[],
  plan: LessonItem[][],
): LessonItem[] {
  if (lessonType === 'lesson' && plan[stepIndex]?.length) return plan[stepIndex];
  if (lessonType !== 'lesson') return fallback;
  const items = LONG_A_LESSON[stepIndex]?.items ?? [];
  return items.length > 0 ? items : fallback;
}

const initialState = {
  screen: 'intro' as Screen,
  parent: null,
  child: null,
  setupName: '',
  setupAge: 7,
  setupEmail: '',
  assessmentAnswers: [],
  currentQuestionIndex: 0,
  placementResult: null,
  currentLessonStep: 0,
  currentItemIndex: 0,
  lessonItems: [],
  lessonPlan: [] as LessonItem[][],
  recentWords: [] as string[],
  lessonType: 'lesson' as const,
  currentAttempts: 0,
  currentHintsUsed: 0,
  currentResponse: '',
  feedbackMessage: '',
  showFeedback: false,
  feedbackType: 'neutral' as const,
  wordbook: [],
  calmMode: false,
  muted: false,
  isPaid: false,
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setScreen: (screen) => set({ screen }),
      
      setSetupName: (name) => set({ setupName: name }),
      
      setSetupAge: (age) => set({ setupAge: age }),
      
      setSetupEmail: (email) => set({ setupEmail: email }),
      
      selectBuddy: (buddy) => {
        const { child, setupName, setupAge } = get();
        if (child) {
          set({
            child: {
              ...child,
              buddyLetter: buddy.letter,
              buddyName: buddy.name,
            },
          });
        }
      },
      
      createChild: () => {
        const { setupName, setupAge } = get();
        const grade = getGradeFromAge(setupAge);
        
        const newChild: Child = {
          id: crypto.randomUUID(),
          name: setupName,
          age: setupAge,
          grade,
          currentStage: 2,
          currentUnit: 3,
          currentStep: 1,
          calmMode: false,
          muted: false,
          assessmentComplete: false,
        };
        
        set({ child: newChild });
      },
      
      submitAssessmentAnswer: (response, isCorrect) => {
        const { assessmentAnswers, currentQuestionIndex, child } = get();
        
        const newAnswer: Answer = {
          questionId: `q${currentQuestionIndex + 1}`,
          response,
          isCorrect,
          attempts: 1,
          hintsUsed: 0,
          outcome: 'own',
        };
        
        const newAnswers = [...assessmentAnswers, newAnswer];
        
        // Run engine to check if done
        const grade = child?.grade || '2';
        const result = runEngine(newAnswers, grade);
        
        if (result.done && result.placement) {
          set({
            assessmentAnswers: newAnswers,
            currentQuestionIndex: currentQuestionIndex + 1,
            placementResult: result.placement,
          });
        } else {
          set({
            assessmentAnswers: newAnswers,
            currentQuestionIndex: currentQuestionIndex + 1,
          });
        }
      },
      
      completeAssessment: () => {
        const { placementResult, child } = get();
        
        if (placementResult && child) {
          set({
            child: {
              ...child,
              assessmentComplete: true,
              placementStage: placementResult.stage,
              placementUnit: placementResult.unit,
              currentStage: placementResult.stage,
              currentUnit: placementResult.unit,
            },
            screen: 'reveal',
          });
        }
      },
      
      startLesson: () => {
        const { recentWords } = get();
        const plan = generateLongAPlan(recentWords);
        set({
          screen: 'lesson',
          currentLessonStep: 0,
          currentItemIndex: 0,
          lessonPlan: plan.steps,
          lessonItems: plan.steps[0],
          recentWords: rememberWords(recentWords, plan.used),
          lessonType: 'lesson',
          currentAttempts: 0,
          currentHintsUsed: 0,
          currentResponse: '',
          feedbackMessage: '',
          showFeedback: false,
        });
      },

      ensureLessonPlan: () => {
        const { lessonPlan, recentWords, lessonType, currentLessonStep } = get();
        if (lessonType !== 'lesson') return;
        if (lessonPlan.some((step) => step.length > 0)) return;
        const plan = generateLongAPlan(recentWords);
        set({
          lessonPlan: plan.steps,
          lessonItems: plan.steps[currentLessonStep] ?? plan.steps[0],
          recentWords: rememberWords(recentWords, plan.used),
        });
      },
      
      startBee: () => {
        const { recentWords } = get();
        const items = generatePracticeSet(5, recentWords);
        set({
          screen: 'lesson',
          currentLessonStep: 4,
          currentItemIndex: 0,
          lessonPlan: [],
          lessonItems: items,
          recentWords: rememberWords(recentWords, items.map((item) => item.word)),
          lessonType: 'bee',
          currentAttempts: 0,
          currentHintsUsed: 0,
          currentResponse: '',
          feedbackMessage: '',
          showFeedback: false,
        });
      },
      
      startReview: () => {
        const { wordbook } = get();
        const practicingWords = wordbook.filter(w => w.status === 'practicing');
        
        // Convert to LessonItems
        const items: LessonItem[] = practicingWords.slice(0, 5).map(w => ({
          id: w.word,
          word: w.word,
          graphemes: Array.isArray(w.graphemes) ? w.graphemes : JSON.parse(w.graphemes as string) as string[],
          vowelIndex: 1, // Default
        }));
        
        set({
          screen: 'lesson',
          currentLessonStep: 3, // Spell step
          currentItemIndex: 0,
          lessonItems: items.length > 0 ? items : generatePracticeSet(5, get().recentWords),
          lessonType: 'review',
          currentAttempts: 0,
          currentHintsUsed: 0,
          currentResponse: '',
          feedbackMessage: '',
          showFeedback: false,
        });
      },
      
      submitLessonAnswer: (response) => {
        const { 
          currentLessonStep, 
          currentItemIndex, 
          lessonItems,
          currentAttempts,
          currentHintsUsed,
          lessonType,
          wordbook,
        } = get();
        
        const currentItem = lessonItems[currentItemIndex];
        if (!currentItem) return;

        const stepType = LONG_A_LESSON[currentLessonStep]?.type;
        const expected =
          stepType === 'find'
            ? currentItem.graphemes[currentItem.vowelIndex] ?? ''
            : currentItem.word;
        const isCorrect = response.toLowerCase().trim() === expected.toLowerCase();
        const newAttempts = currentAttempts + 1;
        const isChallenge = currentLessonStep === 4 || lessonType === 'bee';
        
        if (isCorrect) {
          // Determine outcome
          const outcome = determineOutcome(newAttempts, currentHintsUsed, isChallenge);
          const message = successLine(currentItem, outcome);
          
          // Update wordbook
          const existingWord = wordbook.find(w => w.word === currentItem.word);
          const isMastered = countsAsMastery(outcome);
          
          let newWordbook = [...wordbook];
          if (existingWord) {
            newWordbook = wordbook.map(w => 
              w.word === currentItem.word
                ? {
                    ...w,
                    status: isMastered ? 'mastered' : w.status,
                    correctCount: w.correctCount + 1,
                    totalAttempts: w.totalAttempts + newAttempts,
                    lastSeen: new Date().toISOString(),
                    masteredAt: isMastered ? new Date().toISOString() : w.masteredAt,
                  }
                : w
            ) as WordProgress[];
          } else {
            newWordbook.push({
              word: currentItem.word,
              graphemes: currentItem.graphemes,
              status: isMastered ? 'mastered' : 'practicing',
              correctCount: 1,
              totalAttempts: newAttempts,
              lastSeen: new Date().toISOString(),
              masteredAt: isMastered ? new Date().toISOString() : undefined,
            });
          }
          
          set({
            showFeedback: true,
            feedbackMessage: message,
            feedbackType: 'success',
            wordbook: newWordbook,
          });
        } else {
          // Wrong answer
          if (isChallenge) {
            // Challenge: neutral feedback, move on
            set({
              showFeedback: true,
              feedbackMessage: 'Answer saved.',
              feedbackType: 'neutral',
            });
          } else {
            // Practice: show hint based on attempts
            const diagnosis = diagnose(currentItem, response);
            const hint = hintLine(currentItem, diagnosis);
            
            set({
              currentAttempts: newAttempts,
              currentHintsUsed: newAttempts >= 2 ? currentHintsUsed + 1 : currentHintsUsed,
              showFeedback: true,
              feedbackMessage: newAttempts === 1 ? 'Not yet. Listen once more.' : hint,
              feedbackType: 'hint',
              currentResponse: '',
            });
          }
        }
      },
      
      nextLessonItem: () => {
        const { currentItemIndex, lessonItems, currentLessonStep, lessonType, lessonPlan } = get();
        
        if (currentItemIndex < lessonItems.length - 1) {
          set({
            currentItemIndex: currentItemIndex + 1,
            currentAttempts: 0,
            currentHintsUsed: 0,
            currentResponse: '',
            showFeedback: false,
            feedbackMessage: '',
          });
        } else if (currentLessonStep < 4) {
          const nextStep = currentLessonStep + 1;
          const nextItems = lessonItemsForStep(lessonType, nextStep, lessonItems, lessonPlan);
          set({
            currentLessonStep: nextStep,
            currentItemIndex: 0,
            lessonItems: nextItems,
            currentAttempts: 0,
            currentHintsUsed: 0,
            currentResponse: '',
            showFeedback: false,
            feedbackMessage: '',
          });
        } else {
          set({ screen: 'end' });
        }
      },
      
      nextLessonStep: () => {
        const { currentLessonStep, lessonType, lessonItems, lessonPlan } = get();
        
        if (currentLessonStep < 4) {
          const nextStep = currentLessonStep + 1;
          set({
            currentLessonStep: nextStep,
            currentItemIndex: 0,
            lessonItems: lessonItemsForStep(lessonType, nextStep, lessonItems, lessonPlan),
            currentAttempts: 0,
            currentHintsUsed: 0,
            currentResponse: '',
            showFeedback: false,
            feedbackMessage: '',
          });
        } else {
          set({ screen: 'end' });
        }
      },
      
      toggleCalmMode: () => {
        const { calmMode, child } = get();
        set({ 
          calmMode: !calmMode,
          child: child ? { ...child, calmMode: !calmMode } : null,
        });
      },
      
      toggleMuted: () => {
        const { muted, child } = get();
        set({ 
          muted: !muted,
          child: child ? { ...child, muted: !muted } : null,
        });
      },
      
      simulateCheckout: () => {
        set({ isPaid: true });
      },
      
      reset: () => set(initialState),
    }),
    {
      name: 'spellzy-game-v1',
      partialize: (state) => ({
        screen: state.screen,
        child: state.child,
        parent: state.parent,
        assessmentAnswers: state.assessmentAnswers,
        placementResult: state.placementResult,
        wordbook: state.wordbook,
        recentWords: state.recentWords,
        lessonPlan: state.lessonPlan,
        lessonItems: state.lessonItems,
        lessonType: state.lessonType,
        currentLessonStep: state.currentLessonStep,
        currentItemIndex: state.currentItemIndex,
        calmMode: state.calmMode,
        muted: state.muted,
        isPaid: state.isPaid,
      }),
    }
  )
);
