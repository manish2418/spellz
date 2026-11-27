import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuid } from 'uuid';
import getDb from '@/lib/db';

// Save lesson progress
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      childId,
      stageId,
      unitId,
      stepType,
      itemId,
      response,
      isCorrect,
      attempts,
      hintsUsed,
      outcome,
    } = body;
    
    const db = getDb();
    const id = uuid();
    
    db.prepare(`
      INSERT INTO lesson_progress 
      (id, child_id, stage_id, unit_id, step_type, item_id, response, is_correct, attempts, hints_used, outcome)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, childId, stageId, unitId, stepType, itemId, response, isCorrect ? 1 : 0, attempts, hintsUsed, outcome);
    
    return NextResponse.json({ success: true, id });
  } catch (error) {
    console.error('Error saving progress:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save progress' },
      { status: 500 }
    );
  }
}

// Get progress for a child
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const childId = searchParams.get('childId');
    const stageId = searchParams.get('stageId');
    const unitId = searchParams.get('unitId');
    
    if (!childId) {
      return NextResponse.json(
        { success: false, error: 'Child ID required' },
        { status: 400 }
      );
    }
    
    const db = getDb();
    
    let query = 'SELECT * FROM lesson_progress WHERE child_id = ?';
    const params: (string | number)[] = [childId];
    
    if (stageId) {
      query += ' AND stage_id = ?';
      params.push(parseInt(stageId));
    }
    
    if (unitId) {
      query += ' AND unit_id = ?';
      params.push(parseInt(unitId));
    }
    
    query += ' ORDER BY created_at DESC';
    
    const progress = db.prepare(query).all(...params);
    
    return NextResponse.json({ success: true, progress });
  } catch (error) {
    console.error('Error fetching progress:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch progress' },
      { status: 500 }
    );
  }
}
