'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { NEXUS_THEMES, NexusTheme } from './nexus-themes';

export type ThemeKey =
  | 'pink'
  | 'teal'
  | 'blue'
  | 'green'
  | 'red'
  | 'autumn'
  | 'frost'
  | 'forest'
  | 'mocha'
  | 'grape'
  | 'noir'
  | 'ember'
  | 'acid'
  | 'spark'
  | 'cobalt'
  | 'classic'
  | 'popsicle'
  | 'spiderman'
  | 'hulk'
  | 'wolverine'
  | 'christmas'
  | 'gray'
  // Legacy aliases
  | 'sakura'
  | 'jade'
  | 'gold'
  | 'dusk';

export interface ThemeOption extends NexusTheme {
  dotColor: string;
}

// Map legacy theme keys if previously saved in localStorage
const LEGACY_MAP: Record<string, string> = {
  sakura: 'pink',
  jade: 'forest',
  gold: 'spark',
  dusk: 'grape',
};

export const THEMES: ThemeOption[] = NEXUS_THEMES.map((theme) => ({
  ...theme,
  dotColor: theme.primary,
}));

interface ThemeContextType {
  theme: string;
  themeConfig: ThemeOption;
  setTheme: (theme: string) => void;
  allThemes: ThemeOption[];
}

const DEFAULT_THEME = THEMES[0]; // Pink is index 0

const ThemeContext = createContext<ThemeContextType>({
  theme: 'pink',
  themeConfig: DEFAULT_THEME,
  setTheme: () => {},
  allThemes: THEMES,
});

export function SiteThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<string>('pink');

  const themeConfig =
    THEMES.find((t) => t.id === theme) ||
    THEMES.find((t) => t.id === LEGACY_MAP[theme]) ||
    DEFAULT_THEME;

  const applyThemeVars = (themeKey: string) => {
    const canonicalKey = LEGACY_MAP[themeKey] || themeKey;
    const config = THEMES.find((t) => t.id === canonicalKey) || DEFAULT_THEME;
    const root = document.documentElement;
    root.setAttribute('data-theme', config.id);
    root.style.setProperty('--theme-filter', config.filter);
    root.style.setProperty('--theme-accent', config.accent);
    root.style.setProperty('--theme-primary', config.primary);
    root.style.setProperty('--theme-secondary', config.secondary);
    root.style.setProperty('--firefly-glow', config.fireflyGlow);
    root.style.setProperty('--theme-glow', `${config.primary}55`);
    root.style.setProperty('--theme-border', `${config.primary}33`);
  };

  const setTheme = (newTheme: string) => {
    const canonicalKey = LEGACY_MAP[newTheme] || newTheme;
    setThemeState(canonicalKey);
    try {
      localStorage.setItem('site-theme-pref', canonicalKey);
    } catch {}
    applyThemeVars(canonicalKey);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('site-theme-pref');
      if (saved) {
        const canonical = LEGACY_MAP[saved] || saved;
        if (THEMES.some((t) => t.id === canonical)) {
          setThemeState(canonical);
          applyThemeVars(canonical);
          return;
        }
      }
    } catch {}
    applyThemeVars('pink');
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeConfig,
        setTheme,
        allThemes: THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useSiteTheme() {
  return useContext(ThemeContext);
}
