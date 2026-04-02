import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Download } from 'lucide-react';
import gsap from 'gsap';
import GradientText from './GradientText';
import ElectricBorder from './ElectricBorder';

const heroImageSrc = new URL('../assets/mainpic.png', import.meta.url).href;

function ParticleBackground() {
  const ref = useRef<THREE.Points>(null!);
  const [sphere] = useState(() => {
    const positions = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      const r = 1.5;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  });

  useFrame((_, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00d4ff"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

const roles = [
  'Full Stack Developer',
  'Competitive Programmer',
  'DevOps Enthusiast',
  'Agile Methodology Practitioner',
];

const MagneticButton = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.5);
    y.set((e.clientY - centerY) * 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseXSpring, y: mouseYSpring }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [accentColor, setAccentColor] = useState('#4A90E2');
  const [imageLoaded, setImageLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Get accent color from CSS variables
    const getAccentColor = () => {
      const root = document.documentElement;
      const accentHex = getComputedStyle(root).getPropertyValue('--color-accent').trim();
      if (accentHex) {
        setAccentColor(accentHex);
      }
    };

    getAccentColor();

    // Listen for theme changes
    const observer = new MutationObserver(getAccentColor);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Preload hero image so first paint is faster and avoids late pop-in.
    const img = new Image();
    img.src = heroImageSrc;
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    // GSAP Entrance
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.5
      });
    }, heroRef);

    return () => {
      clearInterval(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden pt-24 pb-10 sm:pt-24 sm:pb-12">
      {/* Three.js Background */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 1] }}
          dpr={[1, 1.5]}
          gl={{ antialias: false, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ParticleBackground />
          </Suspense>
        </Canvas>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left space-y-6 hero-content"
          >
            <h2 className="text-accent font-medium tracking-widest uppercase text-sm md:text-base">
              Welcome to my universe
            </h2>
            <h1 className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-heading font-bold text-foreground tracking-tight leading-tight">
              KAILASH <br />
              <GradientText
                colors={['#4A90E2', '#B0A0FF', '#4A90E2']}
                animationSpeed={8}
                className="text-4xl sm:text-5xl md:text-7xl xl:text-8xl font-heading font-bold"
              >
                CHOUDHARY
              </GradientText>
            </h1>

            <div className="h-12 flex items-center justify-center lg:justify-start">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-xl md:text-3xl text-foreground/80 font-medium"
                >
                  {roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
              <MagneticButton>
                <motion.a
                  href="#projects"
                  className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-accent hover:bg-accent/80 text-background font-bold rounded-2xl flex items-center gap-2 group transition-all"
                >
                  View Projects
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.a>
              </MagneticButton>
              <MagneticButton>
                <motion.a
                  href="https://drive.google.com/file/d/1Go3hgaviCo_Zpbz3bBWE4k8uXhrSn66b/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 border border-accent/20 hover:border-accent text-accent font-bold rounded-2xl flex items-center gap-2 transition-all bg-accent/5 backdrop-blur-sm"
                >
                  Download Resume
                  <Download size={20} />
                </motion.a>
              </MagneticButton>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-5 sm:gap-6 mt-10 sm:mt-12">
              {[
                { icon: Github, href: 'https://github.com/KAILASH-C12', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/kailashchoudhary44', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:kc3737381@gmail.com', label: 'Email' },
              ].map((social, i) => (
                <MagneticButton key={social.label}>
                  <motion.a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 10, color: 'var(--accent)' }}
                    className="text-foreground/60 transition-colors inline-block"
                    title={social.label}
                  >
                    <social.icon size={28} />
                  </motion.a>
                </MagneticButton>
              ))}
            </div>

            {/* Scroll Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="pt-12 hidden lg:flex items-center gap-4 text-foreground/30 text-xs font-bold uppercase tracking-[0.2em]"
            >
              <div className="w-12 h-px bg-foreground/20" />
              Scroll Down
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-5 h-8 border-2 border-foreground/20 rounded-full flex justify-center p-1"
              >
                <div className="w-1 h-1 bg-accent rounded-full" />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative lg:flex-1 flex justify-center items-center hero-image"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px]">
              {/* Decorative Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-2 border-dashed border-accent/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 border border-dashed border-secondary/10 rounded-full"
              />
              
              {/* Glowing Background - Brightened */}
              <div className="absolute inset-8 bg-gradient-to-tr from-accent/50 to-secondary/50 blur-[60px] rounded-full animate-pulse" />
              
              {/* Electric Border Image Container */}
              <ElectricBorder
                color={accentColor}
                speed={0.8}
                chaos={0.12}
                borderRadius={48}
                className="w-full h-full"
                style={{ width: '100%', height: '100%' }}
              >
                <div className="relative w-full h-full rounded-[3rem] overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={heroImageSrc}
                  alt="Kailash Choudhary"
                  width={900}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  onLoad={() => setImageLoaded(true)}
                  className={`w-full h-full object-cover transition-all duration-500 hover:scale-110 rounded-[3rem] ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/600?text=KC";
                  }}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800" />
                )}
                </div>
              </ElectricBorder>

              {/* Float Tags */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 px-6 py-2 bg-background/80 backdrop-blur-xl border border-border/30 rounded-full text-accent font-bold shadow-lg"
              >
                700+ DSA
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 px-6 py-2 bg-background/80 backdrop-blur-xl border border-border/30 rounded-full text-foreground font-bold shadow-lg"
              >
                Full Stack
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-background/20 to-background z-[1]" />
    </section>
  );
};

export default Hero;