import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import {
  useFadeIn,
  useStaggerFadeIn,
  useGlowPulse,
  useFloatingAnimation,
  useScaleHover,
  useSlideInLeft,
  useSlideInRight,
} from '../hooks/useGSAP';

export function AnimationShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Floating animation for background elements
  useEffect(() => {
    const floatingElements = containerRef.current?.querySelectorAll<HTMLElement>('.floating');
    if (!floatingElements) return;

    floatingElements.forEach((element, index) => {
      gsap.to(element, {
        y: -30,
        duration: 3 + index * 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.2,
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full py-16 px-4 bg-gradient-to-b from-background via-card to-background overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating absolute top-10 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
        <div className="floating absolute bottom-20 right-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
        <div className="floating absolute top-1/2 left-1/2 w-36 h-36 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-foreground">
          Interactive Animations
        </h2>

        {/* Grid of animation cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Fade In Card */}
          <AnimationCard
            title="Fade In"
            description="Smooth fade in animation"
            animationType="fadeIn"
          />

          {/* Glow Pulse Card */}
          <AnimationCard
            title="Glow Pulse"
            description="Pulsing glow effect"
            animationType="glowPulse"
          />

          {/* Float Card */}
          <AnimationCard
            title="Floating"
            description="Continuous floating motion"
            animationType="floating"
          />

          {/* Scale Hover Card */}
          <AnimationCard
            title="Scale on Hover"
            description="Hover to scale element"
            animationType="scaleHover"
          />

          {/* Slide Left Card */}
          <AnimationCard
            title="Slide In Left"
            description="Slide in from left edge"
            animationType="slideLeft"
          />

          {/* Slide Right Card */}
          <AnimationCard
            title="Slide In Right"
            description="Slide in from right edge"
            animationType="slideRight"
          />
        </div>

        {/* Stagger Animation Demo */}
        <div className="mt-16 p-8 bg-card/50 rounded-xl border border-border/50">
          <h3 className="text-2xl font-bold mb-6 text-foreground">Stagger Animation</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" ref={useStaggerFadeIn()}>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                data-stagger
                className="h-24 bg-accent/20 rounded-lg border border-accent/50 flex items-center justify-center text-foreground font-semibold"
              >
                Item {i}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface AnimationCardProps {
  title: string;
  description: string;
  animationType:
    | 'fadeIn'
    | 'glowPulse'
    | 'floating'
    | 'scaleHover'
    | 'slideLeft'
    | 'slideRight';
}

function AnimationCard({ title, description, animationType }: AnimationCardProps) {
  const getRef = () => {
    switch (animationType) {
      case 'fadeIn':
        return useFadeIn(0.2);
      case 'glowPulse':
        return useGlowPulse();
      case 'floating':
        return useFloatingAnimation();
      case 'scaleHover':
        return useScaleHover();
      case 'slideLeft':
        return useSlideInLeft(0.2);
      case 'slideRight':
        return useSlideInRight(0.2);
      default:
        return useFadeIn(0.2);
    }
  };

  const animRef = getRef();

  return (
    <div
      ref={animRef}
      className="p-6 bg-card border border-border/50 rounded-lg hover:border-accent/50 transition-all duration-300 group cursor-pointer"
    >
      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
        <div className="w-6 h-6 bg-gradient-to-r from-accent to-secondary rounded" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
