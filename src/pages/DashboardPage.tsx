import { Link } from 'react-router';
import { motion } from 'motion/react';
import {
  AlertOctagon,
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Cpu,
  GitBranch,
  HelpCircle,
  Layers,
  PlayCircle,
  Search,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { useSearchModal } from '@/context/SearchContext';
import { ALL_LESSONS, getLessonById, getLessonRoutePath } from '@/data/lessons';
import { SYLLABUS_MODULES, LEVEL_METADATA } from '@/data/syllabus';
import { ALL_ERRORS, getErrorById } from '@/data/errors';
import { SIMULATIONS } from '@/data/simulations';
import { ALL_QUIZZES } from '@/data/quizzes';

export function DashboardPage() {
  const { progress } = useProgress();
  const { openSearch } = useSearchModal();

  const firstLesson = ALL_LESSONS[0];
  const continuePath = progress.lastOpenedLesson ?? getLessonRoutePath(firstLesson);
  const completedCount = progress.completedLessons.length;
  const pct = Math.round((completedCount / ALL_LESSONS.length) * 100);
  const quizAnswered = Object.keys(progress.quizResults).length;
  const quizCorrect = Object.values(progress.quizResults).filter((r) => r.correct).length;

  const bookmarkedItems = progress.bookmarks
    .map((key) => {
      if (key.startsWith('lesson:')) {
        const l = getLessonById(key.replace('lesson:', ''));
        return l ? { key, title: l.title, kind: 'Lesson', to: getLessonRoutePath(l) } : null;
      }
      if (key.startsWith('error:')) {
        const e = getErrorById(key.replace('error:', ''));
        return e ? { key, title: e.title, kind: 'Error', to: `/errors/${e.id}` } : null;
      }
      return null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="space-y-6">
      {/* Compact Header & Continue Learning */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lab-surface flex flex-col justify-between rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80 lg:col-span-8">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-semibold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                100% Frontend Offline SPA
              </span>
              <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">
                Plain English · Zero Mandatory Coding
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">React Lab</h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Beginner-friendly, plain-English visual React guide for vibe coders: explore all 32 modules, {SIMULATIONS.length} interactive playgrounds, 68 Error Lab debugging scenarios, architecture blueprints, and 224 practice questions.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              to={continuePath}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-cyan-500/20 transition hover:brightness-110"
            >
              {progress.lastOpenedLesson ? 'Continue Learning' : 'Start Module 1'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/errors"
              className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-300"
            >
              <AlertOctagon className="h-4 w-4" />
              Open Error Lab ({ALL_ERRORS.length})
            </Link>
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-500 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200"
            >
              <Search className="h-3.5 w-3.5" />
              Search (Ctrl+K)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-4">
          {[
            {
              label: 'Lessons Complete',
              val: `${pct}%`,
              sub: `${completedCount} / ${ALL_LESSONS.length} lessons`,
              cls: 'text-cyan-600 dark:text-cyan-400',
            },
            {
              label: 'Errors Mastered',
              val: String(progress.understoodErrors.length),
              sub: `of ${ALL_ERRORS.length} scenarios`,
              cls: 'text-rose-600 dark:text-rose-400',
            },
            {
              label: 'Labs Explored',
              val: String(progress.completedSimulations.length),
              sub: `of ${SIMULATIONS.length} playgrounds`,
              cls: 'text-emerald-600 dark:text-emerald-400',
            },
            {
              label: 'Quiz Accuracy',
              val: quizAnswered > 0 ? `${Math.round((quizCorrect / quizAnswered) * 100)}%` : '—',
              sub: `${quizAnswered} / ${ALL_QUIZZES.length} answered`,
              cls: 'text-amber-600 dark:text-amber-400',
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.04 }}
              className="lab-surface rounded-2xl border border-slate-200/80 p-4 dark:border-slate-800/80"
            >
              <div className="text-xs text-slate-500">{stat.label}</div>
              <div className={`mt-1 font-mono text-2xl font-bold tabular-nums ${stat.cls}`}>
                {stat.val}
              </div>
              <div className="text-[11px] text-slate-500">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Lab Launchers */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            to: '/syllabus',
            title: '32-Module Syllabus',
            desc: 'Structured 5-level curriculum from JSX & Hooks to Production Deployment.',
            icon: BookOpen,
            accent: 'text-cyan-500',
          },
          {
            to: '/playground',
            title: 'Visual Playgrounds & Hooks Lab',
            desc: `${SIMULATIONS.length} live interactive demos for Foundations, all 20 Hooks/APIs, App Dev, and Performance.`,
            icon: PlayCircle,
            accent: 'text-emerald-500',
          },
          {
            to: '/errors',
            title: 'Interactive Error Laboratory',
            desc: `${ALL_ERRORS.length} scenarios with simulated browser console, safe loop reproduction, and root-cause triage.`,
            icon: AlertOctagon,
            accent: 'text-rose-500',
          },
          {
            to: '/architecture',
            title: 'Architecture & Folder Lab',
            desc: '22-node project file tree explorer + 7 interactive React Flow system blueprints.',
            icon: Layers,
            accent: 'text-sky-500',
          },
          {
            to: '/decisions',
            title: 'Rule-Based Decision Lab',
            desc: 'Select project requirements to get deterministic stack choices without AI guesswork.',
            icon: GitBranch,
            accent: 'text-amber-500',
          },
          {
            to: '/technologies',
            title: 'Technology Guide & Comparisons',
            desc: '10 side-by-side comparisons: Vite vs Next.js, Context vs Zustand, Fetch vs Axios, and more.',
            icon: Cpu,
            accent: 'text-violet-500',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.to}
              to={card.to}
              className="lab-surface group rounded-2xl border border-slate-200/80 p-4 transition duration-150 hover:-translate-y-0.5 hover:border-cyan-500/60 dark:border-slate-800/80"
            >
              <div className="flex items-center justify-between">
                <Icon className={`h-5 w-5 ${card.accent}`} />
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-500" />
              </div>
              <h2 className="mt-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                {card.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {card.desc}
              </p>
            </Link>
          );
        })}
      </div>

      {/* 5-Level Syllabus Progress + Recent & Bookmarks */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lab-surface rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">5-Level Curriculum Progress</h2>
            <Link to="/progress" className="text-xs font-medium text-cyan-600 hover:underline dark:text-cyan-400">
              Detailed Breakdown →
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {([1, 2, 3, 4, 5] as const).map((lvl) => {
              const mods = SYLLABUS_MODULES.filter((m) => m.level === lvl);
              const lessonIds = mods.flatMap((m) => m.conceptIds);
              const done = lessonIds.filter((id) => progress.completedLessons.includes(id)).length;
              const lvlPct = lessonIds.length > 0 ? Math.round((done / lessonIds.length) * 100) : 0;
              return (
                <div key={lvl} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {LEVEL_METADATA[lvl].title}
                    </span>
                    <span className="font-mono tabular-nums text-slate-500">
                      {done}/{lessonIds.length} ({lvlPct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 transition-all duration-300"
                      style={{ width: `${lvlPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="lab-surface rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <Clock className="h-4 w-4 text-cyan-500" />
              Recently Visited Lessons
            </h2>
            {progress.recentLessons.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Open any lesson from the Syllabus to build your recent history.
              </p>
            ) : (
              <ul className="mt-2.5 space-y-1.5">
                {progress.recentLessons.slice(0, 4).map((r) => (
                  <li key={r.path}>
                    <Link
                      to={r.path}
                      className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <span className="truncate font-medium">{r.title}</span>
                      <span className="font-mono text-[11px] text-slate-500">M{r.moduleNumber}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lab-surface rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <Bookmark className="h-4 w-4 text-cyan-500" />
                Saved Bookmarks ({bookmarkedItems.length})
              </h2>
              <Link to="/bookmarks" className="text-xs font-medium text-cyan-600 hover:underline dark:text-cyan-400">
                View All →
              </Link>
            </div>
            {bookmarkedItems.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Bookmark tricky lessons or Error Lab bugs for instant review.
              </p>
            ) : (
              <ul className="mt-2.5 space-y-1.5">
                {bookmarkedItems.slice(0, 3).map((b) => (
                  <li key={b.key}>
                    <Link
                      to={b.to}
                      className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <span className="truncate font-medium">{b.title}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] dark:bg-slate-800">
                        {b.kind}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Quiz CTA Strip */}
      <div className="lab-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-sky-500/5 p-5">
        <div className="flex items-center gap-3">
          <HelpCircle className="h-6 w-6 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <div>
            <h2 className="text-sm font-bold">Ready to test your understanding?</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Practice {ALL_QUIZZES.length} scenario, error-diagnosis, hook-selection, and architecture questions.
            </p>
          </div>
        </div>
        <Link
          to="/quiz"
          className="rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:brightness-110"
        >
          Launch Quiz Engine
        </Link>
      </div>
    </div>
  );
}
