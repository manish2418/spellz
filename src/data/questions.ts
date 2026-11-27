import { Question } from '@/types';

// Skills taxonomy
export const SKILLS = {
  // Dimension A: Sounds
  'A1': { id: 'A1', name: 'First sound', dimension: 'sounds' },
  'A2': { id: 'A2', name: 'Last sound', dimension: 'sounds' },
  'A3': { id: 'A3', name: 'Middle sound', dimension: 'sounds' },
  
  // Dimension B: Letters
  'B1': { id: 'B1', name: 'Consonant sounds', dimension: 'letters' },
  'B2': { id: 'B2', name: 'Short vowels', dimension: 'letters' },
  
  // Dimension C: Vowels
  'C1': { id: 'C1', name: 'Short a/e/i/o/u', dimension: 'vowels' },
  'C2': { id: 'C2', name: 'CVC words', dimension: 'vowels' },
  
  // Dimension D: Patterns
  'D1': { id: 'D1', name: 'Digraphs', dimension: 'patterns' },
  'D2': { id: 'D2', name: 'Blends', dimension: 'patterns' },
  'D3': { id: 'D3', name: 'Silent e', dimension: 'patterns' },
  'D4': { id: 'D4', name: 'Vowel teams', dimension: 'patterns' },
  'D5': { id: 'D5', name: 'R-controlled', dimension: 'patterns' },
  
  // Dimension E: Spelling
  'E1': { id: 'E1', name: 'ai/ay patterns', dimension: 'spelling' },
  'E2': { id: 'E2', name: 'ee/ea patterns', dimension: 'spelling' },
  'E3': { id: 'E3', name: 'oa/ow patterns', dimension: 'spelling' },
};

// Practice question (warmup)
export const PRACTICE_QUESTION: Question = {
  id: 'practice-1',
  type: 'sound',
  skillId: 'A1',
  prompt: 'Tap the letter for this sound.',
  audioPrompt: 'What letter makes this sound? /s/',
  options: ['m', 's', 'b'],
  correctAnswer: 's',
};

// Assessment question bank
export const ASSESSMENT_QUESTIONS: Question[] = [
  // Foundations - Sounds (A)
  {
    id: 'q1',
    type: 'sound',
    skillId: 'A1',
    prompt: 'Which letter makes the first sound?',
    audioPrompt: 'Listen: sun. Which letter makes the first sound?',
    options: ['s', 'm', 't'],
    correctAnswer: 's',
  },
  {
    id: 'q2',
    type: 'sound',
    skillId: 'A2',
    prompt: 'Which letter makes the last sound?',
    audioPrompt: 'Listen: cat. Which letter makes the last sound?',
    options: ['c', 'a', 't'],
    correctAnswer: 't',
  },
  {
    id: 'q3',
    type: 'sound',
    skillId: 'A3',
    prompt: 'Which letter makes the middle sound?',
    audioPrompt: 'Listen: bed. Which letter makes the middle sound?',
    options: ['b', 'e', 'd'],
    correctAnswer: 'e',
  },
  
  // Letters (B)
  {
    id: 'q4',
    type: 'letter',
    skillId: 'B1',
    prompt: 'Which letter says /m/?',
    audioPrompt: 'Which letter says mmm?',
    options: ['n', 'm', 'w'],
    correctAnswer: 'm',
  },
  {
    id: 'q5',
    type: 'letter',
    skillId: 'B2',
    prompt: 'Which vowel do you hear in "cat"?',
    audioPrompt: 'Listen: cat. Which vowel do you hear?',
    options: ['a', 'e', 'i'],
    correctAnswer: 'a',
  },
  
  // CVC Words (C)
  {
    id: 'q6',
    type: 'spell',
    skillId: 'C2',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: map',
    correctAnswer: 'map',
  },
  {
    id: 'q7',
    type: 'spell',
    skillId: 'C2',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: sit',
    correctAnswer: 'sit',
  },
  
  // Digraphs (D1)
  {
    id: 'q8',
    type: 'find',
    skillId: 'D1',
    prompt: 'Find the two letters that make one sound.',
    audioPrompt: 'Listen: ship. Find the two letters that make one sound at the start.',
    options: ['sh', 'ip', 'hi'],
    correctAnswer: 'sh',
  },
  {
    id: 'q9',
    type: 'spell',
    skillId: 'D1',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: chin',
    correctAnswer: 'chin',
  },
  
  // Blends (D2)
  {
    id: 'q10',
    type: 'spell',
    skillId: 'D2',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: stop',
    correctAnswer: 'stop',
  },
  
  // Silent e (D3)
  {
    id: 'q11',
    type: 'find',
    skillId: 'D3',
    prompt: 'Which word has a long vowel?',
    audioPrompt: 'Which word has a long vowel sound?',
    options: ['cap', 'cape', 'cat'],
    correctAnswer: 'cape',
  },
  {
    id: 'q12',
    type: 'spell',
    skillId: 'D3',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: make',
    correctAnswer: 'make',
  },
  
  // Vowel teams (D4)
  {
    id: 'q13',
    type: 'find',
    skillId: 'D4',
    prompt: 'Find the vowel team.',
    audioPrompt: 'Listen: rain. Find the letters that make the long A sound.',
    options: ['r', 'ai', 'n'],
    correctAnswer: 'ai',
  },
  {
    id: 'q14',
    type: 'spell',
    skillId: 'E1',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: play',
    correctAnswer: 'play',
  },
  
  // R-controlled (D5)
  {
    id: 'q15',
    type: 'spell',
    skillId: 'D5',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: car',
    correctAnswer: 'car',
  },
  {
    id: 'q16',
    type: 'spell',
    skillId: 'D5',
    prompt: 'Spell the word.',
    audioPrompt: 'Spell: bird',
    correctAnswer: 'bird',
  },
];

// Get questions for assessment based on grade
export function getAssessmentQuestions(grade: string): Question[] {
  const isYounger = ['K', '1'].includes(grade);
  const limit = isYounger ? 8 : 12;
  
  // Start with foundations, then ladder up
  const orderedQuestions = ASSESSMENT_QUESTIONS.slice(0, limit);
  return orderedQuestions;
}

// Grade mapping from age
export function getGradeFromAge(age: number): string {
  if (age <= 6) return 'K';
  if (age <= 7) return '1';
  if (age <= 8) return '2';
  if (age <= 9) return '3';
  if (age <= 10) return '4';
  return '5+';
}
