import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * GSAP Animation Hooks for Interactive Elements
 */

// Fade in animation
export const useFadeIn = (delay: number = 0) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay, ease: 'power3.out' }
    );
  }, [delay]);

  return ref;
};

// Stagger animation for lists
export const useStaggerFadeIn = (delay: number = 0) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const children = containerRef.current.querySelectorAll<HTMLElement>('[data-stagger]');
    
    gsap.fromTo(
      children,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        delay,
        ease: 'power3.out',
      }
    );
  }, [delay]);

  return containerRef;
};

// Pulse/glow animation
export const useGlowPulse = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      boxShadow: '0 0 20px rgba(74, 144, 226, 0.5)',
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, []);

  return ref;
};

// Floating animation
export const useFloatingAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, []);

  return ref;
};

// Rotate animation
export const useRotateAnimation = (duration: number = 3) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      rotation: 360,
      duration,
      repeat: -1,
      ease: 'none',
    });
  }, [duration]);

  return ref;
};

// Scale on hover
export const useScaleHover = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    const onMouseEnter = () => {
      gsap.to(element, {
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const onMouseLeave = () => {
      gsap.to(element, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    element.addEventListener('mouseenter', onMouseEnter);
    element.addEventListener('mouseleave', onMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', onMouseEnter);
      element.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return ref;
};

// Text color transition on color change
export const useColorTransition = (targetColor: string, duration: number = 0.6) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      color: targetColor,
      duration,
      ease: 'power2.inOut',
    });
  }, [targetColor, duration]);

  return ref;
};

// Background color transition
export const useBgColorTransition = (targetColor: string, duration: number = 0.6) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.to(ref.current, {
      backgroundColor: targetColor,
      duration,
      ease: 'power2.inOut',
    });
  }, [targetColor, duration]);

  return ref;
};

// Slide in from left
export const useSlideInLeft = (delay: number = 0) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 0.8, delay, ease: 'power3.out' }
    );
  }, [delay]);

  return ref;
};

// Slide in from right
export const useSlideInRight = (delay: number = 0) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      { opacity: 0, x: 100 },
      { opacity: 1, x: 0, duration: 0.8, delay, ease: 'power3.out' }
    );
  }, [delay]);

  return ref;
};

// Bounce animation
export const useBounce = (shouldBounce: boolean = true) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || !shouldBounce) return;

    gsap.to(ref.current, {
      y: -20,
      duration: 0.4,
      repeat: 1,
      yoyo: true,
      ease: 'power2.out',
    });
  }, [shouldBounce]);

  return ref;
};

// Type-writer effect for text
export const useTypeWriter = (text: string, duration: number = 2) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const textElement = ref.current as HTMLElement;
    const chars = text.split('');

    gsap.to({}, {
      duration,
      ease: 'none',
      onUpdate: function () {
        const progress = this.progress();
        const displayText = chars.slice(0, Math.floor(progress * chars.length)).join('');
        textElement.textContent = displayText;
      },
    });
  }, [text, duration]);

  return ref;
};

// Shake animation (on error/alert)
export const useShake = (shouldShake: boolean = false) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || !shouldShake) return;

    gsap.to(ref.current, {
      x: -10,
      duration: 0.1,
      repeat: 5,
      yoyo: true,
      ease: 'power1.inOut',
    });
  }, [shouldShake]);

  return ref;
};
