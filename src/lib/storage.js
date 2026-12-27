import { chapterKey } from "./content.js";

const KEY = "verse-walks-progress-v1";
export const REVIEW_GAPS = [1, 3, 7, 14, 30];

export function localDate(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(iso, days) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function yesterday(iso) {
  return addDays(iso, -1);
}

export function emptyState() {
  return {
    read: {},
    saved: [],
    lastChapter: null,
    streak: { count: 0, lastDate: null },
    walks: {},
    quizzes: {},
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw);
    return { ...emptyState(), ...parsed, read: parsed.read || {}, saved: parsed.saved || [], walks: parsed.walks || {}, quizzes: parsed.quizzes || {} };
  } catch {
    return emptyState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode can block storage; the session still works in memory.
  }
}

export function touchStreak(state, today = localDate()) {
  const last = state.streak?.lastDate;
  if (last === today) return state;
  let count = 1;
  if (last && last === yesterday(today)) count = (state.streak.count || 0) + 1;
  return { ...state, streak: { count, lastDate: today } };
}

export function markRead(state, slug, number) {
  const key = chapterKey(slug, number);
  return {
    ...state,
    read: { ...state.read, [key]: true },
    lastChapter: { slug, number },
  };
}

export function toggleSaved(state, slug, number) {
  const key = chapterKey(slug, number);
  const saved = state.saved.includes(key)
    ? state.saved.filter((item) => item !== key)
    : [key, ...state.saved];
  return { ...state, saved };
}

export function readCount(state) {
  return Object.keys(state.read).length;
}

export function bookReadCount(state, book) {
  return book.chapters.filter((chapter) => state.read[chapterKey(book.slug, chapter.number)]).length;
}

export function completeWalk(state, walkId, today = localDate()) {
  const prev = state.walks[walkId] || { intervalIndex: -1, count: 0 };
  const intervalIndex = Math.min((prev.intervalIndex ?? -1) + 1, REVIEW_GAPS.length - 1);
  const gap = REVIEW_GAPS[Math.max(intervalIndex, 0)];
  return {
    ...state,
    walks: {
      ...state.walks,
      [walkId]: {
        intervalIndex,
        count: (prev.count || 0) + 1,
        lastPractised: today,
        nextDue: addDays(today, gap),
      },
    },
  };
}

export function recordQuiz(state, slug, score, total) {
  return {
    ...state,
    quizzes: {
      ...state.quizzes,
      [slug]: { score, total, at: localDate() },
    },
  };
}

export function walkStatus(state, walkId, notPractised, today = localDate()) {
  const record = state.walks[walkId];
  if (!record) return notPractised;
  if (record.nextDue && record.nextDue <= today) return `Review due · next in ${REVIEW_GAPS[Math.min(record.intervalIndex + 1, REVIEW_GAPS.length - 1)]} days after this review`;
  return `Practised · review on ${record.nextDue}`;
}
