# DATA_SCHEMAS.md — TypeScript Data Contracts

All core datasets adhere to strict TypeScript interfaces in `src/types/`:

- **`SyllabusModule`**: `id`, `number` (1..32), `level` (1..5), `levelTitle`, `slug`, `title`, `summary`, `topics[]`, `conceptIds[]`.
- **`ConceptLesson`**: `id`, `moduleId`, `moduleSlug`, `slug`, `title`, `difficulty`, `prerequisites[]`, `definition`, `whyItExists`, `internalWorking`, `visualExplanation`, `simulatorId?`, `whereToUse[]`, `whereNotToUse[]`, `practicalScenarios[]`, `commonMistakes[]`, `relatedErrors[]`, `rootCauseExplanations[]`, `solutions[]`, `bestPractices[]`, `relatedConcepts[]`, `aiPrompts[]`, `optionalCodeExamples[]`, `quizQuestionIds[]`, `officialDocs[]`.
- **`ErrorScenario`**: `id`, `title`, `category`, `errorMessage`, `classification` (`React Error` | `React Warning` | `Browser Error` | `Network Error` | `Logical Bug`), `severity` (`Critical` | `High` | `Medium` | `Low`), `symptom`, `brokenBehavior`, `safeReproductionSteps[]`, `rootCause`, `rootCauseOptions[]`, `executionFlow[]`, `debuggingSteps[]`, `correctedBehavior`, `solution`, `solutionOptions[]`, `prevention[]`, `relatedConcepts[]`, `aiDebugPrompt`, `interactivePreset`.
- **`QuizQuestion`**: `id`, `moduleId`, `conceptId?`, `type`, `difficulty`, `prompt`, `options[]`, `correctIndex`, `explanation`, `incorrectExplanations[]`, `relatedLessonPath`.
- **`UserProgress`**: `version`, `completedLessons[]`, `quizResults` (`Record<string, { selectedIndex: number; correct: boolean; answeredAt: string }>`), `understoodErrors[]`, `completedSimulations[]`, `bookmarks[]`, `recentLessons[]`, `lastOpenedLesson?`, `theme`.
