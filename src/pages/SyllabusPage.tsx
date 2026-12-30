import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { BookOpen, CheckCircle2, Search } from 'lucide-react';
import { LEVEL_METADATA, SYLLABUS_MODULES } from '@/data/syllabus';
import { getLessonById, getLessonRoutePath } from '@/data/lessons';
import { useProgress } from '@/context/ProgressContext';

export function SyllabusPage() {
  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');
  const { progress } = useProgress();

  const levels = [1, 2, 3, 4, 5] as const;

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SYLLABUS_MODULES.filter((mod) => {
      if (levelFilter !== 'all' && mod.level !== levelFilter) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.summary.toLowerCase().includes(q) ||
        mod.topics.some((t) => t.toLowerCase().includes(q)) ||
        String(mod.number) === q
      );
    });
  }, [levelFilter, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold">
            <BookOpen className="h-6 w-6 text-cyan-500" />
            Complete 32-Module Syllabus
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            5 progressive levels covering React fundamentals, all hooks, application engineering, architecture, and practical vibe coding.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter modules or topics..."
            aria-label="Filter syllabus modules"
            className="w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 pl-9 pr-3 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      {/* Level Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setLevelFilter('all')}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
            levelFilter === 'all'
              ? 'bg-cyan-600 text-white'
              : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          All Levels (32 Modules)
        </button>
        {levels.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              levelFilter === lvl
                ? 'bg-cyan-600 text-white'
                : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
            }`}
          >
            Level {lvl}
          </button>
        ))}
      </div>

      {levels
        .filter((lvl) => levelFilter === 'all' || levelFilter === lvl)
        .map((lvl) => {
          const mods = filteredModules.filter((m) => m.level === lvl);
          if (mods.length === 0) return null;

          return (
            <section key={lvl} className="space-y-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {LEVEL_METADATA[lvl].title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {LEVEL_METADATA[lvl].subtitle}
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {mods.map((mod) => {
                  const lessons = mod.conceptIds
                    .map((id) => getLessonById(id))
                    .filter((l): l is NonNullable<typeof l> => Boolean(l));
                  const doneCount = lessons.filter((l) =>
                    progress.completedLessons.includes(l.id)
                  ).length;

                  return (
                    <div
                      key={mod.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
                            Module {mod.number}
                          </span>
                          <span className="text-xs text-slate-500">
                            {doneCount}/{lessons.length} complete
                          </span>
                        </div>
                        <h3 className="mt-1 text-base font-bold">{mod.title}</h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          {mod.summary}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {mod.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 dark:border-slate-800">
                        {lessons.map((lesson) => {
                          const done = progress.completedLessons.includes(lesson.id);
                          return (
                            <Link
                              key={lesson.id}
                              to={getLessonRoutePath(lesson)}
                              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 transition hover:bg-cyan-500/10 hover:text-cyan-700 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:text-cyan-300"
                            >
                              <span>{lesson.title}</span>
                              {done ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                              ) : (
                                <span className="text-[11px] text-cyan-600 dark:text-cyan-400">
                                  Open →
                                </span>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
    </div>
  );
}
