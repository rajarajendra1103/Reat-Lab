import { Link, useParams } from 'react-router';
import { getLessonByPathParams } from '@/data/lessons';
import { LessonView } from '@/lessons/LessonView';

export function ConceptLessonPage() {
  const { module, concept } = useParams<{ module: string; concept: string }>();
  const lesson = module && concept ? getLessonByPathParams(module, concept) : undefined;

  if (!lesson) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold">Lesson Not Found</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          We couldn&apos;t find a concept matching <code>/learn/{module}/{concept}</code>.
        </p>
        <Link
          to="/syllabus"
          className="mt-4 inline-block rounded-lg bg-cyan-600 px-4 py-2 text-xs font-semibold text-white"
        >
          Browse All 32 Modules
        </Link>
      </div>
    );
  }

  return <LessonView lesson={lesson} />;
}
