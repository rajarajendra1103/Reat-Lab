import type { ErrorCategory, ErrorScenario } from '@/types';
import { ERRORS_PART_1 } from './errorsPart1';
import { ERRORS_PART_2 } from './errorsPart2';
import { ERRORS_PART_3 } from './errorsPart3';

export const ERROR_CATEGORIES: ErrorCategory[] = [
  'Rendering',
  'Hooks',
  'Props',
  'State',
  'Lists and keys',
  'Events',
  'Components',
  'Routing',
  'Forms',
  'API and networking',
  'Imports and dependencies',
  'Styling',
  'Performance',
  'Browser storage',
  'Security',
  'Server rendering',
  'Hosting and deployment',
];

export const ALL_ERRORS: ErrorScenario[] = [
  ...ERRORS_PART_1,
  ...ERRORS_PART_2,
  ...ERRORS_PART_3,
];

export function getErrorById(id: string): ErrorScenario | undefined {
  return ALL_ERRORS.find((err) => err.id === id);
}
