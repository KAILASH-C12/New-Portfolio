import { getPaletteOptions, colorPalettes, Palette } from '../lib/colorSystem';
import { useFadeIn, useStaggerFadeIn } from '../hooks/useGSAP';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

export function PaletteShowcase() {
  const palettes = getPaletteOptions();
  const containerRef = useStaggerFadeIn();

  return (
    <div className="w-full py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Color Palettes
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose from professionally curated palettes that work seamlessly with light and dark modes
          </p>
        </div>

        <div className="grid gap-8" ref={containerRef}>
          {palettes.map((palette) => (
            <PaletteCard key={palette.id} paletteId={palette.id} data-stagger />
          ))}
        </div>
      </div>
    </div>
  );
}

interface PaletteCardProps {
  paletteId: Palette;
}

function PaletteCard({ paletteId }: PaletteCardProps) {
  const palette = colorPalettes[paletteId];
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const cardRef = useFadeIn();

  const copyToClipboard = (color: string, index: number) => {
    navigator.clipboard.writeText(color);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const lightColors = Object.entries(palette.light);
  const darkColors = Object.entries(palette.dark);

  return (
    <div ref={cardRef} className="bg-card border border-border/50 rounded-xl overflow-hidden hover:border-accent/50 transition-all">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/20 to-secondary/20 p-6 border-b border-border/30">
        <h3 className="text-2xl font-bold text-foreground">{palette.name}</h3>
        <p className="text-muted-foreground mt-1">{palette.description}</p>
      </div>

      {/* Color Grid */}
      <div className="grid md:grid-cols-2 gap-6 p-6">
        {/* Light Mode */}
        <div>
          <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-accent" />
            Light Mode
          </h4>
          <div className="space-y-3">
            {lightColors.map(([key, color], index) => (
              <ColorSwatch
                key={key}
                label={key}
                color={color}
                isCopied={copiedIndex === index * 2}
                onCopy={() => copyToClipboard(color, index * 2)}
              />
            ))}
          </div>
        </div>

        {/* Dark Mode */}
        <div>
          <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-accent" />
            Dark Mode
          </h4>
          <div className="space-y-3">
            {darkColors.map(([key, color], index) => (
              <ColorSwatch
                key={key}
                label={key}
                color={color}
                isCopied={copiedIndex === index * 2 + 1}
                onCopy={() => copyToClipboard(color, index * 2 + 1)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Preview Section */}
      <div className="bg-card/50 border-t border-border/30 p-6">
        <h4 className="text-lg font-semibold text-foreground mb-4">Preview</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(palette.dark).slice(0, 4).map(([key, color]) => (
            <div key={key} className="space-y-2">
              <div
                className="h-20 rounded-lg border border-border/30 transition-transform hover:scale-105"
                style={{ backgroundColor: color }}
              />
              <p className="text-xs text-muted-foreground capitalize font-medium">{key}</p>
              <p className="text-xs text-foreground font-mono">{color}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ColorSwatchProps {
  label: string;
  color: string;
  isCopied: boolean;
  onCopy: () => void;
}

function ColorSwatch({ label, color, isCopied, onCopy }: ColorSwatchProps) {
  return (
    <button
      onClick={onCopy}
      className="w-full flex items-center gap-3 p-3 bg-background/50 rounded-lg hover:bg-background/80 transition-all group border border-transparent hover:border-accent/30"
    >
      <div
        className="w-12 h-12 rounded-lg border-2 border-border/50 group-hover:border-accent/50 transition-all flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      <div className="flex-1 text-left">
        <p className="text-sm font-semibold text-foreground capitalize">{label}</p>
        <p className="text-xs text-muted-foreground font-mono">{color}</p>
      </div>
      <div className="flex-shrink-0">
        {isCopied ? (
          <Check className="w-4 h-4 text-accent animate-pulse" />
        ) : (
          <Copy className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
        )}
      </div>
    </button>
  );
}
