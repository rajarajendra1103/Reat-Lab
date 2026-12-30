import type { ThemeMode, UserProgress } from '@/types';

export const PROGRESS_STORAGE_KEY = 'react_visual_lab_progress_v1';
export const THEME_STORAGE_KEY = 'react_visual_lab_theme_v1';

export function createDefaultProgress(theme: ThemeMode = 'dark'): UserProgress {
  return {
    version: 1,
    theme,
    completedLessons: [],
    quizResults: {},
    understoodErrors: [],
    completedSimulations: [],
    bookmarks: [],
    recentLessons: [],
    lastOpenedLesson: undefined,
  };
}

export function isValidStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function validateProgressPayload(raw: unknown): {
  valid: boolean;
  data?: UserProgress;
  error?: string;
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, error: 'Imported JSON must be a valid object.' };
  }

  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) {
    return { valid: false, error: 'Unsupported progress schema version (expected version: 1).' };
  }

  const theme: ThemeMode = obj.theme === 'light' || obj.theme === 'dark' ? obj.theme : 'dark';

  if (
    !isValidStringArray(obj.completedLessons) ||
    !isValidStringArray(obj.understoodErrors) ||
    !isValidStringArray(obj.completedSimulations) ||
    !isValidStringArray(obj.bookmarks)
  ) {
    return {
      valid: false,
      error: 'Progress arrays (completedLessons, understoodErrors, completedSimulations, bookmarks) must be string arrays.',
    };
  }

  if (!obj.quizResults || typeof obj.quizResults !== 'object' || Array.isArray(obj.quizResults)) {
    return { valid: false, error: 'quizResults must be an object map.' };
  }

  const cleanQuizResults: UserProgress['quizResults'] = {};
  for (const [key, val] of Object.entries(obj.quizResults as Record<string, unknown>)) {
    if (!val || typeof val !== 'object' || Array.isArray(val)) {
      return { valid: false, error: `Invalid quiz attempt entry for "${key}".` };
    }
    const attempt = val as Record<string, unknown>;
    if (
      typeof attempt.selectedIndex !== 'number' ||
      typeof attempt.correct !== 'boolean' ||
      typeof attempt.answeredAt !== 'string'
    ) {
      return { valid: false, error: `Malformed quiz attempt fields for "${key}".` };
    }
    cleanQuizResults[key] = {
      selectedIndex: attempt.selectedIndex,
      correct: attempt.correct,
      answeredAt: attempt.answeredAt,
    };
  }

  const cleanRecent: UserProgress['recentLessons'] = [];
  if (Array.isArray(obj.recentLessons)) {
    for (const item of obj.recentLessons) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as Record<string, unknown>).path === 'string' &&
        typeof (item as Record<string, unknown>).title === 'string' &&
        typeof (item as Record<string, unknown>).moduleNumber === 'number' &&
        typeof (item as Record<string, unknown>).visitedAt === 'string'
      ) {
        const entry = item as UserProgress['recentLessons'][number];
        cleanRecent.push(entry);
      }
    }
  }

  const lastOpenedLesson =
    typeof obj.lastOpenedLesson === 'string' ? obj.lastOpenedLesson : undefined;

  return {
    valid: true,
    data: {
      version: 1,
      theme,
      completedLessons: Array.from(new Set(obj.completedLessons)),
      quizResults: cleanQuizResults,
      understoodErrors: Array.from(new Set(obj.understoodErrors)),
      completedSimulations: Array.from(new Set(obj.completedSimulations)),
      bookmarks: Array.from(new Set(obj.bookmarks)),
      recentLessons: cleanRecent.slice(0, 15),
      lastOpenedLesson,
    },
  };
}

export function loadProgressFromStorage(): UserProgress {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const fallbackTheme: ThemeMode =
      savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark';
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return createDefaultProgress(fallbackTheme);
    }
    const parsed: unknown = JSON.parse(raw);
    const validation = validateProgressPayload(parsed);
    if (validation.valid && validation.data) {
      return validation.data;
    }
    return createDefaultProgress(fallbackTheme);
  } catch {
    return createDefaultProgress('dark');
  }
}

export function saveProgressToStorage(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    localStorage.setItem(THEME_STORAGE_KEY, progress.theme);
  } catch {
    // Gracefully ignore QuotaExceededError in restricted environments
  }
}

export function clearProgressFromStorage(): void {
  try {
    localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
