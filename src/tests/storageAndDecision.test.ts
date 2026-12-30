import { beforeEach, describe, expect, it } from 'vitest';
import {
  PROGRESS_STORAGE_KEY,
  clearProgressFromStorage,
  createDefaultProgress,
  loadProgressFromStorage,
  saveProgressToStorage,
  validateProgressPayload,
} from '@/storage/progressStorage';
import { evaluateProjectRequirements } from '@/data/technologies';
import { searchCatalog } from '@/utilities/searchIndex';

describe('Storage Validation, Decision Rules & Search', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('creates default progress when localStorage is empty or corrupted', () => {
    expect(loadProgressFromStorage()).toEqual(createDefaultProgress('dark'));
    localStorage.setItem(PROGRESS_STORAGE_KEY, '{corrupted json');
    expect(loadProgressFromStorage()).toEqual(createDefaultProgress('dark'));
  });

  it('persists and reloads valid progress safely', () => {
    const sample = createDefaultProgress('light');
    sample.completedLessons = ['react-and-react-dom'];
    sample.bookmarks = ['error:too-many-rerenders'];
    saveProgressToStorage(sample);

    const loaded = loadProgressFromStorage();
    expect(loaded.theme).toBe('light');
    expect(loaded.completedLessons).toEqual(['react-and-react-dom']);
    expect(loaded.bookmarks).toEqual(['error:too-many-rerenders']);

    clearProgressFromStorage();
    expect(loadProgressFromStorage().completedLessons).toEqual([]);
  });

  it('rejects malformed progress JSON imports with explicit errors', () => {
    expect(validateProgressPayload(null).valid).toBe(false);
    expect(validateProgressPayload({ version: 2 }).valid).toBe(false);
    expect(
      validateProgressPayload({
        version: 1,
        completedLessons: 'not-array',
        understoodErrors: [],
        completedSimulations: [],
        bookmarks: [],
        quizResults: {},
      }).valid
    ).toBe(false);
  });

  it('evaluates deterministic decision rules based on project requirements', () => {
    const seoRecs = evaluateProjectRequirements(['seo', 'ecommerce']);
    expect(seoRecs.some((r) => r.recommended.includes('Next.js'))).toBe(true);

    const spaRecs = evaluateProjectRequirements(['dashboard', 'offline-support', 'charts']);
    expect(spaRecs.some((r) => r.recommended.includes('Vite'))).toBe(true);
    expect(spaRecs.some((r) => r.recommended.includes('IndexedDB'))).toBe(true);
    expect(spaRecs.some((r) => r.recommended.includes('Recharts'))).toBe(true);
  });

  it('searches across concepts, errors, hooks, and synonyms offline', () => {
    const loopResults = searchCatalog('loop');
    expect(loopResults.some((d) => d.id.includes('too-many-rerenders'))).toBe(true);

    const corsResults = searchCatalog('CORS', 'error');
    expect(corsResults.some((d) => d.path === '/errors/cors-blocked-preflight')).toBe(true);

    const hookResults = searchCatalog('useOptimistic', 'hook');
    expect(hookResults.length).toBeGreaterThan(0);
  });
});
