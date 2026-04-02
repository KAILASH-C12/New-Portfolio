import { useTheme } from './ThemeProvider';
import { getPaletteOptions } from '../lib/colorSystem';
import { Moon, Sun, Palette, X } from 'lucide-react';
import { useFadeIn } from '../hooks/useGSAP';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function ThemeToggle() {
  const { theme, setTheme, palette, setPalette, currentMode } = useTheme();
  const [showPalettes, setShowPalettes] = useState(false);
  const toggleRef = useFadeIn(0.2);
  const palettes = getPaletteOptions();

  const handleThemeToggle = () => {
    if (theme === 'system') {
      setTheme(currentMode === 'dark' ? 'light' : 'dark');
    } else {
      setTheme(theme === 'dark' ? 'light' : 'dark');
    }
  };

  const handlePaletteChange = (newPalette: string) => {
    setPalette(newPalette as any);
    setShowPalettes(false);
  };

  return (
    <div ref={toggleRef} className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50">
      {/* Main Toggle Container */}
      <div className="flex flex-col items-end gap-3">
        {/* Palette Menu */}
        <AnimatePresence>
          {showPalettes && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-16 sm:bottom-20 right-0 max-w-[calc(100vw-2rem)] bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl bg-card/95 p-3 sm:p-4 min-w-[220px]"
            >
              <div className="mb-3 pb-3 border-b border-border/50">
                <p className="text-xs font-semibold text-accent uppercase tracking-widest flex items-center gap-2">
                  <Palette size={14} /> Color Palettes
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {palettes.map((p) => (
                  <motion.button
                    key={p.id}
                    whileHover={{ x: 4 }}
                    onClick={() => handlePaletteChange(p.id)}
                    className={`px-4 py-2 rounded-lg text-left transition-all text-sm font-medium ${
                      palette === p.id
                        ? 'bg-gradient-to-r from-accent to-secondary text-background shadow-lg'
                        : 'text-foreground hover:bg-foreground/5 border border-transparent hover:border-border/30'
                    }`}
                  >
                    {p.name}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Button Group */}
        <div className="flex gap-2 items-center bg-card/50 backdrop-blur-xl border border-border/50 rounded-full p-1.5 shadow-2xl">
          {/* Palette Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPalettes(!showPalettes)}
            className="w-11 h-11 rounded-full bg-gradient-to-br from-accent/30 to-secondary/30 hover:from-accent/50 hover:to-secondary/50 flex items-center justify-center transition-all duration-300 group border border-accent/30 hover:border-accent/50"
            aria-label="Switch color palette"
            title="Switch color palette"
          >
            {showPalettes ? (
              <X className="w-5 h-5 text-foreground/70" />
            ) : (
              <Palette className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" />
            )}
          </motion.button>

          {/* Divider */}
          <div className="w-px h-6 bg-border/30" />

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleThemeToggle}
            className="w-11 h-11 rounded-full bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center transition-all duration-300 group border border-border/50 hover:border-accent/30"
            aria-label="Switch theme"
            title={`Switch to ${currentMode === 'dark' ? 'light' : 'dark'} mode`}
          >
            {currentMode === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400 group-hover:rotate-45 transition-transform" />
            ) : (
              <Moon className="w-5 h-5 text-slate-600 group-hover:-rotate-45 transition-transform" />
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
