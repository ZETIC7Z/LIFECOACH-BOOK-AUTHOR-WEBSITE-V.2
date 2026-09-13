'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeKey = 'jade' | 'sakura' | 'gold' | 'dusk';

export interface ThemeOption {
  id: ThemeKey;
  name: string;
  dotColor: string;
  filter: string;
  accent: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'jade',
    name: 'Botanical Jade',
    dotColor: '#10b981',
    filter: 'hue-rotate(130deg) saturate(1.4) brightness(1.05)',
    accent: '#10b981',
  },
  {
    id: 'sakura',
    name: 'Cherry Blossom',
    dotColor: '#f472b6',
    filter: 'hue-rotate(0deg) saturate(1.1)',
    accent: '#f472b6',
  },
  {
    id: 'gold',
    name: 'Golden Amber',
    dotColor: '#f59e0b',
    filter: 'hue-rotate(60deg) saturate(1.4) brightness(1.1)',
    accent: '#f59e0b',
  },
  {
    id: 'dusk',
    name: 'Obsidian Violet',
    dotColor: '#a855f7',
    filter: 'hue-rotate(270deg) saturate(1.4)',
    accent: '#a855f7',
  },
];

interface ThemeContextType {
  theme: ThemeKey;
  themeConfig: ThemeOption;
  setTheme: (theme: ThemeKey) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'sakura',
  themeConfig: THEMES[1],
  setTheme: () => {},
});

export function SiteThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeKey>('sakura');

  const themeConfig = THEMES.find((t) => t.id === theme) || THEMES[1];

  const setTheme = (newTheme: ThemeKey) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem('site-theme-pref', newTheme);
    } catch {}
    applyThemeVars(newTheme);
  };

  const applyThemeVars = (themeKey: ThemeKey) => {
    const config = THEMES.find((t) => t.id === themeKey) || THEMES[1];
    const root = document.documentElement;
    root.setAttribute('data-theme', config.id);
    root.style.setProperty('--theme-filter', config.filter);
    root.style.setProperty('--theme-accent', config.accent);
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('site-theme-pref') as ThemeKey;
      if (saved && THEMES.some((t) => t.id === saved)) {
        setThemeState(saved);
        applyThemeVars(saved);
        return;
      }
    } catch {}
    applyThemeVars('sakura');
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, themeConfig, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useSiteTheme() {
  return useContext(ThemeContext);
}
