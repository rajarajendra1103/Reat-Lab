import React, { createContext, useContext, useState, useCallback } from 'react';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';

interface SearchContextValue {
  isOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openSearch = useCallback(() => setIsOpen(true), []);
  const closeSearch = useCallback(() => setIsOpen(false), []);
  const toggleSearch = useCallback(() => setIsOpen((prev) => !prev), []);

  useKeyboardShortcut(
    'k',
    (e) => {
      e.preventDefault();
      toggleSearch();
    },
    { metaOrCtrl: true }
  );

  useKeyboardShortcut(
    'Escape',
    () => {
      if (isOpen) closeSearch();
    },
    { enabled: isOpen }
  );

  return (
    <SearchContext.Provider value={{ isOpen, openSearch, closeSearch, toggleSearch }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearchModal() {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error('useSearchModal must be used inside a SearchProvider');
  }
  return ctx;
}
