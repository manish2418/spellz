import { Answer, Question, SkillProgress } from '@/types';
import { SKILLS, ASSESSMENT_QUESTIONS, getAssessmentQuestions } from '@/data/questions';

interface PlacementResult {
  stage: number;
  unit: number;
  skills: SkillProgress[];
  score: number;
  totalQuestions: number;
}

interface EngineResult {
  done: boolean;
  nextQuestion?: Question;
  placement?: PlacementResult;
  currentIndex: number;
}

// Run the adaptive placement engine
export function runEngine(
  answers: Answer[],
  grade: string,
  limit?: number
): EngineResult {
  const questions = getAssessmentQuestions(grade);
  const maxQuestions = limit || questions.length;
  
  const currentIndex = answers.length;
  
  // Check if assessment is complete
  if (currentIndex >= maxQuestions) {
    const placement = calculatePlacement(answers, questions);
    return {
      done: true,
      placement,
      currentIndex,
    };
  }
  
  // Get next question (adaptive selection)
  const nextQuestion = selectNextQuestion(answers, questions, currentIndex);
  
  return {
    done: false,
    nextQuestion,
    currentIndex,
  };
}

// Select the next question adaptively
function selectNextQuestion(
  answers: Answer[],
  questions: Question[],
  currentIndex: number
): Question {
  // For now, use sequential order
  // A full implementation would adapt based on previous answers
  return questions[currentIndex];
}

// Calculate placement based on answers
function calculatePlacement(
  answers: Answer[],
  questions: Question[]
): PlacementResult {
  const correctCount = answers.filter(a => a.isCorrect).length;
  const score = Math.round((correctCount / answers.length) * 100);
  
  // Track skill performance
  const skillResults: Record<string, { correct: number; total: number }> = {};
  
  answers.forEach((answer, idx) => {
    const question = questions[idx];
    if (!question) return;
    
    const skillId = question.skillId;
    if (!skillResults[skillId]) {
      skillResults[skillId] = { correct: 0, total: 0 };
    }
    skillResults[skillId].total++;
    if (answer.isCorrect) {
      skillResults[skillId].correct++;
    }
  });
  
  // Convert to skill progress
  const skills: SkillProgress[] = Object.entries(skillResults).map(([skillId, results]) => {
    const skill = SKILLS[skillId as keyof typeof SKILLS];
    const ratio = results.correct / results.total;
    
    let strength: SkillProgress['strength'] = 'unknown';
    if (results.total > 0) {
      if (ratio >= 0.8) strength = 'strong';
      else if (ratio >= 0.5) strength = 'developing';
      else strength = 'weak';
    }
    
    return {
      skillId,
      skillName: skill?.name || skillId,
      demonstrated: ratio >= 0.5,
      strength,
    };
  });
  
  // Determine placement (stage and unit)
  const { stage, unit } = determinePlacement(skills, score);
  
  return {
    stage,
    unit,
    skills,
    score,
    totalQuestions: answers.length,
  };
}

// Determine starting stage and unit based on skills
function determinePlacement(
  skills: SkillProgress[],
  score: number
): { stage: number; unit: number } {
  // Find the first skill not demonstrated
  const weakSkills = skills.filter(s => !s.demonstrated);
  
  if (weakSkills.length === 0 || score >= 80) {
    // Strong performance - start at Pattern Pals (stage 2)
    return { stage: 2, unit: 3 }; // Long A lesson
  }
  
  // Check which dimension has weakness
  const firstWeak = weakSkills[0];
  const skill = SKILLS[firstWeak.skillId as keyof typeof SKILLS];
  
  if (!skill) {
    return { stage: 2, unit: 3 };
  }
  
  switch (skill.dimension) {
    case 'sounds':
    case 'letters':
      return { stage: 1, unit: 1 }; // Sound Explorers
    case 'vowels':
      return { stage: 1, unit: 3 }; // Short vowels
    case 'patterns':
      return { stage: 2, unit: 1 }; // Pattern Pals
    case 'spelling':
      return { stage: 2, unit: 3 }; // Long A
    default:
      return { stage: 2, unit: 3 };
  }
}

// Summarize skills for parent view
export function summarizeSkills(skills: SkillProgress[]): {
  strengths: SkillProgress[];
  toPractice: SkillProgress[];
  notChecked: SkillProgress[];
} {
  const strengths = skills.filter(s => s.strength === 'strong');
  const toPractice = skills.filter(s => s.strength === 'weak' || s.strength === 'developing');
  const notChecked = skills.filter(s => s.strength === 'unknown');
  
  return { strengths, toPractice, notChecked };
}
