import type { QuizQuestion } from '@/types';
import { QUIZZES_PART_1 } from './quizzesPart1';
import { QUIZZES_PART_2 } from './quizzesPart2';

export const ALL_QUIZZES: QuizQuestion[] = [...QUIZZES_PART_1, ...QUIZZES_PART_2];

export function getQuizById(id: string): QuizQuestion | undefined {
  return ALL_QUIZZES.find((q) => q.id === id);
}

export function getQuizzesForModule(moduleNumber: number): QuizQuestion[] {
  return ALL_QUIZZES.filter((q) => q.moduleNumber === moduleNumber);
}
