import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [isPointer, setIsPointer] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [enabled, setEnabled] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 30, stiffness: 800 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const updateEnabled = () => {
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      setEnabled(hasFinePointer && noReducedMotion && window.innerWidth >= 1024);
    };

    updateEnabled();
    window.addEventListener('resize', updateEnabled);
    return () => window.removeEventListener('resize', updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) {
      setIsPointer(false);
      setIsActive(false);
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      
      const target = e.target as HTMLElement;
      const isClickable = Boolean(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a')
      );
      
      setIsPointer(isClickable);
    };

    const handleMouseDown = () => setIsActive(true);
    const handleMouseUp = () => setIsActive(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      {/* Main cursor dot - sleek and small */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
          x: '-50%',
          y: '-50%',
        }}
      >
        <div
          className={`relative transition-all duration-200 ${
            isPointer ? 'w-5 h-5' : 'w-3 h-3'
          }`}
        >
          {/* Outer ring */}
          <div
            className={`absolute inset-0 border rounded-full pointer-events-none transition-all ${
              isPointer
                ? 'border-accent border-2'
                : 'border-accent/50 border'
            }`}
            style={{
              transform: isActive ? 'scale(0.8)' : 'scale(1)',
            }}
          />

          {/* Inner dot */}
          <div
            className={`absolute inset-1 rounded-full transition-all ${
              isPointer ? 'bg-accent' : 'bg-accent/70'
            }`}
            style={{
              transform: isActive ? 'scale(1.2)' : 'scale(1)',
            }}
          />
        </div>
      </motion.div>

      {/* Subtle glow effect on hover only */}
      {isPointer && (
        <motion.div
          className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998]"
          style={{
            width: 40,
            height: 40,
            background: 'radial-gradient(circle, rgba(74, 144, 226, 0.15) 0%, transparent 70%)',
            translateX: cursorXSpring,
            translateY: cursorYSpring,
            x: '-50%',
            y: '-50%',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </>
  );
};

export default CustomCursor;
