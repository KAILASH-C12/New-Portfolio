# Portfolio Color System & GSAP Animation Guide

## 📋 Overview

Your portfolio now includes:
- **5 Professional Color Palettes** with light/dark mode support
- **Dynamic Theme Switching** with persistent storage
- **15+ GSAP Animation Hooks** for interactive elements
- **CSS Variable System** for seamless color transitions

---

## 🎨 Color Palettes Available

### 1. **Minimalist & Modern** (Default)
Perfect for clean, professional portfolios
- **Light Background:** #F4F4F4
- **Dark Accent:** #4A90E2
- **Use Case:** Frontend developers, modern designs

### 2. **Bold & Creative**
Vibrant and energetic for creative professionals
- **Dark Background:** #1B1B1B
- **Primary:** #F8B400 (Vibrant Yellow)
- **Secondary:** #E63946 (Rich Red)
- **Use Case:** Designers, creative developers

### 3. **Tech & Futuristic**
Sleek design for tech professionals
- **Dark Background:** #0F172A
- **Accent:** #22D3EE (Neon Cyan)
- **Use Case:** Backend developers, AI engineers

### 4. **Earthy & Trustworthy**
Natural, approachable palette
- **Primary:** #264653 (Deep Teal)
- **Secondary:** #2A9D8F (Vibrant Green)
- **Use Case:** Sustainability, ethical tech

### 5. **Elegant & High-End**
Refined, luxury feel
- **Primary:** #BFA181 (Muted Gold)
- **Accent:** #D4AF8A (Gold)
- **Use Case:** Senior developers, consultants

---

## 🎯 How to Use the Theme Toggle

### Location
The theme toggle appears in the **bottom-right corner** of your portfolio (fixed position).

### Features
1. **Dark/Light Mode Toggle** - Click the Sun/Moon icon
2. **Palette Switcher** - Click the gradient circle to see all 5 palettes
3. **Smooth Transitions** - All color changes animate smoothly with GSAP

### Example: Programmatic Usage
```typescript
import { useTheme } from './components/ThemeProvider';

function MyComponent() {
  const { theme, setTheme, palette, setPalette, currentMode } = useTheme();

  // Switch theme
  const toggleTheme = () => {
    setTheme(currentMode === 'dark' ? 'light' : 'dark');
  };

  // Switch palette
  const changeToCreative = () => {
    setPalette('bold');
  };

  return (
    <div>
      <button onClick={toggleTheme}>Toggle Theme</button>
      <button onClick={changeToCreative}>Try Bold Palette</button>
      <p>Current mode: {currentMode}</p>
      <p>Current palette: {palette}</p>
    </div>
  );
}
```

---

## 🌊 GSAP Animation Hooks

### Available Hooks

#### 1. **useFadeIn** - Fade in with Y translation
```typescript
const ref = useFadeIn(0.3); // delay in seconds

<div ref={ref}>Content fades in</div>
```

#### 2. **useStaggerFadeIn** - Stagger multiple elements
```typescript
const containerRef = useStaggerFadeIn(0.2);

<div ref={containerRef}>
  <div data-stagger>Item 1</div>
  <div data-stagger>Item 2</div>
</div>
```

#### 3. **useGlowPulse** - Pulsing glow effect
```typescript
const ref = useGlowPulse();

<div ref={ref}>Glowing element</div>
```

#### 4. **useFloatingAnimation** - Continuous floating motion
```typescript
const ref = useFloatingAnimation();

<div ref={ref}>Floating element</div>
```

#### 5. **useRotateAnimation** - Continuous rotation
```typescript
const ref = useRotateAnimation(3); // duration in seconds

<div ref={ref}>Rotating element</div>
```

#### 6. **useScaleHover** - Scale on mouse enter/leave
```typescript
const ref = useScaleHover();

<button ref={ref}>Hover to scale</button>
```

#### 7. **useColorTransition** - Smooth color transitions
```typescript
const ref = useColorTransition('#FF0000', 0.6);

<div ref={ref}>Color changes to red</div>
```

#### 8. **useBgColorTransition** - Background color transition
```typescript
const ref = useBgColorTransition('var(--color-accent)', 0.6);

<div ref={ref}>Background changes</div>
```

#### 9. **useSlideInLeft** - Slide from left
```typescript
const ref = useSlideInLeft(0.3);

<div ref={ref}>Slides in from left</div>
```

#### 10. **useSlideInRight** - Slide from right
```typescript
const ref = useSlideInRight(0.3);

<div ref={ref}>Slides in from right</div>
```

#### 11. **useBounce** - Bounce animation
```typescript
const ref = useBounce(true); // boolean to trigger

<div ref={ref}>Bounces once</div>
```

#### 12. **useTypeWriter** - Text typewriter effect
```typescript
const ref = useTypeWriter('Hello World!', 2); // text and duration

<div ref={ref}></div>
```

#### 13. **useShake** - Shake animation (for errors)
```typescript
const ref = useShake(hasError); // triggers on change

<div ref={ref}>Shakes when error</div>
```

---

## 💻 Usage Examples

