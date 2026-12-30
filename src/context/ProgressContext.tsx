import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { RecentLessonEntry, ThemeMode, UserProgress } from '@/types';
import {
  clearProgressFromStorage,
  createDefaultProgress,
  loadProgressFromStorage,
  saveProgressToStorage,
  validateProgressPayload,
} from '@/storage/progressStorage';

interface ProgressContextValue {
  progress: UserProgress;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleLessonComplete: (lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  toggleBookmark: (itemKey: string) => void;
  isBookmarked: (itemKey: string) => boolean;
  recordLessonVisit: (entry: Omit<RecentLessonEntry, 'visitedAt'>) => void;
  toggleErrorUnderstood: (errorId: string) => void;
  markSimulationCompleted: (simId: string) => void;
  recordQuizAnswer: (questionId: string, selectedIndex: number, correct: boolean) => void;
  exportProgressJson: () => string;
  importProgressJson: (rawJson: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgressFromStorage());

  useEffect(() => {
    saveProgressToStorage(progress);
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setProgress((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.completedLessons.filter((id) => id !== lessonId)
        : [...prev.completedLessons, lessonId];
      return { ...prev, completedLessons };
    });
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const toggleBookmark = useCallback((itemKey: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(itemKey);
      const bookmarks = exists
        ? prev.bookmarks.filter((b) => b !== itemKey)
        : [...prev.bookmarks, itemKey];
      return { ...prev, bookmarks };
    });
  }, []);

  const isBookmarked = useCallback(
    (itemKey: string) => progress.bookmarks.includes(itemKey),
    [progress.bookmarks]
  );

  const recordLessonVisit = useCallback((entry: Omit<RecentLessonEntry, 'visitedAt'>) => {
    setProgress((prev) => {
      const filtered = prev.recentLessons.filter((r) => r.path !== entry.path);
      const updated: RecentLessonEntry[] = [
        { ...entry, visitedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, 12);
      return {
        ...prev,
        recentLessons: updated,
        lastOpenedLesson: entry.path,
      };
    });
  }, []);

  const toggleErrorUnderstood = useCallback((errorId: string) => {
    setProgress((prev) => {
      const exists = prev.understoodErrors.includes(errorId);
      const understoodErrors = exists
        ? prev.understoodErrors.filter((id) => id !== errorId)
        : [...prev.understoodErrors, errorId];
      return { ...prev, understoodErrors };
    });
  }, []);

  const markSimulationCompleted = useCallback((simId: string) => {
    setProgress((prev) => {
      if (prev.completedSimulations.includes(simId)) return prev;
      return {
        ...prev,
        completedSimulations: [...prev.completedSimulations, simId],
      };
    });
  }, []);

  const recordQuizAnswer = useCallback(
    (questionId: string, selectedIndex: number, correct: boolean) => {
      setProgress((prev) => ({
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [questionId]: {
            selectedIndex,
            correct,
            answeredAt: new Date().toISOString(),
          },
        },
      }));
    },
    []
  );

  const exportProgressJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  const importProgressJson = useCallback((rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed: unknown = JSON.parse(rawJson);
      const result = validateProgressPayload(parsed);
      if (!result.valid || !result.data) {
        return { ok: false, error: result.error ?? 'Invalid progress format.' };
      }
      setProgress(result.data);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Malformed JSON. Please paste valid exported JSON.' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    clearProgressFromStorage();
    setProgress((prev) => createDefaultProgress(prev.theme));
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        theme: progress.theme,
        toggleTheme,
        setTheme,
        toggleLessonComplete,
        markLessonComplete,
        toggleBookmark,
        isBookmarked,
        recordLessonVisit,
        toggleErrorUnderstood,
        markSimulationCompleted,
        recordQuizAnswer,
        exportProgressJson,
        importProgressJson,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside a ProgressProvider');
  }
  return ctx;
}
