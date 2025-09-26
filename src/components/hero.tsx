import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleBackground from '@/components/particle-background';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Greeting */}
          <motion.div
            variants={itemVariants}
            className="space-y-2"
          >
            <p className="text-lg text-muted-foreground">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Kailash Choudhary
            </h1>
          </motion.div>

          {/* Animated Title */}
          <motion.div
            variants={itemVariants}
            className="h-20 flex items-center justify-center"
          >
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-2xl md:text-4xl font-semibold text-foreground"
            >
              <motion.span
                initial={{ display: 'inline-block', width: 0 }}
                animate={{ width: 'auto' }}
                transition={{ delay: 1.5, duration: 1.5, ease: 'easeInOut' }}
                className="overflow-hidden whitespace-nowrap border-r-2 border-primary"
              >
                Full Stack Developer
              </motion.span>
            </motion.h2>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            I craft beautiful, functional, and user-centered digital experiences
            that make a lasting impact.
          </motion.p>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center space-x-4"
          >
            {[
              { icon: Github, label: 'GitHub', href: 'https://github.com/KAILASH-C12' },
              { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/kailashchoudhary44' },
              { icon: Mail, label: 'Email', href: 'mailto:kc3737381@gmail.com?subject=Hello&body=I saw your portfolio!' },
            ].map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-full bg-muted/50 backdrop-blur-sm border border-border hover:bg-primary/20 hover:border-primary/50 transition-colors duration-300"
                aria-label={label}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full font-medium"
              >
                View My Work
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 rounded-full font-medium group"
              >
                <Download size={16} className="mr-2 group-hover:animate-bounce" />
                Download CV
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={() => scrollToSection('about')}
          className="p-2 rounded-full bg-muted/50 backdrop-blur-sm border border-border hover:bg-primary/20 hover:border-primary/50 transition-colors duration-300"
          aria-label="Scroll to next section"
        >
          <ArrowDown size={20} />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;