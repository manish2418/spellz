import { Stage, Unit, LessonStep, LessonItem } from '@/types';

// Long A lesson data (the main playable lesson)
export const LONG_A_WORDS: LessonItem[] = [
  { id: 'rain', word: 'rain', graphemes: ['r', 'ai', 'n'], vowelIndex: 1, sentence: 'Rain falls from the clouds.', image: 'rain' },
  { id: 'play', word: 'play', graphemes: ['p', 'l', 'ay'], vowelIndex: 2, sentence: 'We play a game.', image: 'play' },
  { id: 'train', word: 'train', graphemes: ['t', 'r', 'ai', 'n'], vowelIndex: 2, sentence: 'The train is long.', image: 'train' },
  { id: 'stay', word: 'stay', graphemes: ['s', 't', 'ay'], vowelIndex: 2, sentence: 'Please stay here.', image: 'stay' },
  { id: 'day', word: 'day', graphemes: ['d', 'ay'], vowelIndex: 1, sentence: 'It is a sunny day.', image: 'day' },
  { id: 'mail', word: 'mail', graphemes: ['m', 'ai', 'l'], vowelIndex: 1, sentence: 'I got mail today.', image: 'mail' },
  { id: 'paint', word: 'paint', graphemes: ['p', 'ai', 'n', 't'], vowelIndex: 1, sentence: 'I paint a picture.', image: 'paint' },
  { id: 'tray', word: 'tray', graphemes: ['t', 'r', 'ay'], vowelIndex: 2, sentence: 'Put the cup on the tray.', image: 'tray' },
  { id: 'chain', word: 'chain', graphemes: ['ch', 'ai', 'n'], vowelIndex: 1, sentence: 'The chain is made of metal.', image: 'chain' },
  { id: 'snail', word: 'snail', graphemes: ['s', 'n', 'ai', 'l'], vowelIndex: 2, sentence: 'The snail is slow.', image: 'snail' },
  { id: 'hay', word: 'hay', graphemes: ['h', 'ay'], vowelIndex: 1, sentence: 'The horse eats hay.', image: 'hay' },
  { id: 'gray', word: 'gray', graphemes: ['g', 'r', 'ay'], vowelIndex: 2, sentence: 'The sky is gray.', image: 'gray' },
  { id: 'tail', word: 'tail', graphemes: ['t', 'ai', 'l'], vowelIndex: 1, sentence: 'The cat wags its tail.', image: 'tail' },
  { id: 'eight', word: 'eight', graphemes: ['eigh', 't'], vowelIndex: 0, sentence: 'I am eight years old.', image: 'eight' },
  { id: 'weigh', word: 'weigh', graphemes: ['w', 'eigh'], vowelIndex: 1, sentence: 'Let me weigh this.', image: 'weigh' },
  { id: 'neigh', word: 'neigh', graphemes: ['n', 'eigh'], vowelIndex: 1, sentence: 'Horses neigh loudly.', image: 'neigh' },
];

// SpellzyBee words (review/challenge words)
export const BEE_WORDS: LessonItem[] = [
  { id: 'brain', word: 'brain', graphemes: ['b', 'r', 'ai', 'n'], vowelIndex: 2, sentence: 'Use your brain to think.' },
  { id: 'spray', word: 'spray', graphemes: ['s', 'p', 'r', 'ay'], vowelIndex: 3, sentence: 'Spray water on the plants.' },
  { id: 'clay', word: 'clay', graphemes: ['c', 'l', 'ay'], vowelIndex: 2, sentence: 'Make shapes with clay.' },
  { id: 'wait', word: 'wait', graphemes: ['w', 'ai', 't'], vowelIndex: 1, sentence: 'Please wait for me.' },
  { id: 'sail', word: 'sail', graphemes: ['s', 'ai', 'l'], vowelIndex: 1, sentence: 'The boat has a sail.' },
];

// Long A lesson steps
export const LONG_A_LESSON: LessonStep[] = [
  {
    id: 'meet-ai',
    type: 'meet',
    instruction: 'Meet Long A! These spellings can make the long A sound. Tap each one to listen.',
    audioInstruction: 'Meet Long A! These spellings can make the long A sound. Tap each one to listen.',
    items: [
      { id: 'ai-intro', word: 'ai', graphemes: ['ai'], vowelIndex: 0 },
      { id: 'ay-intro', word: 'ay', graphemes: ['ay'], vowelIndex: 0 },
      { id: 'eigh-intro', word: 'eigh', graphemes: ['eigh'], vowelIndex: 0 },
    ],
  },
  {
    id: 'find-ai',
    type: 'find',
    instruction: 'Tap the letters that say ā',
    audioInstruction: 'Tap the letters that make the long A sound.',
    items: LONG_A_WORDS.slice(0, 4), // rain, play, train, stay
  },
  {
    id: 'build-ai',
    type: 'build',
    instruction: 'Listen, then build it',
    audioInstruction: 'Listen to the word, then build it with the letter tiles.',
    items: LONG_A_WORDS.slice(0, 6), // rain, play, train, stay, day, mail
  },
  {
    id: 'spell-ai',
    type: 'spell',
    instruction: 'Spell what you hear',
    audioInstruction: 'Listen to the word and spell it.',
    items: LONG_A_WORDS.slice(0, 8), // rain, play, train, stay, day, mail, paint, tray
  },
  {
    id: 'challenge-ai' ,
    type: 'challenge',
    instruction: 'Challenge! Spell what you hear',
    audioInstruction: 'Challenge time! Spell the words you hear. No hints this time.',
    items: [
      LONG_A_WORDS[5], // mail
      LONG_A_WORDS[4], // day  
      LONG_A_WORDS[6], // paint
      LONG_A_WORDS[7], // tray
      LONG_A_WORDS[8], // chain
    ],
  },
];

