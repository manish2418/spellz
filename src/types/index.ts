// Screen types
export type Screen =
  | 'intro'
  | 'name'
  | 'age'
  | 'email'
  | 'welcome'
  | 'warmup'
  | 'assess'
  | 'reveal'
  | 'results'
  | 'map'
  | 'lesson'
  | 'end'
  | 'gate'
  | 'wordbook'
  | 'snapshot'
  | 'report';

// Buddy types
export interface Buddy {
  letter: string;
  name: string;
  personality: string;
}

export const BUDDIES: Buddy[] = [
  { letter: 'l', name: 'Giggly', personality: 'playful' },
  { letter: 'b', name: 'Curious', personality: 'inquisitive' },
  { letter: 'm', name: 'Bouncy', personality: 'energetic' },
];

// Question types for assessment
export type QuestionType = 'sound' | 'letter' | 'find' | 'build' | 'spell';

export interface Question {
  id: string;
  type: QuestionType;
  skillId: string;
  prompt: string;
  audioPrompt?: string;
  options?: string[];
  correctAnswer: string;
  graphemes?: string[];
  image?: string;
}

// Lesson step types
export type StepType = 'meet' | 'find' | 'build' | 'spell' | 'challenge';

export interface LessonStep {
  id: string;
  type: StepType;
  instruction: string;
  audioInstruction?: string;
  items: LessonItem[];
}

export interface LessonItem {
  id: string;
  word: string;
  graphemes: string[];
  vowelIndex: number;
  sentence?: string;
  image?: string;
}

// Answer outcome types
export type AnswerOutcome = 'own' | 'prompt' | 'hint' | 'guided' | 'missed';

export interface Answer {
  questionId: string;
  response: string;
  isCorrect: boolean;
  attempts: number;
  hintsUsed: number;
  outcome: AnswerOutcome;
  responseTime?: number;
}

// Word mastery status
export type WordStatus = 'practicing' | 'mastered';

export interface WordProgress {
  word: string;
  graphemes: string[] | string; // Can be array or JSON string
  status: WordStatus;
  correctCount: number;
  totalAttempts: number;
  lastSeen: string;
  masteredAt?: string;
}

// Skill levels
export type SkillStrength = 'unknown' | 'weak' | 'developing' | 'strong';

export interface SkillProgress {
  skillId: string;
  skillName: string;
  demonstrated: boolean;
  strength: SkillStrength;
}

// Child profile
export interface Child {
  id: string;
  name: string;
  age: number;
  grade: string;
  buddyLetter?: string;
  buddyName?: string;
  currentStage: number;
  currentUnit: number;
  currentStep: number;
  calmMode: boolean;
  muted: boolean;
  assessmentComplete: boolean;
  placementStage?: number;
  placementUnit?: number;
}

// Parent profile
export interface Parent {
  id: string;
  email: string;
  name?: string;
  isPaid: boolean;
  trialEndsAt?: string;
  consentGiven: boolean;
}

// Unit structure
export interface Unit {
  id: string;
  stageId: number;
  unitNumber: number;
  name: string;
  skill: string;
  description: string;
  steps: LessonStep[];
}

// Stage structure
export interface Stage {
  id: number;
  name: string;
  objective: string;
  units: Unit[];
}

// World (child-facing stage name)
export interface World {
  id: number;
  name: string;
  description: string;
  icon: string;
  stageId: number;
}
