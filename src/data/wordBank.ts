import { LessonItem } from '@/types';

export type LongAPattern = 'ai' | 'ay' | 'eigh';

export interface BankWord {
  word: string;
  graphemes: string[];
  vowelIndex: number;
  sentence: string;
  pattern: LongAPattern;
}

// Real long-A words. Each lesson draws a fresh mix from this bank
// so the same four words are not repeated every time.
export const WORD_BANK: BankWord[] = [
  { word: 'rain', graphemes: ['r', 'ai', 'n'], vowelIndex: 1, sentence: 'Rain falls from the clouds.', pattern: 'ai' },
  { word: 'train', graphemes: ['t', 'r', 'ai', 'n'], vowelIndex: 2, sentence: 'The train is long.', pattern: 'ai' },
  { word: 'paint', graphemes: ['p', 'ai', 'n', 't'], vowelIndex: 1, sentence: 'I paint a picture.', pattern: 'ai' },
  { word: 'mail', graphemes: ['m', 'ai', 'l'], vowelIndex: 1, sentence: 'I got mail today.', pattern: 'ai' },
  { word: 'tail', graphemes: ['t', 'ai', 'l'], vowelIndex: 1, sentence: 'The cat wags its tail.', pattern: 'ai' },
  { word: 'chain', graphemes: ['ch', 'ai', 'n'], vowelIndex: 1, sentence: 'The chain is silver.', pattern: 'ai' },
  { word: 'snail', graphemes: ['s', 'n', 'ai', 'l'], vowelIndex: 2, sentence: 'The snail is slow.', pattern: 'ai' },
  { word: 'brain', graphemes: ['b', 'r', 'ai', 'n'], vowelIndex: 2, sentence: 'Use your brain.', pattern: 'ai' },
  { word: 'wait', graphemes: ['w', 'ai', 't'], vowelIndex: 1, sentence: 'Please wait for me.', pattern: 'ai' },
  { word: 'sail', graphemes: ['s', 'ai', 'l'], vowelIndex: 1, sentence: 'The boat has a sail.', pattern: 'ai' },
  { word: 'paid', graphemes: ['p', 'ai', 'd'], vowelIndex: 1, sentence: 'I paid for the book.', pattern: 'ai' },
  { word: 'laid', graphemes: ['l', 'ai', 'd'], vowelIndex: 1, sentence: 'She laid the book down.', pattern: 'ai' },
  { word: 'main', graphemes: ['m', 'ai', 'n'], vowelIndex: 1, sentence: 'This is the main road.', pattern: 'ai' },
  { word: 'grain', graphemes: ['g', 'r', 'ai', 'n'], vowelIndex: 2, sentence: 'The bird eats grain.', pattern: 'ai' },
  { word: 'braid', graphemes: ['b', 'r', 'ai', 'd'], vowelIndex: 2, sentence: 'She wears a braid.', pattern: 'ai' },
  { word: 'trail', graphemes: ['t', 'r', 'ai', 'l'], vowelIndex: 2, sentence: 'We walk on the trail.', pattern: 'ai' },
  { word: 'stain', graphemes: ['s', 't', 'ai', 'n'], vowelIndex: 2, sentence: 'There is a stain on the shirt.', pattern: 'ai' },
  { word: 'plain', graphemes: ['p', 'l', 'ai', 'n'], vowelIndex: 2, sentence: 'The shirt is plain.', pattern: 'ai' },
  { word: 'claim', graphemes: ['c', 'l', 'ai', 'm'], vowelIndex: 2, sentence: 'I claim this seat.', pattern: 'ai' },
  { word: 'waist', graphemes: ['w', 'ai', 's', 't'], vowelIndex: 1, sentence: 'The belt goes around your waist.', pattern: 'ai' },
  { word: 'aid', graphemes: ['ai', 'd'], vowelIndex: 0, sentence: 'The nurse gives first aid.', pattern: 'ai' },
  { word: 'aim', graphemes: ['ai', 'm'], vowelIndex: 0, sentence: 'Aim the ball at the net.', pattern: 'ai' },
  { word: 'fail', graphemes: ['f', 'ai', 'l'], vowelIndex: 1, sentence: 'Do not fail the test.', pattern: 'ai' },
  { word: 'nail', graphemes: ['n', 'ai', 'l'], vowelIndex: 1, sentence: 'The nail is in the wood.', pattern: 'ai' },
  { word: 'pail', graphemes: ['p', 'ai', 'l'], vowelIndex: 1, sentence: 'Fill the pail with water.', pattern: 'ai' },
  { word: 'rail', graphemes: ['r', 'ai', 'l'], vowelIndex: 1, sentence: 'Hold the rail.', pattern: 'ai' },
  { word: 'bait', graphemes: ['b', 'ai', 't'], vowelIndex: 1, sentence: 'The fish took the bait.', pattern: 'ai' },
  { word: 'jail', graphemes: ['j', 'ai', 'l'], vowelIndex: 1, sentence: 'The key locked the jail.', pattern: 'ai' },
  { word: 'raid', graphemes: ['r', 'ai', 'd'], vowelIndex: 1, sentence: 'Ants raid the picnic.', pattern: 'ai' },
  { word: 'gain', graphemes: ['g', 'ai', 'n'], vowelIndex: 1, sentence: 'We gain a point.', pattern: 'ai' },

  { word: 'play', graphemes: ['p', 'l', 'ay'], vowelIndex: 2, sentence: 'We play a game.', pattern: 'ay' },
  { word: 'stay', graphemes: ['s', 't', 'ay'], vowelIndex: 2, sentence: 'Please stay here.', pattern: 'ay' },
  { word: 'day', graphemes: ['d', 'ay'], vowelIndex: 1, sentence: 'It is a sunny day.', pattern: 'ay' },
  { word: 'tray', graphemes: ['t', 'r', 'ay'], vowelIndex: 2, sentence: 'Put the cup on the tray.', pattern: 'ay' },
  { word: 'hay', graphemes: ['h', 'ay'], vowelIndex: 1, sentence: 'The horse eats hay.', pattern: 'ay' },
  { word: 'gray', graphemes: ['g', 'r', 'ay'], vowelIndex: 2, sentence: 'The sky is gray.', pattern: 'ay' },
  { word: 'spray', graphemes: ['s', 'p', 'r', 'ay'], vowelIndex: 3, sentence: 'Spray water on the plants.', pattern: 'ay' },
  { word: 'clay', graphemes: ['c', 'l', 'ay'], vowelIndex: 2, sentence: 'Make a pot with clay.', pattern: 'ay' },
  { word: 'pay', graphemes: ['p', 'ay'], vowelIndex: 1, sentence: 'I pay for lunch.', pattern: 'ay' },
  { word: 'say', graphemes: ['s', 'ay'], vowelIndex: 1, sentence: 'What did you say?', pattern: 'ay' },
  { word: 'way', graphemes: ['w', 'ay'], vowelIndex: 1, sentence: 'This is the way home.', pattern: 'ay' },
  { word: 'may', graphemes: ['m', 'ay'], vowelIndex: 1, sentence: 'You may sit down.', pattern: 'ay' },
  { word: 'bay', graphemes: ['b', 'ay'], vowelIndex: 1, sentence: 'The boat is in the bay.', pattern: 'ay' },
  { word: 'lay', graphemes: ['l', 'ay'], vowelIndex: 1, sentence: 'Lay the mat on the floor.', pattern: 'ay' },
  { word: 'ray', graphemes: ['r', 'ay'], vowelIndex: 1, sentence: 'A ray of sun came in.', pattern: 'ay' },
  { word: 'pray', graphemes: ['p', 'r', 'ay'], vowelIndex: 2, sentence: 'We pray before dinner.', pattern: 'ay' },
  { word: 'sway', graphemes: ['s', 'w', 'ay'], vowelIndex: 2, sentence: 'The trees sway in the wind.', pattern: 'ay' },
  { word: 'stray', graphemes: ['s', 't', 'r', 'ay'], vowelIndex: 3, sentence: 'The stray cat is hungry.', pattern: 'ay' },
  { word: 'jay', graphemes: ['j', 'ay'], vowelIndex: 1, sentence: 'A blue jay sits in the tree.', pattern: 'ay' },
  { word: 'away', graphemes: ['a', 'w', 'ay'], vowelIndex: 2, sentence: 'The balloon floated away.', pattern: 'ay' },

  { word: 'eight', graphemes: ['eigh', 't'], vowelIndex: 0, sentence: 'I am eight years old.', pattern: 'eigh' },
  { word: 'weigh', graphemes: ['w', 'eigh'], vowelIndex: 1, sentence: 'Let me weigh the apple.', pattern: 'eigh' },
  { word: 'neigh', graphemes: ['n', 'eigh'], vowelIndex: 1, sentence: 'Horses neigh loudly.', pattern: 'eigh' },
  { word: 'sleigh', graphemes: ['s', 'l', 'eigh'], vowelIndex: 2, sentence: 'The sleigh slides on snow.', pattern: 'eigh' },
  { word: 'freight', graphemes: ['f', 'r', 'eigh', 't'], vowelIndex: 2, sentence: 'The freight train is heavy.', pattern: 'eigh' },
  { word: 'weight', graphemes: ['w', 'eigh', 't'], vowelIndex: 1, sentence: 'Lift a light weight.', pattern: 'eigh' },
];

