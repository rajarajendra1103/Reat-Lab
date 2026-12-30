import type { ConceptLesson } from '@/types';
import { LESSONS_LEVEL_1 } from './lessonsLevel1';
import { LESSONS_LEVEL_2 } from './lessonsLevel2';
import { LESSONS_LEVEL_3 } from './lessonsLevel3';
import { LESSONS_LEVEL_4 } from './lessonsLevel4';
import { LESSONS_LEVEL_5 } from './lessonsLevel5';

export const ALL_LESSONS: ConceptLesson[] = [
  ...LESSONS_LEVEL_1,
  ...LESSONS_LEVEL_2,
  ...LESSONS_LEVEL_3,
  ...LESSONS_LEVEL_4,
  ...LESSONS_LEVEL_5,
];

export function getLessonByPathParams(
  moduleSlug: string,
  conceptSlug: string
): ConceptLesson | undefined {
  return ALL_LESSONS.find(
    (lesson) => lesson.moduleSlug === moduleSlug && lesson.slug === conceptSlug
  );
}

export function getLessonById(id: string): ConceptLesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}

export function getLessonRoutePath(lesson: Pick<ConceptLesson, 'moduleSlug' | 'slug'>): string {
  return `/learn/${lesson.moduleSlug}/${lesson.slug}`;
}

export function getAdjacentLessons(lessonId: string): {
  prev?: ConceptLesson;
  next?: ConceptLesson;
} {
  const index = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ALL_LESSONS[index - 1] : undefined,
    next: index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : undefined,
  };
}
