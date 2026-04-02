import { motion } from 'framer-motion';
import { Briefcase, MapPin, Award, ExternalLink, Github } from 'lucide-react';

const Internship = () => {
  return (
    <section id="internship" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent font-heading font-semibold tracking-widest uppercase text-sm"
          >
            My Journey
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mt-2"
          >
            Internship <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Experience.</span>
          </motion.h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative"
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-3xl blur-xl" />

            <div className="relative p-8 md:p-12 rounded-3xl bg-card border border-border/50 hover:border-accent/30 transition-all duration-500 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase size={24} className="text-accent flex-shrink-0" />
                    <div className="px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-widest">
                      AI & Data Analytics Intern
                    </div>
                  </div>

                  <h3 className="text-3xl font-heading font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    Edunet Foundation – QUICKAI
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-4 text-foreground/60 mb-2 text-sm">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={16} className="text-accent/60" /> Remote
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Award size={16} className="text-accent/60" /> SaaS Platform
                    </span>
                  </div>
                </div>

                <div className="md:text-right flex-shrink-0">
                  <p className="text-sm text-foreground/50 font-medium">July 2025 – Aug 2025</p>
                </div>
              </div>

              <div className="space-y-4 text-foreground/70 leading-relaxed mb-8">
                <p className="text-base">
                  Built a specialized SaaS platform offering AI content generation, resume analysis, and image background removal using Google Gemini and ClipDrop APIs. The platform served over 100 concurrent users with secure authentication and high-performance database management.
                </p>
                
                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm font-semibold text-foreground mb-2">Key Accomplishments:</p>
                  <ul className="space-y-2 text-sm text-foreground/70">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">→</span>
                      <span>Implemented secure authentication with Clerk and database management with Neon (PostgreSQL)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">→</span>
                      <span>Optimized platform to handle high concurrent user loads with responsive UI</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">→</span>
                      <span>Integrated multiple third-party APIs for AI-powered features</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-3">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {['React.js', 'Express.js', 'Node.js', 'PostgreSQL', 'Neon', 'Clerk', 'Google Gemini', 'ClipDrop'].map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-full bg-background/50 border border-border/50 text-foreground/70 text-xs font-medium hover:bg-accent/10 hover:border-accent/30 transition-all cursor-default">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Proof Section */}
              <div className="mt-8 pt-8 border-t border-border/50">
                <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-4">Proof & Verification</p>
                <div className="flex flex-wrap gap-3">
                  <motion.a
                    href="https://github.com/KAILASH-C12/QUICKAI"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2.5 rounded-lg bg-foreground/5 border border-border/50 hover:border-accent/50 text-foreground/80 hover:text-accent font-medium text-sm flex items-center gap-2 transition-all duration-300 group"
                  >
                    <Github size={16} className="group-hover:scale-110 transition-transform" />
                    View GitHub
                  </motion.a>

                  <motion.a
                    href="https://quickai-lac.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2.5 rounded-lg bg-accent/10 border border-accent/30 hover:border-accent/50 text-accent font-medium text-sm flex items-center gap-2 transition-all duration-300 group"
                  >
                    <ExternalLink size={16} className="group-hover:scale-110 transition-transform" />
                    Live Project
                  </motion.a>

                  <motion.a
                    href="https://www.linkedin.com/in/kailashchoudhary44/overlay/Position/2720411330/treasury/?profileId=ACoAAEMWNlMB6Uqw1kTpBTxdJ_UnAGLmR95nF3A"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2.5 rounded-lg bg-foreground/5 border border-border/50 hover:border-accent/50 text-foreground/80 hover:text-accent font-medium text-sm flex items-center gap-2 transition-all duration-300 group"
                  >
                    <Award size={16} className="group-hover:scale-110 transition-transform" />
                    Certificate
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center text-foreground/60 max-w-2xl mx-auto"
        >
          <p className="text-sm leading-relaxed">
            This internship experience solidified my understanding of full-stack development, cloud technologies, and building scalable applications. I'm enthusiastic about applying these skills to drive innovation and create impactful solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Internship;
