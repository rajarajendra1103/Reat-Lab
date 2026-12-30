import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  AlertOctagon,
  BookOpen,
  Cpu,
  FolderGit2,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useSearchModal } from '@/context/SearchContext';
import { searchCatalog } from '@/utilities/searchIndex';
import type { SearchDocument, SearchItemKind } from '@/types';

const FILTER_TABS: { id: SearchItemKind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'concept', label: 'Concepts' },
  { id: 'hook', label: 'Hooks' },
  { id: 'error', label: 'Errors' },
  { id: 'playground', label: 'Playgrounds' },
  { id: 'technology', label: 'Technologies' },
  { id: 'module', label: 'Modules' },
];

function highlightText(text: string, query: string) {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const tokens = trimmed
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (tokens.length === 0) return text;

  const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <mark
        key={idx}
        className="rounded bg-cyan-500/20 px-0.5 text-cyan-700 dark:bg-cyan-400/20 dark:text-cyan-300"
      >
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

function getKindIcon(kind: SearchItemKind) {
  switch (kind) {
    case 'error':
      return <AlertOctagon className="h-4 w-4 text-rose-500" />;
    case 'hook':
      return <Sparkles className="h-4 w-4 text-sky-500" />;
    case 'playground':
      return <PlayCircle className="h-4 w-4 text-emerald-500" />;
    case 'technology':
      return <Cpu className="h-4 w-4 text-amber-500" />;
    case 'module':
      return <FolderGit2 className="h-4 w-4 text-cyan-500" />;
    default:
      return <BookOpen className="h-4 w-4 text-cyan-500" />;
  }
}

export function GlobalSearchModal() {
  const { isOpen, closeSearch } = useSearchModal();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchItemKind | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchCatalog(query, category, 30), [query, category]);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
      setCategory('all');
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, category]);

  if (!isOpen) return null;

  const selectDoc = (doc: SearchDocument) => {
    closeSearch();
    navigate(doc.path);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length === 0 ? 0 : (prev - 1 + results.length) % results.length
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      selectDoc(results[activeIndex]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global offline search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={closeSearch}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search concepts, hooks, error messages, solutions, playgrounds..."
            aria-label="Search React Lab"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-950/60">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                category === tab.id
                  ? 'bg-cyan-600 text-white dark:bg-cyan-500 dark:text-slate-950'
                  : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Try synonyms like &ldquo;loop&rdquo;, &ldquo;cors&rdquo;, &ldquo;hydration&rdquo;,
                &ldquo;useEffect&rdquo;, or switch category filters.
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Search results" className="space-y-1">
              {results.map((doc, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => selectDoc(doc)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isActive
                          ? 'bg-cyan-50 ring-1 ring-cyan-500/40 dark:bg-cyan-950/50 dark:ring-cyan-400/40'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">{getKindIcon(doc.kind)}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                            {highlightText(doc.title, query)}
                          </span>
                          <span className="shrink-0 rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {doc.kind}
                          </span>
                        </div>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {highlightText(doc.subtitle, query)}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-300">
                          {highlightText(doc.body, query)}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <span>Use ↑ ↓ arrows and Enter to navigate</span>
          <span>Offline indexed · {results.length} shown</span>
        </div>
      </motion.div>
    </div>
  );
}
