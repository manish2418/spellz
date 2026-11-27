import { LessonItem, AnswerOutcome } from '@/types';

// Error types
export type ErrorType =
  | 'correct'
  | 'vowel_team_ai_ay_confusion'
  | 'vowel_team_ay_ai_confusion'
  | 'phoneme_omission'
  | 'phoneme_insertion'
  | 'transposition'
  | 'other_spelling_error';

// Diagnosis result
export interface DiagnosisResult {
  errorType: ErrorType;
  wrongSound?: string;
  correctSound?: string;
  position?: 'start' | 'middle' | 'end';
}

// Diagnose the error in an attempt
export function diagnose(word: LessonItem, attempt: string): DiagnosisResult {
  const target = word.word.toLowerCase();
  const response = attempt.toLowerCase().trim();
  
  if (response === target) {
    return { errorType: 'correct' };
  }
  
  // Check for ai/ay confusion
  if (target.includes('ai') && response.includes('ay')) {
    return {
      errorType: 'vowel_team_ay_ai_confusion',
      wrongSound: 'ay',
      correctSound: 'ai',
      position: 'middle',
    };
  }
  
  if (target.includes('ay') && response.includes('ai')) {
    return {
      errorType: 'vowel_team_ai_ay_confusion',
      wrongSound: 'ai',
      correctSound: 'ay',
      position: 'end',
    };
  }
  
  // Check for omission (response shorter)
  if (response.length < target.length - 1) {
    return {
      errorType: 'phoneme_omission',
      position: findMissingPosition(target, response),
    };
  }
  
  // Check for insertion (response longer)
  if (response.length > target.length + 1) {
    return { errorType: 'phoneme_insertion' };
  }
  
  // Check for transposition
  if (isTransposition(target, response)) {
    return { errorType: 'transposition' };
  }
  
  return { errorType: 'other_spelling_error' };
}

// Find where the missing letter is
function findMissingPosition(target: string, response: string): 'start' | 'middle' | 'end' {
  if (!response.startsWith(target[0])) return 'start';
  if (!response.endsWith(target[target.length - 1])) return 'end';
  return 'middle';
}

// Check if error is a transposition
function isTransposition(target: string, response: string): boolean {
  if (target.length !== response.length) return false;
  
  let diffs = 0;
  for (let i = 0; i < target.length; i++) {
    if (target[i] !== response[i]) diffs++;
  }
  
  return diffs === 2;
}

// Generate hint text based on diagnosis
export function hintLine(word: LessonItem, diagnosis: DiagnosisResult): string {
  switch (diagnosis.errorType) {
    case 'correct':
      return "That's it!";
      
    case 'vowel_team_ai_ay_confusion':
      return "Good try! This word uses ay. Listen again.";
      
    case 'vowel_team_ay_ai_confusion':
      return "Good try! This word uses ai. Let's look at the middle.";
      
    case 'phoneme_omission':
      return "Listen for every sound. Try again.";
      
    case 'phoneme_insertion':
      return "Check each sound you hear.";
      
    case 'transposition':
      return "Check the order of the letters.";
      
    default:
      return "Let's listen one more time.";
  }
}

// Generate success message
export function successLine(word: LessonItem, outcome: AnswerOutcome): string {
  const pattern = getVowelPattern(word);
  
  switch (outcome) {
    case 'own':
      return `That's it! ${word.word.toUpperCase()} uses ${pattern.toUpperCase()}.`;
    case 'prompt':
    case 'hint':
      return `You fixed it! ${word.word.toUpperCase()} uses ${pattern.toUpperCase()}.`;
    case 'guided':
      return `You spelled it! ${word.word.toUpperCase()} uses ${pattern.toUpperCase()}.`;
    default:
      return "Great job!";
  }
}

// Get the vowel pattern from a word
function getVowelPattern(word: LessonItem): string {
  const vowelGrapheme = word.graphemes[word.vowelIndex];
  return vowelGrapheme || '';
}

// Determine outcome based on attempts and hints
export function determineOutcome(
  attempts: number,
  hintsUsed: number,
  isChallenge: boolean
): AnswerOutcome {
  if (isChallenge && attempts > 1) {
    return 'missed';
  }
  
  if (attempts === 1) {
    return 'own';
  }
  
  if (attempts === 2) {
    return 'prompt';
  }
  
  if (hintsUsed > 0 && attempts <= 3) {
    return 'hint';
  }
  
  return 'guided';
}

// Check if outcome counts as mastery
export function countsAsMastery(outcome: AnswerOutcome): boolean {
  return outcome === 'own';
}
