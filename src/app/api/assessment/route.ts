import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuid } from 'uuid';
import getDb from '@/lib/db';
import { runEngine } from '@/engine/engine';

// Submit assessment answer
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      childId,
      questionId,
      skillId,
      response,
      isCorrect,
      responseTime,
    } = body;
    
    const db = getDb();
    const id = uuid();
    
    db.prepare(`
      INSERT INTO assessment_answers 
      (id, child_id, question_id, skill_id, response, is_correct, response_time)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, childId, questionId, skillId, response, isCorrect ? 1 : 0, responseTime);
    
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Error saving assessment answer:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save assessment answer' },
      { status: 500 }
    );
  }
}

// Get assessment results and placement
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const childId = searchParams.get('childId');
    
    if (!childId) {
      return NextResponse.json(
        { success: false, error: 'Child ID required' },
        { status: 400 }
      );
    }
    
    const db = getDb();
    
    // Get all assessment answers for this child
    const answers = db.prepare(`
      SELECT * FROM assessment_answers 
      WHERE child_id = ? 
      ORDER BY created_at ASC
    `).all(childId) as Array<{
      question_id: string;
      response: string;
      is_correct: number;
    }>;
    
    // Get child's grade
    const child = db.prepare('SELECT grade FROM children WHERE id = ?').get(childId) as { grade: string } | undefined;
    const grade = child?.grade || '2';
    
    // Convert answers to engine format
    const engineAnswers = answers.map(a => ({
      questionId: a.question_id,
      response: a.response,
      isCorrect: a.is_correct === 1,
      attempts: 1,
      hintsUsed: 0,
      outcome: 'own' as const,
    }));
    
    // Run placement engine
    const result = runEngine(engineAnswers, grade);
    
    return NextResponse.json({
      success: true,
      answers,
      placement: result.placement,
      complete: result.done,
    });
  } catch (error) {
    console.error('Error fetching assessment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch assessment' },
      { status: 500 }
    );
  }
}
