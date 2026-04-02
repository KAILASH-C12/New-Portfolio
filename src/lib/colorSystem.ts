/**
 * Color System with 5 Professional Palettes
 * Each palette supports light and dark modes
 */

export type Palette = 'minimalist' | 'bold' | 'futuristic' | 'earthy' | 'elegant';
export type Mode = 'light' | 'dark';

export interface ColorPalette {
  name: string;
  description: string;
  light: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
    card: string;
    border: string;
    muted: string;
  };
  dark: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
    card: string;
    border: string;
    muted: string;
  };
}

export const colorPalettes: Record<Palette, ColorPalette> = {
  minimalist: {
    name: 'Minimalist & Modern',
    description: 'Clean, neutral tones with subtle accent colors',
    light: {
      background: '#F4F4F4',
      foreground: '#2E2E2E',
      primary: '#2E2E2E',
      secondary: '#FFFFFF',
      accent: '#4A90E2',
      card: '#FFFFFF',
      border: '#E0E0E0',
      muted: '#999999',
    },
    dark: {
      background: '#0a0a0f',
      foreground: '#FFFFFF',
      primary: '#F4F4F4',
      secondary: '#2E2E2E',
      accent: '#4A90E2',
      card: '#16161a',
      border: '#23232a',
      muted: '#666666',
    },
  },
  bold: {
    name: 'Bold & Creative',
    description: 'Vibrant hues and high contrast for a dynamic feel',
    light: {
      background: '#FFFFFF',
      foreground: '#1B1B1B',
      primary: '#F8B400',
      secondary: '#E63946',
      accent: '#FFFFFF',
      card: '#F9F9F9',
      border: '#E0E0E0',
      muted: '#999999',
    },
    dark: {
      background: '#1B1B1B',
      foreground: '#FFFFFF',
      primary: '#F8B400',
      secondary: '#E63946',
      accent: '#FFFFFF',
      card: '#2A2A2A',
      border: '#404040',
      muted: '#999999',
    },
  },
  futuristic: {
    name: 'Tech & Futuristic',
    description: 'Sleek design for tech professionals',
    light: {
      background: '#F5F5F5',
      foreground: '#1A1A2E',
      primary: '#22D3EE',
      secondary: '#64748B',
      accent: '#22D3EE',
      card: '#FFFFFF',
      border: '#E2E8F0',
      muted: '#94A3B8',
    },
    dark: {
      background: '#0F172A',
      foreground: '#F4F4F4',
      primary: '#22D3EE',
      secondary: '#64748B',
      accent: '#22D3EE',
      card: '#1E293B',
      border: '#334155',
      muted: '#64748B',
    },
  },
  earthy: {
    name: 'Earthy & Trustworthy',
    description: 'Natural, approachable palette',
    light: {
      background: '#F5F1E8',
      foreground: '#264653',
      primary: '#264653',
      secondary: '#2A9D8F',
      accent: '#E76F51',
      card: '#FFFFFF',
      border: '#E9C46A',
      muted: '#A09069',
    },
    dark: {
      background: '#1a1a16',
      foreground: '#F5F1E8',
      primary: '#2A9D8F',
      secondary: '#264653',
      accent: '#E76F51',
      card: '#2d2d27',
      border: '#4a4a42',
      muted: '#8a8a7a',
    },
  },
  elegant: {
    name: 'Elegant & High-End',
    description: 'Refined, luxury feel for premium portfolios',
    light: {
      background: '#FAFAF8',
      foreground: '#2C2C2C',
      primary: '#BFA181',
      secondary: '#D4C5B0',
      accent: '#8B7355',
      card: '#FFFFFF',
      border: '#E8E2D8',
      muted: '#B8B0A0',
    },
    dark: {
      background: '#1C1C1C',
      foreground: '#F4F4F4',
      primary: '#BFA181',
      secondary: '#D4C5B0',
      accent: '#D4AF8A',
      card: '#2A2A2A',
      border: '#3A3A3A',
      muted: '#8B8B7F',
    },
  },
};

// Get colors for current palette and mode
export function getColorTheme(palette: Palette, mode: Mode) {
  return colorPalettes[palette][mode];
}

// Apply colors to CSS variables
export function applyColorTheme(palette: Palette, mode: Mode) {
  const colors = getColorTheme(palette, mode);
  const root = document.documentElement;

  Object.entries(colors).forEach(([key, value]) => {
    const varName = `--color-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
    root.style.setProperty(varName, value);
  });
}

// Get all palette options
export function getPaletteOptions() {
  return Object.entries(colorPalettes).map(([key, value]) => ({
    id: key as Palette,
    name: value.name,
    description: value.description,
  }));
}

// Validate palette
export function isValidPalette(value: unknown): value is Palette {
  return typeof value === 'string' && value in colorPalettes;
}