for (const entry of WORD_BANK) {
  if (entry.graphemes.join('') !== entry.word) {
    throw new Error(`Graphemes for ${entry.word} do not rebuild the word`);
  }
  if (entry.graphemes[entry.vowelIndex] !== entry.pattern) {
    throw new Error(`Pattern for ${entry.word} does not match its vowel`);
  }
}

const MEET_ITEMS: LessonItem[] = [
  { id: 'ai-intro', word: 'ai', graphemes: ['ai'], vowelIndex: 0 },
  { id: 'ay-intro', word: 'ay', graphemes: ['ay'], vowelIndex: 0 },
  { id: 'eigh-intro', word: 'eigh', graphemes: ['eigh'], vowelIndex: 0 },
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function toItem(entry: BankWord): LessonItem {
  return {
    id: `${entry.word}-${Math.random().toString(36).slice(2, 7)}`,
    word: entry.word,
    graphemes: entry.graphemes,
    vowelIndex: entry.vowelIndex,
    sentence: entry.sentence,
    image: entry.word,
  };
}

function draw(
  pattern: LongAPattern,
  count: number,
  used: Set<string>,
  avoid: Set<string>,
): BankWord[] {
  const unused = WORD_BANK.filter((entry) => entry.pattern === pattern && !used.has(entry.word));
  const fresh = unused.filter((entry) => !avoid.has(entry.word));
  const pool = fresh.length >= count ? fresh : unused.length >= count ? unused : WORD_BANK.filter((entry) => entry.pattern === pattern);
  const picked = shuffle(pool).slice(0, count);
  picked.forEach((entry) => used.add(entry.word));
  return picked;
}

function pickMix(
  counts: Record<LongAPattern, number>,
  used: Set<string>,
  avoid: Set<string>,
): LessonItem[] {
  const batch: BankWord[] = [];
  (Object.keys(counts) as LongAPattern[]).forEach((pattern) => {
    batch.push(...draw(pattern, counts[pattern], used, avoid));
  });
  return shuffle(batch).map(toItem);
}

export function exampleForPattern(pattern: string, avoid?: string): string {
  const matches = WORD_BANK.filter((entry) => entry.pattern === pattern && entry.word !== avoid);
  const pool = matches.length > 0 ? matches : WORD_BANK.filter((entry) => entry.pattern === pattern);
  return pool[Math.floor(Math.random() * pool.length)]?.word ?? 'play';
}

export interface GeneratedLesson {
  steps: LessonItem[][];
  used: string[];
}

// A new lesson uses different words in Find, Build, Spell, and Challenge.
export function generateLongAPlan(avoidList: string[] = []): GeneratedLesson {
  const avoid = new Set(avoidList.slice(0, 24));
  const used = new Set<string>();

  const steps = [
    MEET_ITEMS,
    pickMix({ ai: 2, ay: 1, eigh: 1 }, used, avoid),
    pickMix({ ai: 2, ay: 2, eigh: 0 }, used, avoid),
    pickMix({ ai: 1, ay: 2, eigh: 1 }, used, avoid),
    pickMix({ ai: 2, ay: 1, eigh: 1 }, used, avoid),
  ];

  return { steps, used: [...used] };
}

export function generatePracticeSet(count: number, avoidList: string[] = []): LessonItem[] {
  const { steps } = generateLongAPlan(avoidList);
  return shuffle(steps.slice(1).flat()).slice(0, count);
}

export function rememberWords(previous: string[], used: string[]): string[] {
  return [...used, ...previous.filter((word) => !used.includes(word))].slice(0, 24);
}
