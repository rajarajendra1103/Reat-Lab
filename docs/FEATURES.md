# FEATURES.md — Feature Inventory & Acceptance Criteria

## 1. Dashboard (`/`)
- Quick "Continue Learning" card from `lastOpenedLesson`.
- Overall syllabus progress bar across 5 levels & 32 modules.
- Quick-launch cards for Foundations Playground, Hooks Lab, Error Lab (60+ scenarios), Architecture Lab, Decision Lab, and Quiz Engine.
- Recently visited lessons & saved bookmarks preview.

## 2. Syllabus (`/syllabus`)
- Searchable/filterable view of all 5 Levels and 32 Modules.
- Module completion badges, difficulty tags, and direct links to each concept lesson.

## 3. Concept Lesson Engine (`/learn/:module/:concept`)
- Structured multi-section view: Concept Explanation, Visual Demonstration (embedded interactive simulator or diagram), Practical Usage (where to use / not use / real scenarios), Mistakes & Errors, Debugging Guidance & Copyable AI Prompts, Collapsible Optional Code Examples, Knowledge Check, and Prev/Next Navigation.

## 4. Visual Playground (`/playground` & `/playground/:id`)
- Categorized catalog of 46 interactive simulations across Foundations (8), Hooks & React APIs (20), App Development (7), and Rendering & Performance (11).
- Dedicated detail route `/playground/:id` with controls, reset, expected vs broken comparisons, and links to related concepts.

## 5. Interactive Error Laboratory (`/errors` & `/errors/:id`)
- 60+ scenarios across 17 categories with severity badges and error classification (`React Error`, `React Warning`, `Browser Error`, `Network Error`, `Logical Bug`).
- Simulated browser console with stack traces, component/state inspector, reproduce trigger, root-cause multiple-choice diagnosis, one-click fix preview, reset, and AI debugging prompt.

## 6. Architecture Lab (`/architecture`)
- Interactive 22-node project folder & file tree inspector.
- 7 interactive React Flow architecture blueprints with good vs poor architecture toggles.
- Integrated Rendering & Performance comparison tools.

## 7. Decision Lab (`/decisions`) & Technology Guide (`/technologies`)
- Rule-based stack recommender driven by project requirement checkboxes.
- 10 side-by-side technology comparison matrices + scenario decision challenges.

## 8. Quiz Engine (`/quiz`)
- 200+ diagnostic questions across 7 types, filterable by level, module, difficulty, or question type.
- Instant feedback showing why the correct answer works and why each distractor is wrong.

## 9. Offline Global Search (`Ctrl+K` / `Cmd+K`)
- Instant case-insensitive, synonym-aware search with highlighting and category tabs.

## 10. Bookmarks (`/bookmarks`), Progress (`/progress`), Settings (`/settings`)
- Bookmark management, module-by-module progress breakdown, validated JSON export/import, theme switching, and reset controls.
