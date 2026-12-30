import { Link } from 'react-router';
import { Bookmark, Trash2 } from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { getLessonById, getLessonRoutePath } from '@/data/lessons';
import { getErrorById } from '@/data/errors';

export function BookmarksPage() {
  const { progress, toggleBookmark } = useProgress();

  const items = progress.bookmarks
    .map((key) => {
      if (key.startsWith('lesson:')) {
        const lesson = getLessonById(key.replace('lesson:', ''));
        return lesson
          ? {
              key,
              kind: 'Lesson',
              title: lesson.title,
              subtitle: `Module ${lesson.moduleNumber} · ${lesson.difficulty}`,
              to: getLessonRoutePath(lesson),
            }
          : null;
      }
      if (key.startsWith('error:')) {
        const err = getErrorById(key.replace('error:', ''));
        return err
          ? {
              key,
              kind: 'Error Lab',
              title: err.title,
              subtitle: `${err.category} · ${err.classification}`,
              to: `/errors/${err.id}`,
            }
          : null;
      }
      return null;
    })
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Bookmark className="h-6 w-6 text-cyan-500" />
          Saved Bookmarks ({items.length})
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Quick access to lessons and Error Lab debugging scenarios you bookmarked locally.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
            No bookmarks saved yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Click &quot;Bookmark&quot; on any Concept Lesson or Error Lab scenario to pin it here.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <Link to="/syllabus" className="rounded-lg bg-cyan-600 px-3.5 py-2 text-xs font-semibold text-white">
              Browse Syllabus
            </Link>
            <Link
              to="/errors"
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold dark:border-slate-700"
            >
              Browse Error Lab
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <Link to={item.to} className="min-w-0 flex-1">
                <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                  {item.kind}
                </span>
                <h2 className="mt-1 truncate text-sm font-bold hover:text-cyan-600 dark:hover:text-cyan-400">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-500">{item.subtitle}</p>
              </Link>
              <button
                type="button"
                aria-label={`Remove bookmark ${item.title}`}
                onClick={() => toggleBookmark(item.key)}
                className="rounded-lg p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
