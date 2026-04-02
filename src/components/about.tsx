import React from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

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

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:w-1/3"
          >
            <div className="relative group cursor-none">
              {/* Animated Border Ring */}
              <motion.div
                animate={{
                  rotate: 360,
                  transition: { duration: 10, repeat: Infinity, ease: "linear" }
                }}
                className="absolute -inset-4 border-2 border-dashed border-accent/30 rounded-full"
              />
              <motion.div
                animate={{
                  rotate: -360,
                  transition: { duration: 15, repeat: Infinity, ease: "linear" }
                }}
                className="absolute -inset-8 border border-dashed border-secondary/20 rounded-full"
              />
              
              <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto rounded-full overflow-hidden border-4 border-accent/20 backdrop-blur-sm shadow-2xl shadow-accent/20 transition-all duration-500 group-hover:border-accent">
                <img
                  src={new URL('../assets/about.png', import.meta.url).href}
                  alt="Kailash Choudhary"
                  className="w-full h-full object-cover transition-all duration-700 scale-110 group-hover:scale-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/400?text=Kailash+Choudhary";
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-2/3 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-accent font-heading text-xl font-semibold tracking-wide">About Me</h3>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
                Crafting Digital Experiences with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Code and Creativity.</span>
              </h2>
            </div>

            <div className="space-y-6 text-foreground/80 text-lg leading-relaxed max-w-2xl">
              <p>
                I am <span className="text-foreground font-semibold">Kailash Choudhary</span>, a Full Stack Developer and AI enthusiast currently pursuing my 
                B.Tech in Computer Science Engineering at Lovely Professional University.
              </p>
              <p>
                My journey in tech is driven by a passion for building scalable, high-performance applications. 
                With a strong foundation in <span className="text-accent">Data Structures and Algorithms</span>, 
                I enjoy solving complex problems and optimizing system architectures.
              </p>
              <p>
                I specialize in modern web technologies and have a deep interest in <span className="text-secondary">DevOps, AI/ML, and Agile methodologies</span>. 
                Whether it's building real-time collaboration tools or AI-powered SaaS platforms, I strive for excellence in every line of code.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-border/50">
              {[
                { label: 'Experience', value: 'Internship' },
                { label: 'Projects', value: '10+' },
                { label: 'DSA Solved', value: '700+' },
              ].map((stat, i) => (
                <MagneticButton key={stat.label}>
                  <div className="space-y-1">
                    <p className="text-foreground/50 text-sm uppercase tracking-wider">{stat.label}</p>
                    <p className="text-foreground font-heading font-bold text-2xl">{stat.value}</p>
                  </div>
                </MagneticButton>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />
    </section>
  );
};

export default About;