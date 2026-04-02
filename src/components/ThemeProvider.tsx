import { createContext, useContext, useEffect, useState } from 'react';
import { Palette, Mode, applyColorTheme, isValidPalette } from '../lib/colorSystem';

type Theme = 'dark' | 'light' | 'system';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  defaultPalette?: Palette;
  storageKey?: string;
  paletteStorageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  palette: Palette;
  setPalette: (palette: Palette) => void;
  currentMode: 'light' | 'dark';
};

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null,
  palette: 'minimalist',
  setPalette: () => null,
  currentMode: 'dark',
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  defaultPalette = 'minimalist',
  storageKey = 'vite-ui-theme',
  paletteStorageKey = 'vite-ui-palette',
  ...props
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  );

  const [palette, setPaletteState] = useState<Palette>(
    () => {
      const saved = localStorage.getItem(paletteStorageKey);
      return isValidPalette(saved) ? saved : defaultPalette;
    }
  );

  const [currentMode, setCurrentMode] = useState<'light' | 'dark'>('dark');

  // Update current mode based on theme
  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove('light', 'dark');

    let resolvedMode: 'light' | 'dark' = 'dark';

    if (theme === 'system') {
      resolvedMode = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    } else {
      resolvedMode = theme as 'light' | 'dark';
    }

    setCurrentMode(resolvedMode);
    root.classList.add(resolvedMode);

    // Apply color theme to CSS variables
    applyColorTheme(palette, resolvedMode);
  }, [theme, palette]);

  // Listen for system theme changes
  useEffect(() => {
    if (theme !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const newMode = e.matches ? 'dark' : 'light';
      setCurrentMode(newMode);
      applyColorTheme(palette, newMode);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, palette]);

  const value: ThemeProviderState = {
    theme,
    setTheme: (newTheme: Theme) => {
      localStorage.setItem(storageKey, newTheme);
      setThemeState(newTheme);
    },
    palette,
    setPalette: (newPalette: Palette) => {
      localStorage.setItem(paletteStorageKey, newPalette);
      setPaletteState(newPalette);
    },
    currentMode,
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider');

  return context;
};