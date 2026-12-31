import { Redis } from '@upstash/redis';
import { NextResponse } from 'next/server';

type JournalEntry = {
  id: string;
  owner: string;
  title: string;
  body: string;
  createdAt: string;
};

type StudySession = {
  id: string;
  owner: string;
  focus: string;
  durationMinutes: number;
  completedAt: string;
};

type StudyData = {
  journal: JournalEntry[];
  sessions: StudySession[];
};

const memoryStudyData = new Map<string, StudyData>();

const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

function normalizeOwner(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const owner = value.trim().slice(0, 40);
  return owner.length >= 2 ? owner : null;
}

function keyFor(owner: string) {
  return `code-quest:study:${owner.toLowerCase()}`;
}

function emptyData(): StudyData {
  return { journal: [], sessions: [] };
}

function isJournalEntry(value: unknown): value is JournalEntry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return typeof entry.id === 'string'
    && typeof entry.owner === 'string'
    && typeof entry.title === 'string'
    && typeof entry.body === 'string'
    && typeof entry.createdAt === 'string';
}

function isStudySession(value: unknown): value is StudySession {
  if (!value || typeof value !== 'object') return false;
  const session = value as Record<string, unknown>;
  return typeof session.id === 'string'
    && typeof session.owner === 'string'
    && typeof session.focus === 'string'
    && typeof session.durationMinutes === 'number'
    && typeof session.completedAt === 'string';
}

function isStudyData(value: unknown): value is StudyData {
  if (!value || typeof value !== 'object') return false;
  const data = value as Record<string, unknown>;
  return Array.isArray(data.journal)
    && data.journal.every(isJournalEntry)
    && Array.isArray(data.sessions)
    && data.sessions.every(isStudySession);
}

async function readStudyData(owner: string): Promise<StudyData> {
  if (redis) {
    const value = await redis.get<unknown>(keyFor(owner));
    if (value === null) return emptyData();
    if (!isStudyData(value)) throw new Error('Stored study data has an unexpected format.');
    return value;
  }
  return memoryStudyData.get(keyFor(owner)) ?? emptyData();
}

async function writeStudyData(owner: string, data: StudyData) {
  if (redis) {
    await redis.set(keyFor(owner), data);
  } else {
    memoryStudyData.set(keyFor(owner), data);
  }
}

export async function GET(request: Request) {
  const owner = normalizeOwner(new URL(request.url).searchParams.get('owner'));
  if (!owner) {
    return NextResponse.json({ error: 'A valid learner name is required.' }, { status: 400 });
  }

  try {
    const data = await readStudyData(owner);
    return NextResponse.json({ ...data, shared: Boolean(redis) });
  } catch (error) {
    console.error('Unable to load study data.', error);
    return NextResponse.json({ error: 'Study data is temporarily unavailable.' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return NextResponse.json({ error: 'Invalid study payload.' }, { status: 400 });
  }

  const fields = payload as Record<string, unknown>;
  const owner = normalizeOwner(fields.owner);
  if (!owner) {
    return NextResponse.json({ error: 'A valid learner name is required.' }, { status: 400 });
  }

  try {
    const data = await readStudyData(owner);

    if (fields.action === 'journal') {
      if (
        typeof fields.title !== 'string'
        || fields.title.trim().length < 3
        || fields.title.trim().length > 80
        || typeof fields.body !== 'string'
        || fields.body.trim().length < 10
        || fields.body.trim().length > 2_000
      ) {
        return NextResponse.json({ error: 'Use a 3–80 character title and a 10–2000 character reflection.' }, { status: 400 });
      }

      const entry: JournalEntry = {
        id: crypto.randomUUID(),
        owner,
        title: fields.title.trim(),
        body: fields.body.trim(),
        createdAt: new Date().toISOString(),
      };
      const updated = { ...data, journal: [entry, ...data.journal].slice(0, 30) };
      await writeStudyData(owner, updated);
      return NextResponse.json({ entry, ...updated, shared: Boolean(redis) }, { status: 201 });
    }

    if (fields.action === 'session') {
      if (
        typeof fields.focus !== 'string'
        || fields.focus.trim().length < 2
        || fields.focus.trim().length > 80
        || !Number.isInteger(fields.durationMinutes)
        || (fields.durationMinutes as number) < 1
        || (fields.durationMinutes as number) > 180
      ) {
        return NextResponse.json({ error: 'Choose a valid focus and session duration.' }, { status: 400 });
      }

      const session: StudySession = {
        id: crypto.randomUUID(),
        owner,
        focus: fields.focus.trim(),
        durationMinutes: fields.durationMinutes as number,
        completedAt: new Date().toISOString(),
      };
      const updated = { ...data, sessions: [session, ...data.sessions].slice(0, 100) };
      await writeStudyData(owner, updated);
      return NextResponse.json({ session, ...updated, shared: Boolean(redis) }, { status: 201 });
    }

    return NextResponse.json({ error: 'Action must be journal or session.' }, { status: 400 });
  } catch (error) {
    console.error('Unable to save study data.', error);
    return NextResponse.json({ error: 'Study data is temporarily unavailable.' }, { status: 503 });
  }
}
