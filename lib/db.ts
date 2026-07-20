import { openDB, DBSchema, IDBPDatabase } from 'idb';

export interface UserPhotos {
  front: string;
  left: string;
  right: string;
  back: string;
}

export interface AnalysisResult {
  faceShape: string;
  hairType: string;
  hairDensity: string;
  hairline: string;
  recommendedStyleIds: string[];
  reasoning: string;
}

export interface GeneratedPreview {
  styleId: string;
  images: string[];
}

export interface Session {
  id: string;
  createdAt: number;
  photos: UserPhotos;
  analysis: AnalysisResult | null;
  generatedPreviews: GeneratedPreview[];
}

interface StyleCutDB extends DBSchema {
  sessions: {
    key: string;
    value: Session;
    indexes: { 'by-createdAt': number };
  };
}

const DB_NAME = 'stylecut_db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<StyleCutDB>> | null = null;

function getDB() {
  if (typeof window === 'undefined') {
    return null;
  }
  if (!dbPromise) {
    dbPromise = openDB<StyleCutDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('sessions')) {
          const store = db.createObjectStore('sessions', { keyPath: 'id' });
          store.createIndex('by-createdAt', 'createdAt');
        }
      },
    });
  }
  return dbPromise;
}

export async function saveSession(session: Session): Promise<void> {
  const db = await getDB();
  if (!db) return;
  await db.put('sessions', session);
}

export async function getAllSessions(): Promise<Session[]> {
  const db = await getDB();
  if (!db) return [];
  const sessions = await db.getAllFromIndex('sessions', 'by-createdAt');
  return sessions.reverse(); // Newest first
}

export async function getSession(id: string): Promise<Session | undefined> {
  const db = await getDB();
  if (!db) return undefined;
  return db.get('sessions', id);
}

export async function deleteSession(id: string): Promise<void> {
  const db = await getDB();
  if (!db) return;
  await db.delete('sessions', id);
}
