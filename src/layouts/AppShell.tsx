import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertOctagon,
  Atom,
  BarChart3,
  Bookmark,
  BookOpen,
  ChevronRight,
  Cpu,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PlayCircle,
  Search,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useProgress } from '@/context/ProgressContext';
import { useSearchModal } from '@/context/SearchContext';
import { ALL_LESSONS } from '@/data/lessons';
import { SYLLABUS_MODULES } from '@/data/syllabus';
import { GlobalSearchModal } from '@/components/GlobalSearchModal';

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
}

const PRIMARY_NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: Home, end: true },
  { to: '/syllabus', label: 'Syllabus (32)', icon: BookOpen },
  { to: '/playground', label: 'Playgrounds', icon: PlayCircle },
  { to: '/errors', label: 'Error Lab (68)', icon: AlertOctagon },
  { to: '/architecture', label: 'Architecture Lab', icon: Layers },
  { to: '/decisions', label: 'Decision Lab', icon: GitBranch },
  { to: '/technologies', label: 'Tech Guide', icon: Cpu },
  { to: '/quiz', label: 'Quiz Engine', icon: HelpCircle },
];

const SECONDARY_NAV: NavItem[] = [
  { to: '/bookmarks', label: 'Bookmarks', icon: Bookmark },
  { to: '/progress', label: 'Progress', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function AppShell() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme, progress } = useProgress();
  const { openSearch } = useSearchModal();
  const location = useLocation();
  useEffect(() => { document.documentElement.scrollTop = 0; }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const close = () => setMobileMenuOpen(false);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    desktop.addEventListener('change', close);
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = overflow;
      desktop.removeEventListener('change', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const completionPct = useMemo(() => {
    if (ALL_LESSONS.length === 0) return 0;
    return Math.round((progress.completedLessons.length / ALL_LESSONS.length) * 100);
  }, [progress.completedLessons.length]);

  const breadcrumbs = useMemo(() => {
    const segments = location.pathname.split('/').filter(Boolean);
    const items: { label: string; to: string }[] = [{ label: 'Dashboard', to: '/' }];
    if (segments.length === 0) return items;

    if (segments[0] === 'learn') {
      items.push({ label: 'Syllabus', to: '/syllabus' });
      if (segments[1]) {
        const mod = SYLLABUS_MODULES.find((m) => m.slug === segments[1]);
        items.push({
          label: mod ? `${mod.number}. ${mod.title}` : segments[1],
          to: '/syllabus',
        });
      }
      if (segments[2]) {
        const lesson = ALL_LESSONS.find(
          (l) => l.moduleSlug === segments[1] && l.slug === segments[2]
        );
        items.push({
          label: lesson ? lesson.title : segments[2],
          to: location.pathname,
        });
      }
      return items;
    }

    let currentPath = '';
    for (const seg of segments) {
      currentPath += `/${seg}`;
      const label = seg
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      items.push({ label, to: currentPath });
    }
    return items;
  }, [location.pathname]);

  const renderNavList = (items: NavItem[], compact: boolean, onNavigate?: () => void) => (
    <ul className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              title={compact ? item.label : undefined}
              className={({ isActive }) =>
                `relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
                  isActive || (item.to === '/syllabus' && location.pathname.startsWith('/learn/'))
                    ? 'bg-gradient-to-r from-cyan-500/15 to-sky-500/10 text-cyan-700 ring-1 ring-cyan-500/25 dark:from-cyan-400/15 dark:to-sky-400/10 dark:text-cyan-300 dark:ring-cyan-400/25'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-slate-100'
                } ${compact ? 'justify-center px-2' : ''}`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!compact && <span className="truncate">{item.label}</span>}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="lab-canvas-bg min-h-screen text-slate-900 dark:text-slate-100">
      <GlobalSearchModal />

      <div className="flex min-h-screen">
        {/* Desktop Collapsible Sidebar */}
        <aside
          aria-label="Primary sidebar navigation"
          className={`app-sidebar sticky top-0 h-dvh self-start hidden shrink-0 border-r border-slate-200/80 bg-white/85 backdrop-blur-md transition-all duration-200 dark:border-slate-800/80 dark:bg-slate-900/85 lg:flex lg:flex-col ${
            sidebarCollapsed ? 'w-16' : 'w-64'
          }`}
        >
          <div className="flex h-14 items-center justify-between border-b border-slate-200/80 px-3 dark:border-slate-800/80">
            <Link
              to="/"
              className={`flex items-center gap-2.5 font-semibold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-100 ${
                sidebarCollapsed ? 'mx-auto' : ''
              }`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-sky-600 text-white shadow-sm shadow-cyan-500/25">
                <Atom className="h-5 w-5" />
              </span>
              {!sidebarCollapsed && <span className="text-sm font-bold tracking-tight">React Lab</span>}
            </Link>

            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(true)}
                aria-label="Collapse sidebar"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <PanelLeftClose className="h-4 w-4" />
              </button>
            )}
          </div>

          {sidebarCollapsed && (
            <div className="flex justify-center border-b border-slate-200/80 py-2 dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                aria-label="Expand sidebar"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <PanelLeftOpen className="h-4 w-4" />
              </button>
            </div>
          )}

          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 py-4">
            {renderNavList(PRIMARY_NAV, sidebarCollapsed)}
            <div className="my-4 border-t border-slate-200/80 dark:border-slate-800/80" />
            {renderNavList(SECONDARY_NAV, sidebarCollapsed)}
          </nav>

          {!sidebarCollapsed && (
            <div className="sidebar-progress border-t border-slate-200/80 p-3 dark:border-slate-800/80">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 dark:border-slate-800 dark:bg-slate-950/70">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                    <GraduationCap className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                    Course Progress
                  </span>
                  <span className="font-mono tabular-nums text-cyan-700 dark:text-cyan-300">
                    {completionPct}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {progress.completedLessons.length} / {ALL_LESSONS.length} lessons ·{' '}
                  {progress.understoodErrors.length} errors solved
                </p>
              </div>
            </div>
          )}
        </aside>

        {/* Mobile Slide-Over Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-40 flex lg:hidden">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
              />
              <motion.aside
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                aria-label="Mobile navigation drawer"
                className="relative z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl dark:bg-slate-900"
              >
                <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100"
                  >
                    <Atom className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                    <span>React Lab</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    autoFocus aria-label="Close navigation menu"
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
                  {renderNavList(PRIMARY_NAV, false, () => setMobileMenuOpen(false))}
                  <div className="my-4 border-t border-slate-200 dark:border-slate-800" />
                  {renderNavList(SECONDARY_NAV, false, () => setMobileMenuOpen(false))}
                </nav>
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Main Content Column */}
        <div inert={mobileMenuOpen} className="flex min-w-0 flex-1 flex-col">
          {/* Top Application Header */}
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1 text-xs sm:text-sm">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <span key={`${crumb.to}-${idx}`} className={isLast ? "flex min-w-0 items-center gap-1" : "hidden min-w-0 items-center gap-1 md:flex"}>
                      {idx > 0 && <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 md:block" />}
                      {isLast ? (
                        <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
                          {crumb.label}
                        </span>
                      ) : (
                        <Link
                          to={crumb.to}
                          className="truncate text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400"
                        >
                          {crumb.label}
                        </Link>
                      )}
                    </span>
                  );
                })}
              </nav>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Open global search"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-100/80 px-2.5 py-1.5 text-xs text-slate-600 transition hover:border-cyan-500 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-slate-100"
              >
                <Search className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                <span className="hidden sm:inline">Search lab...</span>
                <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-mono text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400 sm:inline">
                  Ctrl K
                </kbd>
              </button>

              <Link
                to="/progress"
                aria-label="Learning progress"
                className="hidden items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-cyan-500 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 sm:inline-flex"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-500" />
                <span className="font-mono tabular-nums">{completionPct}%</span>
              </Link>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                className="rounded-xl border border-slate-200/80 bg-white/70 p-2 text-slate-600 transition hover:border-cyan-500 hover:text-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Responsive Content Area */}
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}