// Spelling Secret lesson (ai vs ay pattern)
export const SPELLING_SECRET_LESSON: LessonStep[] = [
  {
    id: 'secret-notice',
    type: 'find',
    instruction: 'Which sound fits?',
    audioInstruction: 'Look at these words. Which spelling fits?',
    items: [
      { id: 'rain-secret', word: 'rain', graphemes: ['r', 'ai', 'n'], vowelIndex: 1, sentence: 'ai is inside' },
      { id: 'play-secret', word: 'play', graphemes: ['p', 'l', 'ay'], vowelIndex: 2, sentence: 'ay is at the end' },
    ],
  },
  {
    id: 'secret-reveal',
    type: 'meet',
    instruction: 'You discovered a spelling secret!',
    audioInstruction: 'You discovered a spelling secret! ai usually comes in the middle of a word. ay usually comes at the end.',
    items: [],
  },
  {
    id: 'secret-apply',
    type: 'spell',
    instruction: 'Use the secret! Which one fits?',
    audioInstruction: 'Now use what you learned. Which spelling fits?',
    items: [
      { id: 'snail-apply', word: 'snail', graphemes: ['s', 'n', 'ai', 'l'], vowelIndex: 2 },
      { id: 'tray-apply', word: 'tray', graphemes: ['t', 'r', 'ay'], vowelIndex: 2 },
    ],
  },
];

// Full curriculum structure (48 units across 6 stages)
export const CURRICULUM: Stage[] = [
  {
    id: 1,
    name: 'Sound Explorers',
    objective: 'Connect spoken phonemes to letters and spell controlled words.',
    units: [
      {
        id: 'S1-U01',
        stageId: 1,
        unitNumber: 1,
        name: 'Sound Spotters',
        skill: 'phoneme-isolation',
        description: 'Hear and isolate first, medial and final phonemes.',
        steps: [],
      },
      {
        id: 'S1-U02',
        stageId: 1,
        unitNumber: 2,
        name: 'Letter-Sound Links',
        skill: 'letter-sound-correspondence',
        description: 'Map frequent consonants and hear phonemes.',
        steps: [],
      },
      {
        id: 'S1-U03',
        stageId: 1,
        unitNumber: 3,
        name: 'Short Vowel Voices',
        skill: 'short-vowels',
        description: 'Identify and represent short a/e/i/o/u.',
        steps: [],
      },
      // ... more units
    ],
  },
  {
    id: 2,
    name: 'Pattern Pals',
    objective: 'Make common vowel spelling choices using sound and position.',
    units: [
      {
        id: 'S2-U01',
        stageId: 2,
        unitNumber: 1,
        name: 'Vowels That Change',
        skill: 'silent-e',
        description: 'Contrast CVC and vowel-consonant-e pairs.',
        steps: [],
      },
      {
        id: 'S2-U02',
        stageId: 2,
        unitNumber: 2,
        name: 'Open-Syllable Sounds',
        skill: 'open-syllables',
        description: 'Identify long vowels in open syllables.',
        steps: [],
      },
      {
        id: 'S2-U03',
        stageId: 2,
        unitNumber: 3,
        name: 'Meet the Long A Family',
        skill: 'long-a-patterns',
        description: 'Recognize /eɪ/ represented by ai, ay, and eigh.',
        steps: LONG_A_LESSON,
      },
      {
        id: 'S2-U04',
        stageId: 2,
        unitNumber: 4,
        name: 'Long E Partners',
        skill: 'long-e-patterns',
        description: 'Compare ee, ea, and final y.',
        steps: [],
      },
      {
        id: 'S2-U05',
        stageId: 2,
        unitNumber: 5,
        name: 'Long O Pathways',
        skill: 'long-o-patterns',
        description: 'Compare oa, ow, and o_e.',
        steps: [],
      },
      {
        id: 'S2-U06',
        stageId: 2,
        unitNumber: 6,
        name: 'Long I Signals',
        skill: 'long-i-patterns',
        description: 'Compare igh, ie, and i_e.',
        steps: [],
      },
      {
        id: 'S2-U07',
        stageId: 2,
        unitNumber: 7,
        name: 'Two New Vowel Sounds',
        skill: 'diphthongs',
        description: 'Teach au/aw and oi/oy.',
        steps: [],
      },
      {
        id: 'S2-U08',
        stageId: 2,
        unitNumber: 8,
        name: 'Choose the Vowel Team',
        skill: 'vowel-team-choice',
        description: 'Choose among taught long-vowel and diphthong patterns.',
        steps: [],
      },
    ],
  },
  // ... more stages (3-6)
];

// Worlds (child-facing names for stages)
export const WORLDS = [
  { id: 1, name: 'Listening Woods', description: 'Start your adventure here', icon: '🌲', stageId: 1 },
  { id: 2, name: 'Pattern Park', description: 'Discover spelling patterns', icon: '🎢', stageId: 2 },
  { id: 3, name: 'Clue Cove', description: 'Find spelling clues', icon: '🏖️', stageId: 3 },
  { id: 4, name: "Builder's Hill", description: 'Build words', icon: '🏗️', stageId: 4 },
  { id: 5, name: 'Story Village', description: 'Learn word meanings', icon: '📚', stageId: 5 },
  { id: 6, name: 'Star Peak', description: 'Master spelling', icon: '⭐', stageId: 6 },
];

// Get current lesson for a child's position
export function getCurrentLesson(stage: number, unit: number): LessonStep[] {
  if (stage === 2 && unit === 3) {
    return LONG_A_LESSON;
  }
  // Return empty for unimplemented lessons
  return [];
}

// Get world by stage
export function getWorldByStage(stageId: number) {
  return WORLDS.find(w => w.stageId === stageId);
}
