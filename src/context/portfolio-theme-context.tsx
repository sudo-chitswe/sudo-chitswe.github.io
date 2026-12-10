'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { ThemeId } from '@/types/portfolio';
import { getSeasonalTheme, parsePreviewDate } from '@/lib/seasonal-theme';

const THEME_STORAGE_KEY = 'portfolio-theme';
const THEME_MODE_STORAGE_KEY = 'portfolio-theme-mode';
const THEME_SWITCHER_SESSION_KEY = 'portfolio-theme-switcher-visible';

export const AVAILABLE_THEMES: ThemeId[] = ['modern', 'brutalism', 'retro', 'soviet', 'halloween', 'christmas'];

export type ThemeMode = 'seasonal' | 'random' | 'manual';

interface PortfolioThemeContextType {
  theme: ThemeId;
  mode: ThemeMode;
  showThemeSwitcher: boolean;
  activeSeasonalEvent: string | null;
  setTheme: (theme: ThemeId) => void;
  setRandomMode: () => void;
  setSeasonalMode: () => void;
  rollRandomTheme: () => void;
  isMounted: boolean;
}

const PortfolioThemeContext = createContext<PortfolioThemeContextType | undefined>(undefined);

function getRandomTheme(exclude?: ThemeId): ThemeId {
  const options = exclude ? AVAILABLE_THEMES.filter((t) => t !== exclude) : AVAILABLE_THEMES;
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

function getEffectiveDate(): Date {
  if (typeof window === 'undefined') return new Date();
  return parsePreviewDate(window.location.search) ?? new Date();
}

function resolveSwitcherVisibility(search: string): boolean {
  try {
    const params = new URLSearchParams(search);
    const tsParam = params.get('ts');

    if (tsParam === 'true' || tsParam === '1') {
      sessionStorage.setItem(THEME_SWITCHER_SESSION_KEY, 'true');
      return true;
    }
    if (tsParam === 'false' || tsParam === '0') {
      sessionStorage.setItem(THEME_SWITCHER_SESSION_KEY, 'false');
      return false;
    }
    return sessionStorage.getItem(THEME_SWITCHER_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function PortfolioThemeProvider({ children }: { children: React.ReactNode }) {
  // Start with 'modern' and hidden switcher for SSR consistency; resolves immediately on mount
  const [theme, setThemeState] = useState<ThemeId>('modern');
  const [mode, setMode] = useState<ThemeMode>('seasonal');
  const [showThemeSwitcher, setShowThemeSwitcher] = useState(false);
  const [activeSeasonalEvent, setActiveSeasonalEvent] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Apply theme attribute to html tag
  const applyThemeToDOM = useCallback((themeId: ThemeId) => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-portfolio-theme', themeId);
    }
  }, []);

  // Initialize theme switcher visibility and theme on client mount
  useEffect(() => {
    setIsMounted(true);

    try {
      const search = window.location.search;
      const urlParams = new URLSearchParams(search);
      const urlTheme = urlParams.get('theme');
      const switcherVisible = resolveSwitcherVisibility(search);
      setShowThemeSwitcher(switcherVisible);

      const effectiveDate = parsePreviewDate(search) ?? new Date();
      const seasonal = getSeasonalTheme(effectiveDate);
      setActiveSeasonalEvent(seasonal.eventName);

      // 1. Explicit URL theme override (?theme=<id> | random | seasonal)
      if (urlTheme && AVAILABLE_THEMES.includes(urlTheme as ThemeId)) {
        const selected = urlTheme as ThemeId;
        setThemeState(selected);
        setMode('manual');
        applyThemeToDOM(selected);
        return;
      }

      if (urlTheme === 'random') {
        const preSelected = document.documentElement.getAttribute('data-portfolio-theme') as ThemeId | null;
        const picked =
          preSelected && AVAILABLE_THEMES.includes(preSelected) ? preSelected : getRandomTheme();
        setThemeState(picked);
        setMode('random');
        applyThemeToDOM(picked);
        return;
      }

      if (urlTheme === 'seasonal') {
        setThemeState(seasonal.theme);
        setMode('seasonal');
        applyThemeToDOM(seasonal.theme);
        return;
      }

      // 2. If theme switcher is enabled (?ts=true), honor saved manual/random preferences
      if (switcherVisible) {
        const savedMode = localStorage.getItem(THEME_MODE_STORAGE_KEY) as ThemeMode | null;
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;

        if (savedMode === 'manual' && savedTheme && AVAILABLE_THEMES.includes(savedTheme)) {
          setThemeState(savedTheme);
          setMode('manual');
          applyThemeToDOM(savedTheme);
          return;
        }

        if (savedMode === 'random') {
          const preSelected = document.documentElement.getAttribute('data-portfolio-theme') as ThemeId | null;
          const picked =
            preSelected && AVAILABLE_THEMES.includes(preSelected) ? preSelected : getRandomTheme();
          setThemeState(picked);
          setMode('random');
          applyThemeToDOM(picked);
          return;
        }
      }

      // 3. Default visitor mode: activate seasonal theme for current calendar event
      setThemeState(seasonal.theme);
      setMode('seasonal');
      applyThemeToDOM(seasonal.theme);
    } catch {
      const fallback = getSeasonalTheme(new Date());
      setThemeState(fallback.theme);
      setActiveSeasonalEvent(fallback.eventName);
      setMode('seasonal');
      applyThemeToDOM(fallback.theme);
    }
  }, [applyThemeToDOM]);

  const setTheme = useCallback(
    (newTheme: ThemeId) => {
      setThemeState(newTheme);
      setMode('manual');
      applyThemeToDOM(newTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, newTheme);
        localStorage.setItem(THEME_MODE_STORAGE_KEY, 'manual');
      } catch {
        // Ignore localStorage write errors
      }
    },
    [applyThemeToDOM]
  );

  const rollRandomTheme = useCallback(() => {
    const nextTheme = getRandomTheme(theme);
    setThemeState(nextTheme);
    setMode('random');
    applyThemeToDOM(nextTheme);
    try {
      localStorage.setItem(THEME_MODE_STORAGE_KEY, 'random');
    } catch {
      // Ignore
    }
  }, [theme, applyThemeToDOM]);

  const setRandomMode = useCallback(() => {
    rollRandomTheme();
  }, [rollRandomTheme]);

  const setSeasonalMode = useCallback(() => {
    const seasonal = getSeasonalTheme(getEffectiveDate());
    setThemeState(seasonal.theme);
    setActiveSeasonalEvent(seasonal.eventName);
    setMode('seasonal');
    applyThemeToDOM(seasonal.theme);
    try {
      localStorage.setItem(THEME_MODE_STORAGE_KEY, 'seasonal');
    } catch {
      // Ignore
    }
  }, [applyThemeToDOM]);

  return (
    <PortfolioThemeContext.Provider
      value={{
        theme,
        mode,
        showThemeSwitcher,
        activeSeasonalEvent,
        setTheme,
        setRandomMode,
        setSeasonalMode,
        rollRandomTheme,
        isMounted,
      }}
    >
      {children}
    </PortfolioThemeContext.Provider>
  );
}

export function usePortfolioTheme() {
  const context = useContext(PortfolioThemeContext);
  if (!context) {
    throw new Error('usePortfolioTheme must be used within a PortfolioThemeProvider');
  }
  return context;
}
