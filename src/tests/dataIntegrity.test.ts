import { describe, expect, it } from 'vitest';
import { SYLLABUS_MODULES } from '@/data/syllabus';
import { ALL_LESSONS, getAdjacentLessons, getLessonById, getLessonRoutePath } from '@/data/lessons';
import { ALL_ERRORS, ERROR_CATEGORIES, getErrorById } from '@/data/errors';
import { SIMULATIONS, getSimulationById } from '@/data/simulations';
import { ALL_QUIZZES } from '@/data/quizzes';
import { ARCHITECTURE_BLUEPRINTS, PROJECT_TREE_NODES } from '@/data/architecture';
import { TECHNOLOGY_COMPARISONS } from '@/data/technologies';

describe('Curriculum & Dataset Integrity', () => {
  it('contains all 32 syllabus modules across levels 1 to 5', () => {
    expect(SYLLABUS_MODULES).toHaveLength(32);
    const numbers = SYLLABUS_MODULES.map((m) => m.number);
    expect(numbers).toEqual(Array.from({ length: 32 }, (_, i) => i + 1));
    expect(new Set(SYLLABUS_MODULES.map((m) => m.slug)).size).toBe(32);
    expect(new Set(SYLLABUS_MODULES.map((m) => m.level))).toEqual(new Set([1, 2, 3, 4, 5]));
  });

  it('resolves every module conceptId to a unique, complete ConceptLesson', () => {
    const lessonIds = ALL_LESSONS.map((l) => l.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(new Set(ALL_LESSONS.map((l) => getLessonRoutePath(l))).size).toBe(ALL_LESSONS.length);

    for (const mod of SYLLABUS_MODULES) {
      expect(mod.conceptIds.length).toBeGreaterThan(0);
      for (const cid of mod.conceptIds) {
        const lesson = getLessonById(cid);
        expect(lesson, `Missing lesson for conceptId=${cid}`).toBeDefined();
        expect(lesson?.moduleNumber).toBe(mod.number);
        expect(lesson?.definition.length).toBeGreaterThan(20);
        expect(lesson?.whyItExists.length).toBeGreaterThan(15);
        expect(lesson?.internalWorking.length).toBeGreaterThan(15);
        expect(lesson?.officialDocs.length).toBeGreaterThan(0);
        expect(JSON.stringify(lesson)).not.toContain('**');
      }
    }
  });

  it('validates lesson prev/next navigation and simulator/error/concept cross-references', () => {
    const missingRefs: string[] = [];
    for (let i = 0; i < ALL_LESSONS.length; i += 1) {
      const lesson = ALL_LESSONS[i];
      const { prev, next } = getAdjacentLessons(lesson.id);
      if (i === 0) expect(prev).toBeUndefined();
      else expect(prev?.id).toBe(ALL_LESSONS[i - 1].id);
      if (i === ALL_LESSONS.length - 1) expect(next).toBeUndefined();
      else expect(next?.id).toBe(ALL_LESSONS[i + 1].id);

      if (!getSimulationById(lesson.simulatorId)) {
        missingRefs.push(`simulator:${lesson.id}->${lesson.simulatorId}`);
      }
      for (const errId of lesson.relatedErrors) {
        if (!getErrorById(errId)) {
          missingRefs.push(`error:${lesson.id}->${errId}`);
        }
      }
      for (const rcId of lesson.relatedConcepts) {
        if (!getLessonById(rcId)) {
          missingRefs.push(`concept:${lesson.id}->${rcId}`);
        }
      }
    }
    expect(missingRefs).toEqual([]);
  });

  it('contains at least 60 Error Lab scenarios spanning all 17 categories', () => {
    expect(ALL_ERRORS.length).toBeGreaterThanOrEqual(60);
    expect(ERROR_CATEGORIES).toHaveLength(17);
    expect(new Set(ALL_ERRORS.map((e) => e.id)).size).toBe(ALL_ERRORS.length);

    for (const cat of ERROR_CATEGORIES) {
      expect(ALL_ERRORS.some((e) => e.category === cat), `Missing category ${cat}`).toBe(true);
    }

    for (const err of ALL_ERRORS) {
      expect(err.rootCauseOptions.some((o) => o.isCorrect)).toBe(true);
      expect(err.solutionOptions.some((o) => o.isCorrect)).toBe(true);
      expect(err.brokenBehavior.consoleLines.length).toBeGreaterThan(0);
      expect(err.correctedBehavior.consoleLines.length).toBeGreaterThan(0);
      expect(err.aiDebugPrompt.length).toBeGreaterThan(10);
    }
  });

  it('contains 61 interactive simulators across 4 categories', () => {
    expect(SIMULATIONS).toHaveLength(61);
    expect(new Set(SIMULATIONS.map((s) => s.id)).size).toBe(61);
    expect(new Set(SIMULATIONS.map(s => s.category)).size).toBe(4);
    const paths = ALL_LESSONS.map(getLessonRoutePath);
    for (const sim of SIMULATIONS) {
      for (const link of sim.relatedConceptPaths) expect(paths).toContain(link.path);
    }
    for (const lesson of ALL_LESSONS) {
      expect(getSimulationById(lesson.simulatorId)?.relatedConceptPaths.map(link => link.path))
        .toContain(getLessonRoutePath(lesson));
    }
  });

  it('contains at least 200 valid diagnostic quiz questions across all 32 modules & 7 types', () => {
    expect(ALL_QUIZZES.length).toBeGreaterThanOrEqual(200);
    expect(new Set(ALL_QUIZZES.map((q) => q.id)).size).toBe(ALL_QUIZZES.length);

    const moduleSet = new Set(ALL_QUIZZES.map((q) => q.moduleNumber));
    expect(moduleSet.size).toBe(32);

    const typeSet = new Set(ALL_QUIZZES.map((q) => q.type));
    expect(typeSet.size).toBe(7);

    for (const q of ALL_QUIZZES) {
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.incorrectExplanations.length).toBe(4);
      expect(q.relatedLessonPath.startsWith('/learn/')).toBe(true);
    }
  });

  it('contains 21+ folder tree nodes, 7 architecture blueprints, and 10 technology comparisons', () => {
    expect(PROJECT_TREE_NODES.length).toBeGreaterThanOrEqual(21);
    expect(ARCHITECTURE_BLUEPRINTS).toHaveLength(7);
    expect(TECHNOLOGY_COMPARISONS).toHaveLength(10);
  });
});
