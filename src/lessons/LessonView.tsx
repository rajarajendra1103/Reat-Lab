import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Lightbulb,
  PlayCircle,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ConceptLesson } from '@/types';
import { ALL_LESSONS, getAdjacentLessons, getLessonById, getLessonRoutePath } from '@/data/lessons';
import { getModuleByNumber } from '@/data/syllabus';
import { SIMULATIONS, getSimulationById } from '@/data/simulations';
import { getErrorById } from '@/data/errors';
import { useProgress } from '@/context/ProgressContext';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { CollapsibleCodeBlock } from '@/components/CollapsibleCodeBlock';
import { SimulationRenderer } from '@/simulations/SimulationRegistry';

export function LessonView({ lesson }: { lesson: ConceptLesson }) {
  const {
    progress,
    toggleLessonComplete,
    toggleBookmark,
    isBookmarked,
    recordLessonVisit,
  } = useProgress();

  // 0 = What It Is, 1 = Why It Matters, 2 = How It Works Behind the Scenes
  const [lessonStep, setLessonStep] = useState<0 | 1 | 2>(0);
  const [activeLab, setActiveLab] = useState(lesson.simulatorId);

  const navigate = useNavigate();
  const mod = getModuleByNumber(lesson.moduleNumber);
  const { prev, next } = getAdjacentLessons(lesson.id);
  const simulator = getSimulationById(activeLab)!;
  const lessonPath = getLessonRoutePath(lesson);
  const labs = SIMULATIONS.filter(lab => lab.id === lesson.simulatorId ||
    lab.relatedConceptPaths.some(link => link.path === lessonPath));
  const isCompleted = progress.completedLessons.includes(lesson.id);
  const bookmarked = isBookmarked(`lesson:${lesson.id}`);

  useEffect(() => {
    setLessonStep(0);

    recordLessonVisit({
      path: lessonPath,
      title: lesson.title,
      moduleNumber: lesson.moduleNumber,
    });
  }, [lesson.id, lesson.title, lesson.moduleNumber, lessonPath, recordLessonVisit]);

  const explanationSteps = useMemo(
    () => [
      {
        key: 'what',
        shortLabel: '1. What It Is',
        heading: 'What It Is (In Simple Words)',
        body: lesson.definition,
      },
      {
        key: 'why',
        shortLabel: '2. Why It Matters',
        heading: 'Why It Matters',
        body: lesson.whyItExists,
      },
      {
        key: 'how',
        shortLabel: '3. How It Works',
        heading: 'How It Works Behind the Scenes',
        body: lesson.internalWorking,
      },
    ],
    [lesson.definition, lesson.whyItExists, lesson.internalWorking]
  );

  const currentStep = explanationSteps[lessonStep];

  return (
    <article className="lesson-flow space-y-5">
      <nav aria-label="Browse lessons" className="flex items-center gap-2">
        <Link className="lab-choice" to={prev ? getLessonRoutePath(prev) : '/syllabus'} aria-label={prev ? 'Previous lesson' : 'Syllabus'}>
          <ArrowLeft size={16}/><span className="hidden sm:inline">{prev ? 'Previous' : 'Syllabus'}</span>
        </Link>
        <div className="relative min-w-0 flex-1">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-sm font-semibold">
            Lesson {ALL_LESSONS.indexOf(lesson) + 1} of {ALL_LESSONS.length} <ChevronDown size={16}/>
          </span>
          <select aria-label="Jump to lesson" className="block h-10 w-full cursor-pointer appearance-none rounded-xl border border-slate-300 text-transparent dark:border-slate-700 [&_option]:bg-white [&_option]:text-slate-900 dark:[&_option]:bg-slate-900 dark:[&_option]:text-slate-100"
          value={lessonPath} onChange={event => navigate(event.target.value)}>
          {ALL_LESSONS.map((item, i) => <option key={item.id} value={getLessonRoutePath(item)}>
            {i + 1} / {ALL_LESSONS.length} · {item.title}
          </option>)}
          </select>
        </div>
        <Link className="lab-action" to={next ? getLessonRoutePath(next) : '/quiz'} aria-label={next ? 'Next lesson' : 'Quiz'}>
          <span className="hidden sm:inline">{next ? 'Next' : 'Quiz'}</span><ArrowRight size={16}/>
        </Link>
      </nav>
      <div className="lesson-intro lab-surface rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 basis-80 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-cyan-500/15 px-2 py-0.5 font-semibold text-cyan-700 dark:bg-cyan-400/15 dark:text-cyan-300">
                Module {lesson.moduleNumber}: {mod?.title}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {lesson.difficulty}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {lesson.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark(`lesson:${lesson.id}`)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                bookmarked
                  ? 'border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                  : 'border-slate-200 text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:text-slate-200'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => toggleLessonComplete(lesson.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                isCompleted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white hover:brightness-110'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isCompleted ? 'Completed' : 'Mark Lesson Complete'}
            </button>
          </div>
        </div>
      </div>


      <div className="grid items-start gap-5 xl:grid-cols-12">

        <section
          id="playground" aria-label="Interactive playground and visual demo"
          className="lesson-studio min-w-0 xl:col-span-8"
        >
          <div className="studio-bar">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <PlayCircle className="size-5 shrink-0 text-teal-300" />
              Interactive Playground: {simulator.title}
            </h2>
            <Link to={`/playground/${simulator.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-teal-200 hover:underline">
              Open full lab <ExternalLink size={14}/>
            </Link>
          </div>
          {labs.length > 1 && (
            <div role="group" aria-label="Choose a playground" className="flex flex-wrap gap-2 px-4 pt-4">
              {labs.map(lab => <button key={lab.id} className="lab-choice" aria-pressed={activeLab === lab.id}
                onClick={() => setActiveLab(lab.id)}>{lab.title}</button>)}
            </div>
          )}
          <SimulationRenderer key={activeLab} meta={simulator} />
        </section>


        <section
          id="guide" aria-label="Stepped lesson explanation"
          className="lab-surface flex flex-col justify-between rounded-2xl border border-slate-200/80 p-5 dark:border-slate-800/80 min-w-0 order-first xl:order-last xl:sticky xl:top-20 xl:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <BookOpen className="h-4 w-4 text-cyan-500" />
                Lesson Guide
              </h2>
              <span className="font-mono text-xs text-slate-500">
                Step {lessonStep + 1} of 3
              </span>
            </div>

            {/* Step Selector Pills */}
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {explanationSteps.map((st, idx) => (
                <button
                  key={st.key}
                  aria-pressed={lessonStep === idx}
                  type="button"
                  onClick={() => setLessonStep(idx as 0 | 1 | 2)}
                  className={`rounded-lg px-1 py-2 text-xs font-semibold transition ${
                    lessonStep === idx
                      ? 'bg-gradient-to-r from-cyan-600 to-sky-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {st.shortLabel}
                </button>
              ))}
            </div>

            {/* Animated Active Step Content */}
            <div className="mt-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.key}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/70"
                >
                  <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-slate-100">
                    {currentStep.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {currentStep.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Step Next / Back Controls */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
            <button
              type="button"
              disabled={lessonStep === 0}
              onClick={() => setLessonStep((s) => Math.max(0, s - 1) as 0 | 1 | 2)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            {lessonStep < 2 ? (
              <button
                type="button"
                onClick={() => setLessonStep((s) => Math.min(2, s + 1) as 0 | 1 | 2)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 px-4 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:brightness-110"
              >
                {lessonStep === 0 ? 'Next: Why It Matters' : 'Next: How It Works Behind the Scenes'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                End of guide
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
            <a href="#playground" className="hover:underline">Try the lab</a>
            <a href="#help" className="hover:underline">Mistakes and fixes</a>
          </div>
        </section>
      </div>

      <section className="lab-surface rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
        <h2 className="flex items-center gap-2 font-bold"><Lightbulb size={18} className="text-teal-600 dark:text-teal-300"/>When to use it</h2>
        <div className="mt-3 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            {lesson.whereToUse.map(item => <p key={item}>{item}</p>)}
            <details className="mt-2"><summary>See an example</summary>
            {lesson.practicalScenarios.map(sc => <p key={sc.title} className="mt-2 text-slate-600 dark:text-slate-300"><strong>{sc.title}. </strong>{sc.description}</p>)}
            </details>
          </div>
          <div>
            <h3 className="mb-1 font-semibold">When to skip it</h3>
            {lesson.whereNotToUse.map(item => <p key={item}>{item}</p>)}
          </div>
        </div>
      </section>

      <section id="help" aria-label="Mistakes and fixes" className="lab-surface rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
        <div className="grid gap-5 text-sm md:grid-cols-2">
          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <AlertOctagon size={18} className="shrink-0 text-rose-500"/>Common Beginner Mistakes &amp; Errors
            </h2>
            <ul className="list-disc space-y-1 pl-5 marker:text-rose-500">
              {lesson.commonMistakes.map(item => <li key={item}>{item}</li>)}
            </ul>
            <details><summary>Why this happens</summary>
            {lesson.rootCauseExplanations.map(item => <p className="text-slate-600 dark:text-slate-300" key={item}>{item}</p>)}
            </details>
            {lesson.relatedErrors.length > 0 && <details>
              <summary>Try these errors in the Error Lab</summary>
              {lesson.relatedErrors.map(id => {
                const error = getErrorById(id);
                return error && <Link key={id} to={`/errors/${id}`} className="mt-2 block text-cyan-700 hover:underline dark:text-cyan-300">{error.title} →</Link>;
              })}
            </details>}
          </div>
          <div className="space-y-3">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Wrench size={18} className="shrink-0 text-teal-600 dark:text-teal-300"/>How to Debug, Fix &amp; Prompt AI Tools
            </h2>
            <ul className="list-disc space-y-1 pl-5 marker:text-teal-500">
              {[...lesson.solutions, ...lesson.bestPractices].map(item => <li key={item}>{item}</li>)}
            </ul>
            {lesson.aiPrompts.map(p => <details key={p.label} className="rounded-xl bg-cyan-500/10 p-3">
              <summary><Sparkles size={14} className="mr-1 inline"/>AI prompt · {p.label}</summary>
              <p className="my-3">{p.prompt}</p>
              <CopyPromptButton text={p.prompt}/>
            </details>)}
          </div>
        </div>

        {lesson.optionalCodeExamples.length > 0 && (
          <div className="mt-4 space-y-2">
            {lesson.optionalCodeExamples.map((ex, i) => (
              <CollapsibleCodeBlock key={i} example={ex} />
            ))}
          </div>
        )}

        <details className="mt-4 border-t border-slate-300/40 pt-4">
          <summary>Related lessons and reading</summary>
          <div className="mt-3 flex flex-wrap gap-2 text-sm">{lesson.prerequisites.map(id => {
            const pre = getLessonById(id);
            return pre && <Link className="text-cyan-700 hover:underline dark:text-cyan-300" key={id} to={getLessonRoutePath(pre)}>Read first · {pre.title}</Link>;
          })}</div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-xs dark:border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-500">Official React Docs:</span>
            {lesson.officialDocs.map((doc) => (
              <a
                key={doc.url}
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-cyan-600 hover:underline dark:text-cyan-400"
              >
                {doc.title}
                <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-500">Next Concepts to Explore:</span>
            {lesson.relatedConcepts.map((rcId) => {
              const rc = getLessonById(rcId);
              return rc ? (
                <Link
                  key={rc.id}
                  to={getLessonRoutePath(rc)}
                  className="rounded bg-slate-100 px-2 py-0.5 font-medium text-slate-700 hover:text-cyan-600 dark:bg-slate-800 dark:text-slate-200"
                >
                  {rc.title}
                </Link>
              ) : null;
            })}
          </div>
        </div>
        </details>
      </section>

      {/* Prev / Next Lesson Navigation */}
      <nav
        aria-label="Lesson navigation"
        className="lab-surface flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 p-4 dark:border-slate-800/80"
      >
        {prev ? (
          <Link
            to={getLessonRoutePath(prev)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              Previous: <strong>{prev.title}</strong>
            </span>
          </Link>
        ) : (
          <Link to="/syllabus" className="text-sm font-medium">All lessons</Link>
        )}

        {next ? (
          <Link
            to={getLessonRoutePath(next)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-sky-600 px-3.5 py-2 text-xs font-medium text-white shadow-xs transition hover:brightness-110"
          >
            <span>
              Next Lesson: <strong>{next.title}</strong>
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white"
          >
            Finish with Quiz Engine →
          </Link>
        )}
      </nav>
    </article>
  );
}
