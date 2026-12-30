export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type ErrorClassification =
  | 'React Error'
  | 'React Warning'
  | 'Browser Error'
  | 'Network Error'
  | 'Logical Bug';

export type ErrorSeverity = 'Critical' | 'High' | 'Medium' | 'Low';

export type ErrorCategory =
  | 'Rendering'
  | 'Hooks'
  | 'Props'
  | 'State'
  | 'Lists and keys'
  | 'Events'
  | 'Components'
  | 'Routing'
  | 'Forms'
  | 'API and networking'
  | 'Imports and dependencies'
  | 'Styling'
  | 'Performance'
  | 'Browser storage'
  | 'Security'
  | 'Server rendering'
  | 'Hosting and deployment';

export interface DocReference {
  title: string;
  url: string;
}

export interface CodeExample {
  title: string;
  language: 'tsx' | 'ts' | 'jsx' | 'json' | 'bash' | 'css';
  code: string;
  caption?: string;
}

export interface SyllabusModule {
  id: string;
  number: number;
  level: 1 | 2 | 3 | 4 | 5;
  levelTitle: string;
  slug: string;
  title: string;
  summary: string;
  topics: string[];
  conceptIds: string[];
}

export interface ConceptLesson {
  id: string;
  moduleId: string;
  moduleNumber: number;
  moduleSlug: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  prerequisites: string[];
  definition: string;
  whyItExists: string;
  internalWorking: string;
  visualExplanation: {
    summary: string;
    steps: { label: string; detail: string }[];
  };
  simulatorId: string;
  whereToUse: string[];
  whereNotToUse: string[];
  practicalScenarios: { title: string; description: string }[];
  commonMistakes: string[];
  relatedErrors: string[];
  rootCauseExplanations: string[];
  solutions: string[];
  bestPractices: string[];
  relatedConcepts: string[];
  aiPrompts: { label: string; prompt: string }[];
  optionalCodeExamples: CodeExample[];
  quizQuestionIds: string[];
  officialDocs: DocReference[];
}

export type SimulationCategory =
  | 'Foundations'
  | 'Hooks & APIs'
  | 'Application Dev'
  | 'Rendering & Performance';

export interface SimulationMeta {
  id: string;
  title: string;
  category: SimulationCategory;
  moduleNumber: number;
  shortDescription: string;
  isConceptual?: boolean;
  conceptualNote?: string;
  relatedConceptPaths: { title: string; path: string }[];
}

export interface ErrorExecutionStep {
  step: number;
  actor: string;
  action: string;
  outcome: 'ok' | 'warn' | 'error';
}

export interface ErrorConsoleLine {
  level: 'log' | 'warn' | 'error' | 'info';
  text: string;
  source?: string;
}

export interface ErrorScenario {
  id: string;
  title: string;
  category: ErrorCategory;
  errorMessage: string;
  classification: ErrorClassification;
  severity: ErrorSeverity;
  symptom: string;
  brokenBehavior: {
    summary: string;
    consoleLines: ErrorConsoleLine[];
    stateSnapshot: Record<string, string | number | boolean | string[]>;
    componentTree: string[];
    renderCount: number;
  };
  safeReproductionSteps: string[];
  rootCause: string;
  rootCauseOptions: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  executionFlow: ErrorExecutionStep[];
  debuggingSteps: string[];
  correctedBehavior: {
    summary: string;
    consoleLines: ErrorConsoleLine[];
    stateSnapshot: Record<string, string | number | boolean | string[]>;
    componentTree: string[];
    renderCount: number;
  };
  solution: string;
  solutionOptions: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  prevention: string[];
  relatedConcepts: { title: string; path: string }[];
  aiDebugPrompt: string;
}

export type QuizQuestionType =
  | 'multiple-choice'
  | 'scenario'
  | 'error-diagnosis'
  | 'concept-comparison'
  | 'architecture-decision'
  | 'identify-hook'
  | 'visual-data-flow';

export interface QuizQuestion {
  id: string;
  moduleNumber: number;
  conceptId?: string;
  type: QuizQuestionType;
  difficulty: Difficulty;
  prompt: string;
  visualContext?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  incorrectExplanations: string[];
  relatedLessonPath: string;
}

export interface FolderNodeMeta {
  id: string;
  path: string;
  name: string;
  kind: 'folder' | 'file';
  depth: number;
  responsibility: string;
  whatBelongs: string[];
  whatDoesNotBelong: string[];
  relationships: string[];
  typicalMistakes: string[];
}

export interface ArchitectureBlueprint {
  id: string;
  title: string;
  subtitle: string;
  isConceptualBackend?: boolean;
  folderStructure: string[];
  hierarchyNodes: { id: string; label: string; layer: string; x: number; y: number }[];
  hierarchyEdges: { id: string; source: string; target: string; label?: string }[];
  stateOwnership: string[];
  dataFlow: string[];
  routing: string[];
  storageRequirements: string[];
  libraries: string[];
  commonMistakes: string[];
  goodVsPoor: {
    aspect: string;
    good: string;
    poor: string;
  }[];
}

export interface TechnologyComparison {
  id: string;
  title: string;
  category: string;
  options: {
    name: string;
    tagline: string;
    bestFor: string[];
    avoidWhen: string[];
    pros: string[];
    limitations: string[];
    compatibilityNotes: string;
  }[];
  summaryRule: string;
}

export interface ProjectRequirementOption {
  id: string;
  label: string;
  description: string;
}

export interface DecisionRuleRecommendation {
  area: string;
  recommended: string;
  whySuitable: string;
  whenUnnecessary: string;
  alternatives: string[];
  pitfalls: string[];
}

export interface QuizAttempt {
  selectedIndex: number;
  correct: boolean;
  answeredAt: string;
}

export interface RecentLessonEntry {
  path: string;
  title: string;
  moduleNumber: number;
  visitedAt: string;
}

export type ThemeMode = 'light' | 'dark';

export interface UserProgress {
  version: 1;
  theme: ThemeMode;
  completedLessons: string[];
  quizResults: Record<string, QuizAttempt>;
  understoodErrors: string[];
  completedSimulations: string[];
  bookmarks: string[];
  recentLessons: RecentLessonEntry[];
  lastOpenedLesson?: string;
}

export type SearchItemKind =
  | 'module'
  | 'concept'
  | 'hook'
  | 'error'
  | 'technology'
  | 'playground';

export interface SearchDocument {
  id: string;
  kind: SearchItemKind;
  title: string;
  subtitle: string;
  path: string;
  keywords: string[];
  body: string;
}
