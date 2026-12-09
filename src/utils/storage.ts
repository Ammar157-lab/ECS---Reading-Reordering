import { AttemptRecord } from '../types';

const ATTEMPTS_KEY = 'reading_order_studio_attempts_v1';
const BOOKMARKS_KEY = 'reading_order_studio_bookmarks_v1';
const LAST_PASSAGE_KEY = 'reading_order_studio_last_passage_v1';

export function loadAttempts(): Record<number, AttemptRecord> {
  try {
    const raw = localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<number, AttemptRecord>;
  } catch {
    return {};
  }
}

export function saveAttempt(record: AttemptRecord): Record<number, AttemptRecord> {
  const current = loadAttempts();
  const updated = {
    ...current,
    [record.passageId]: record,
  };
  try {
    localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function clearAllAttempts(): void {
  try {
    localStorage.removeItem(ATTEMPTS_KEY);
  } catch {
    // Ignore
  }
}

export function loadBookmarks(): number[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as number[];
  } catch {
    return [];
  }
}

export function saveBookmarks(ids: number[]): void {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(ids));
  } catch {
    // Ignore
  }
}

export function loadLastPassageId(): number {
  try {
    const raw = localStorage.getItem(LAST_PASSAGE_KEY);
    if (!raw) return 1;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  } catch {
    return 1;
  }
}

export function saveLastPassageId(id: number): void {
  try {
    localStorage.setItem(LAST_PASSAGE_KEY, String(id));
  } catch {
    // Ignore
  }
}
