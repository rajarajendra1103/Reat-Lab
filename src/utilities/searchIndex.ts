import type { SearchDocument, SearchItemKind } from '@/types';
import { SYLLABUS_MODULES } from '@/data/syllabus';
import { ALL_LESSONS, getLessonRoutePath } from '@/data/lessons';
import { SIMULATIONS } from '@/data/simulations';
import { ALL_ERRORS } from '@/data/errors';
import { TECHNOLOGY_COMPARISONS } from '@/data/technologies';

const SYNONYMS: Record<string, string[]> = {
  loop: ['rerender', 're-render', 'infinite', 'maximum update depth', 'too many'],
  infinite: ['loop', 'maximum update depth', 'too many re-renders'],
  ajax: ['fetch', 'axios', 'api', 'http', 'network'],
  http: ['fetch', 'axios', 'status', 'cors', 'rest'],
  perf: ['performance', 'memo', 'lazy', 'virtualization', 'suspense', 'compiler'],
  speed: ['performance', 'memo', 'lazy', 'virtualization'],
  nav: ['routing', 'routes', 'outlet', 'link', '404'],
  url: ['routing', 'params', 'query', 'searchparams', '404'],
  auth: ['security', 'protected', 'authorization', 'authentication', 'xss'],
  persist: ['storage', 'localstorage', 'sessionstorage', 'indexeddb'],
  save: ['storage', 'localstorage', 'form', 'submit'],
  style: ['css', 'tailwind', 'modules', 'responsive', 'overflow'],
  mobile: ['responsive', 'overflow', 'breakpoint', 'accessibility'],
  a11y: ['accessibility', 'useid', 'aria', 'keyboard'],
  crash: ['error', 'boundary', 'undefined', 'fallback'],
  blank: ['error boundary', 'base path', '404', 'hydration'],
  hook: ['usestate', 'useeffect', 'useref', 'usecontext', 'usereducer', 'usememo', 'usecallback', 'useid'],
  rsc: ['server components', 'streaming', 'use client', 'ssr'],
};

let cachedDocuments: SearchDocument[] | null = null;

export function getSearchDocuments(): SearchDocument[] {
  if (cachedDocuments) return cachedDocuments;

  const docs: SearchDocument[] = [];

  for (const mod of SYLLABUS_MODULES) {
    const firstConceptId = mod.conceptIds[0];
    const firstLesson = ALL_LESSONS.find((l) => l.id === firstConceptId);
    docs.push({
      id: `mod-${mod.id}`,
      kind: 'module',
      title: `Module ${mod.number}: ${mod.title}`,
      subtitle: mod.levelTitle,
      path: firstLesson ? getLessonRoutePath(firstLesson) : '/syllabus',
      keywords: [mod.title, mod.levelTitle, ...mod.topics],
      body: `${mod.summary} ${mod.topics.join(' ')}`,
    });
  }

  for (const lesson of ALL_LESSONS) {
    const isHookLesson = lesson.moduleNumber >= 9 && lesson.moduleNumber <= 13;
    docs.push({
      id: `lesson-${lesson.id}`,
      kind: isHookLesson ? 'hook' : 'concept',
      title: lesson.title,
      subtitle: `Module ${lesson.moduleNumber} · ${lesson.difficulty}`,
      path: getLessonRoutePath(lesson),
      keywords: [
        lesson.title,
        lesson.slug,
        ...lesson.commonMistakes,
        ...lesson.solutions,
      ],
      body: `${lesson.definition} ${lesson.whyItExists} ${lesson.solutions.join(' ')}`,
    });
  }

  for (const sim of SIMULATIONS) {
    docs.push({
      id: `sim-${sim.id}`,
      kind: sim.category === 'Hooks & APIs' ? 'hook' : 'playground',
      title: sim.title,
      subtitle: `${sim.category} Playground · Module ${sim.moduleNumber}`,
      path: `/playground/${sim.id}`,
      keywords: [sim.title, sim.category, sim.id],
      body: sim.shortDescription,
    });
  }

  for (const err of ALL_ERRORS) {
    docs.push({
      id: `err-${err.id}`,
      kind: 'error',
      title: err.title,
      subtitle: `${err.category} · ${err.classification} (${err.severity})`,
      path: `/errors/${err.id}`,
      keywords: [err.title, err.category, err.errorMessage, err.classification],
      body: `${err.errorMessage} ${err.symptom} ${err.rootCause} ${err.solution}`,
    });
  }

  for (const tech of TECHNOLOGY_COMPARISONS) {
    docs.push({
      id: `tech-${tech.id}`,
      kind: 'technology',
      title: tech.title,
      subtitle: `Technology Guide · ${tech.category}`,
      path: `/technologies?compare=${tech.id}`,
      keywords: [tech.title, tech.category, ...tech.options.map((o) => o.name)],
      body: `${tech.summaryRule} ${tech.options.map((o) => `${o.name} ${o.tagline}`).join(' ')}`,
    });
  }

  cachedDocuments = docs;
  return docs;
}

export function expandQueryTerms(query: string): string[] {
  const tokens = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const expanded = new Set<string>(tokens);
  for (const token of tokens) {
    const syns = SYNONYMS[token];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

export function searchCatalog(
  query: string,
  categoryFilter: SearchItemKind | 'all' = 'all',
  limit = 40
): SearchDocument[] {
  const docs = getSearchDocuments();
  const filtered =
    categoryFilter === 'all' ? docs : docs.filter((d) => d.kind === categoryFilter);

  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return filtered.slice(0, limit);
  }

  const rawTokens = trimmed.split(/\s+/).filter(Boolean);
  const expandedTerms = expandQueryTerms(trimmed);

  const scored: { doc: SearchDocument; score: number }[] = [];

  for (const doc of filtered) {
    const titleLower = doc.title.toLowerCase();
    const subtitleLower = doc.subtitle.toLowerCase();
    const keywordsLower = doc.keywords.join(' ').toLowerCase();
    const bodyLower = doc.body.toLowerCase();

    let score = 0;

    if (titleLower.includes(trimmed)) score += 120;
    if (keywordsLower.includes(trimmed)) score += 60;
    if (bodyLower.includes(trimmed)) score += 25;

    let rawHits = 0;
    for (const token of rawTokens) {
      let hit = false;
      if (titleLower.includes(token)) {
        score += 45;
        hit = true;
      }
      if (subtitleLower.includes(token)) {
        score += 20;
        hit = true;
      }
      if (keywordsLower.includes(token)) {
        score += 25;
        hit = true;
      }
      if (bodyLower.includes(token)) {
        score += 10;
        hit = true;
      }
      if (hit) rawHits += 1;
    }

    let synHits = 0;
    for (const term of expandedTerms) {
      if (titleLower.includes(term) || keywordsLower.includes(term) || bodyLower.includes(term)) {
        score += 8;
        synHits += 1;
      }
    }

    if (rawHits === rawTokens.length || (rawTokens.length === 1 && synHits > 0)) {
      scored.push({ doc, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  return scored.slice(0, limit).map((item) => item.doc);
}
