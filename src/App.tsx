import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';
import { MotionConfig } from 'motion/react';
import { ProgressProvider } from '@/context/ProgressContext';
import { SearchProvider } from '@/context/SearchContext';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { AppShell } from '@/layouts/AppShell';
import { DashboardPage } from '@/pages/DashboardPage';
import { SyllabusPage } from '@/pages/SyllabusPage';
import { ConceptLessonPage } from '@/pages/ConceptLessonPage';
import { PlaygroundCatalogPage } from '@/pages/PlaygroundCatalogPage';
import { DecisionsPage } from '@/pages/DecisionsPage';
import { TechnologiesPage } from '@/pages/TechnologiesPage';
import { BookmarksPage } from '@/pages/BookmarksPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const PlaygroundDetailPage = lazy(() =>
  import('@/pages/PlaygroundDetailPage').then((m) => ({ default: m.PlaygroundDetailPage }))
);
const ErrorsCatalogPage = lazy(() =>
  import('@/pages/ErrorsCatalogPage').then((m) => ({ default: m.ErrorsCatalogPage }))
);
const ErrorDetailPage = lazy(() =>
  import('@/pages/ErrorDetailPage').then((m) => ({ default: m.ErrorDetailPage }))
);
const ArchitecturePage = lazy(() =>
  import('@/pages/ArchitecturePage').then((m) => ({ default: m.ArchitecturePage }))
);
const QuizPage = lazy(() => import('@/pages/QuizPage').then((m) => ({ default: m.QuizPage })));

function RouteFallback() {
  return (
    <div className="lab-surface rounded-2xl border border-slate-200/80 p-8 text-center text-xs text-slate-500 dark:border-slate-800/80">
      Loading React Lab module...
    </div>
  );
}

export function AppRoutes() {
  return (
    <ErrorBoundary fallbackTitle="Navigation View Error">
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="syllabus" element={<SyllabusPage />} />
            <Route path="learn/:module/:concept" element={<ConceptLessonPage />} />
            <Route path="playground" element={<PlaygroundCatalogPage />} />
            <Route path="playground/:id" element={<PlaygroundDetailPage />} />
            <Route path="errors" element={<ErrorsCatalogPage />} />
            <Route path="errors/:id" element={<ErrorDetailPage />} />
            <Route path="architecture" element={<ArchitecturePage />} />
            <Route path="decisions" element={<DecisionsPage />} />
            <Route path="technologies" element={<TechnologiesPage />} />
            <Route path="quiz" element={<QuizPage />} />
            <Route path="bookmarks" element={<BookmarksPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <SearchProvider>
          <AppRoutes />
        </SearchProvider>
      </ProgressProvider>
    </MotionConfig>
  );
}
