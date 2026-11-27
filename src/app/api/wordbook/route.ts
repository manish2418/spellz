import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuid } from 'uuid';
import getDb from '@/lib/db';

type WordProgressRow = Record<string, unknown> & {
  graphemes: string;
};

// Save or update word progress
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      childId,
      word,
      graphemes,
      status,
      correctCount,
      totalAttempts,
    } = body;
    
    const db = getDb();
    
    // Check if word already exists
    const existing = db.prepare(
      'SELECT * FROM word_progress WHERE child_id = ? AND word = ?'
    ).get(childId, word);
    
    if (existing) {
      // Update existing
      db.prepare(`
        UPDATE word_progress 
        SET status = ?, correct_count = ?, total_attempts = ?, last_seen = CURRENT_TIMESTAMP,
            mastered_at = CASE WHEN ? = 'mastered' AND mastered_at IS NULL THEN CURRENT_TIMESTAMP ELSE mastered_at END
        WHERE child_id = ? AND word = ?
      `).run(status, correctCount, totalAttempts, status, childId, word);
    } else {
      // Insert new
      const id = uuid();
      db.prepare(`
        INSERT INTO word_progress 
        (id, child_id, word, graphemes, status, correct_count, total_attempts)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(id, childId, word, JSON.stringify(graphemes), status, correctCount, totalAttempts);
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving word progress:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save word progress' },
      { status: 500 }
    );
  }
}

// Get wordbook for a child
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const childId = searchParams.get('childId');
    const status = searchParams.get('status');
    
    if (!childId) {
      return NextResponse.json(
        { success: false, error: 'Child ID required' },
        { status: 400 }
      );
    }
    
    const db = getDb();
    
    let query = 'SELECT * FROM word_progress WHERE child_id = ?';
    const params: string[] = [childId];
    
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    
    query += ' ORDER BY last_seen DESC';
    
    const words = db.prepare(query).all(...params) as WordProgressRow[];

    const parsedWords = words.map((w) => ({
      ...w,
      graphemes: JSON.parse(w.graphemes),
    }));
    
    return NextResponse.json({ success: true, words: parsedWords });
  } catch (error) {
    console.error('Error fetching wordbook:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch wordbook' },
      { status: 500 }
    );
  }
}
