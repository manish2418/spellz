import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuid } from 'uuid';
import getDb from '@/lib/db';

// Create a new child profile
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { parentId, name, age, grade, buddyLetter, buddyName } = body;
    
    const db = getDb();
    const id = uuid();
    
    db.prepare(`
      INSERT INTO children (id, parent_id, name, age, grade, buddy_letter, buddy_name)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(id, parentId || 'guest', name, age, grade, buddyLetter, buddyName);
    
    const child = db.prepare('SELECT * FROM children WHERE id = ?').get(id);
    
    return NextResponse.json({ success: true, child });
  } catch (error) {
    console.error('Error creating child:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create child' },
      { status: 500 }
    );
  }
}

// Get child by ID
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const childId = searchParams.get('id');
    
    if (!childId) {
      return NextResponse.json(
        { success: false, error: 'Child ID required' },
        { status: 400 }
      );
    }
    
    const db = getDb();
    const child = db.prepare('SELECT * FROM children WHERE id = ?').get(childId);
    
    if (!child) {
      return NextResponse.json(
        { success: false, error: 'Child not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, child });
  } catch (error) {
    console.error('Error fetching child:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch child' },
      { status: 500 }
    );
  }
}

// Update child
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Child ID required' },
        { status: 400 }
      );
    }
    
    const db = getDb();
    
    // Build update query dynamically
    const fields = Object.keys(updates);
    const setClause = fields.map(f => `${f.replace(/([A-Z])/g, '_$1').toLowerCase()} = ?`).join(', ');
    const values = Object.values(updates);
    
    if (fields.length > 0) {
      db.prepare(`UPDATE children SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
        .run(...values, id);
    }
    
    const child = db.prepare('SELECT * FROM children WHERE id = ?').get(id);
    
    return NextResponse.json({ success: true, child });
  } catch (error) {
    console.error('Error updating child:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update child' },
      { status: 500 }
    );
  }
}