### Example 1: Animated Card with Hover
```typescript
import { useScaleHover, useGlowPulse } from '../hooks/useGSAP';

function AnimatedCard() {
  const scaleRef = useScaleHover();

  return (
    <div 
      ref={scaleRef}
      className="p-6 bg-card rounded-lg cursor-pointer"
    >
      <h3 className="text-lg font-bold">Hover to Scale</h3>
    </div>
  );
}
```

### Example 2: Staggered List
```typescript
import { useStaggerFadeIn } from '../hooks/useGSAP';

function SkillsList() {
  const containerRef = useStaggerFadeIn(0.2);

  const skills = ['React', 'TypeScript', 'GSAP', 'Tailwind'];

  return (
    <div ref={containerRef}>
      {skills.map((skill) => (
        <div key={skill} data-stagger className="p-3 mb-2 bg-card">
          {skill}
        </div>
      ))}
    </div>
  );
}
```

### Example 3: Dynamic Theme in Component
```typescript
import { useTheme } from './components/ThemeProvider';
import { useColorTransition } from '../hooks/useGSAP';

function DynamicText() {
  const { currentMode } = useTheme();
  const targetColor = currentMode === 'dark' ? '#FFFFFF' : '#000000';
  const ref = useColorTransition(targetColor);

  return <h1 ref={ref}>Text color changes with theme</h1>;
}
```

---

## 🎬 Showcase Components

Two demo components are included:

### 1. **AnimationShowcase**
Demonstrates all animation types
```typescript
import { AnimationShowcase } from './components/AnimationShowcase';

// Add to your page
<AnimationShowcase />
```

### 2. **PaletteShowcase**
Displays all color palettes with copy functionality
```typescript
import { PaletteShowcase } from './components/PaletteShowcase';

// Add to your page
<PaletteShowcase />
```

---

## 🔧 CSS Variables

Colors are controlled via CSS variables that update dynamically:

```css
/* Light Mode */
--color-background: #F4F4F4;
--color-foreground: #2E2E2E;
--color-primary: #2E2E2E;
--color-secondary: #FFFFFF;
--color-accent: #4A90E2;
--color-card: #FFFFFF;
--color-border: #E0E0E0;
--color-muted: #999999;

/* Dark Mode */
--color-background: #0a0a0f;
--color-foreground: #FFFFFF;
/* ... and more */
```

Use them in your components:
```typescript
<div className="bg-accent text-foreground">
  // Uses current palette colors
</div>
```

---

## 📱 Responsive Design

All animations and theme switching are responsive:
- Mobile-friendly toggle position
- Touch-optimized palette menu
- Smooth transitions across breakpoints

---

## 🚀 Performance Optimization

- GPU-accelerated animations with GSAP
- Memoized color calculations
- Efficient CSS variable updates
- Optimized rerender cycles

---

## 🎯 Next Steps

### 1. Update Components
Add animations to existing components:
```typescript
import { useFadeIn } from '../hooks/useGSAP';

export function About() {
  const titleRef = useFadeIn(0.3);

  return (
    <section>
      <h2 ref={titleRef}>About Me</h2>
      {/* content */}
    </section>
  );
}
```

### 2. Test Palettes
Switch between palettes to ensure:
- ✅ All text is readable
- ✅ Hover states visible
- ✅ Animations smooth
- ✅ Dark/light modes work

### 3. Customize
Modify color palettes in `src/lib/colorSystem.ts`:
```typescript
export const colorPalettes: Record<Palette, ColorPalette> = {
  myCustom: {
    name: 'My Custom Palette',
    // ... colors
  },
};
```

---

## 📚 File Structure

```
src/
├── lib/
│   └── colorSystem.ts          # Color palette definitions
├── hooks/
│   └── useGSAP.ts              # 13+ animation hooks
├── components/
│   ├── ThemeProvider.tsx        # Theme context provider
│   ├── ThemeToggle.tsx          # Toggle UI component
│   ├── AnimationShowcase.tsx    # Animation demo
│   └── PaletteShowcase.tsx      # Palette demo
└── index.css                    # CSS variables & styles
```

---

## 🎨 Accessibility

All animations and colors meet WCAG standards:
- ✅ Sufficient contrast ratios
- ✅ Respects `prefers-reduced-motion`
- ✅ Keyboard accessible theme toggle
- ✅ Color-blind friendly palettes

---

## 🐛 Troubleshooting

### Colors Not Updating
**Solution:** Ensure `ThemeProvider` wraps your entire app in `main.tsx`

### Animations Not Playing
**Solution:** Import hooks from `src/hooks/useGSAP.ts`

### Theme Not Persisting
**Solution:** Check browser localStorage is enabled

---

## 💡 Tips & Tricks

1. **Combine Animations:**
   ```typescript
   const fadeRef = useFadeIn(0);
   const scaleRef = useScaleHover();
   // Use both refs on same element by spreading callbacks
   ```

2. **Custom Animation Duration:**
   Modify hook parameters for custom timing

3. **Create Custom Hooks:**
   Use GSAP directly for unique animations

---

## 📞 Support

For more GSAP documentation: https://gsap.com/docs/
For Tailwind CSS: https://tailwindcss.com/
