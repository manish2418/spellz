import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'spellzy.db');

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
    initializeDb(db);
  }
  return db;
}

function initializeDb(db: Database.Database) {
  db.exec(`
    -- Parents table
    CREATE TABLE IF NOT EXISTS parents (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      name TEXT,
      is_paid INTEGER DEFAULT 0,
      trial_ends_at TEXT,
      consent_given INTEGER DEFAULT 0,
      consent_at TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    -- Children table
    CREATE TABLE IF NOT EXISTS children (
      id TEXT PRIMARY KEY,
      parent_id TEXT NOT NULL,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      grade TEXT NOT NULL,
      buddy_letter TEXT,
      buddy_name TEXT,
      current_stage INTEGER DEFAULT 1,
      current_unit INTEGER DEFAULT 1,
      current_step INTEGER DEFAULT 1,
      calm_mode INTEGER DEFAULT 0,
      muted INTEGER DEFAULT 0,
      assessment_complete INTEGER DEFAULT 0,
      placement_stage INTEGER,
      placement_unit INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (parent_id) REFERENCES parents(id) ON DELETE CASCADE
    );

    -- Sessions table
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      parent_id TEXT NOT NULL,
      token TEXT UNIQUE NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (parent_id) REFERENCES parents(id) ON DELETE CASCADE
    );

    -- Assessment answers
    CREATE TABLE IF NOT EXISTS assessment_answers (
      id TEXT PRIMARY KEY,
      child_id TEXT NOT NULL,
      question_id TEXT NOT NULL,
      skill_id TEXT NOT NULL,
      response TEXT NOT NULL,
      is_correct INTEGER NOT NULL,
      response_time INTEGER,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE
    );

    -- Lesson progress
    CREATE TABLE IF NOT EXISTS lesson_progress (
      id TEXT PRIMARY KEY,
      child_id TEXT NOT NULL,
      stage_id INTEGER NOT NULL,
      unit_id INTEGER NOT NULL,
      step_type TEXT NOT NULL,
      item_id TEXT NOT NULL,
      response TEXT NOT NULL,
      is_correct INTEGER NOT NULL,
      attempts INTEGER DEFAULT 1,
      hints_used INTEGER DEFAULT 0,
      outcome TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE
    );

    -- Word progress (Wordbook)
    CREATE TABLE IF NOT EXISTS word_progress (
      id TEXT PRIMARY KEY,
      child_id TEXT NOT NULL,
      word TEXT NOT NULL,
      graphemes TEXT NOT NULL,
      status TEXT DEFAULT 'practicing',
      correct_count INTEGER DEFAULT 0,
      total_attempts INTEGER DEFAULT 0,
      last_seen TEXT DEFAULT CURRENT_TIMESTAMP,
      mastered_at TEXT,
      FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
      UNIQUE(child_id, word)
    );

    -- Skill progress
    CREATE TABLE IF NOT EXISTS skill_progress (
      id TEXT PRIMARY KEY,
      child_id TEXT NOT NULL,
      skill_id TEXT NOT NULL,
      skill_name TEXT NOT NULL,
      demonstrated INTEGER DEFAULT 0,
      strength TEXT DEFAULT 'unknown',
      FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE CASCADE,
      UNIQUE(child_id, skill_id)
    );

    -- Create indexes
    CREATE INDEX IF NOT EXISTS idx_children_parent ON children(parent_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token);
    CREATE INDEX IF NOT EXISTS idx_assessment_child ON assessment_answers(child_id);
    CREATE INDEX IF NOT EXISTS idx_lesson_child ON lesson_progress(child_id);
    CREATE INDEX IF NOT EXISTS idx_word_child ON word_progress(child_id);
  `);
}

export default getDb;
