import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { FaReact, FaNodeJs, FaDocker, FaCode } from 'react-icons/fa';
import { SiExpress, SiPostgresql, SiRedis, SiWebrtc, SiMongodb, SiTailwindcss, SiTypescript, SiFirebase, SiRedux, SiOpenai, SiNextdotjs, SiJsonwebtokens } from 'react-icons/si';
import GradientText from './GradientText';

const techIcons: Record<string, React.ElementType> = {
  "React.js": FaReact,
  "Node.js": FaNodeJs,
  "Express.js": SiExpress,
  "PostgreSQL": SiPostgresql,
  "Redis": SiRedis,
  "WebRTC": SiWebrtc,
  "Yjs": FaCode,
  "Docker": FaDocker,
  "MongoDB": SiMongodb,
  "Tailwind CSS": SiTailwindcss,
  "Clerk": FaCode,
  "TypeScript": SiTypescript,
  "Firebase": SiFirebase,
  "Redux": SiRedux,
  "OpenAI API": SiOpenai,
  "JWT Auth": SiJsonwebtokens,
  "Next.js": SiNextdotjs
};

const projects = [
  {
    title: "Remote Work Collaboration Suite",
    date: "March 2026",
    description: "A comprehensive real-time collaboration platform featuring document editing, video calls, interactive whiteboards, task boards, and team chat for seamless remote workflows.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Redis", "WebRTC", "Yjs", "Docker"],
    github: "https://github.com/KAILASH-C12",
    live: "",
    image: "/images/RemoteSuite.png",
    details: [
      "CRDT implementation via Yjs for real-time document sync",
      "WebRTC for low-latency peer-to-peer video calls (10+ peers)",
      "Sub-200ms latency optimized with Redis and WebSockets"
    ]
  },
  {
    title: "LeatherCAD - Leather Design Simulation",
    date: "November 2025",
    description: "Full-stack simulation platform for custom leather product design. features advanced state management for product customization and integrated ordering workflows.",
    tech: ["React.js", "Express.js", "Node.js", "MongoDB", "Tailwind CSS", "Clerk"],
    github: "https://github.com/KAILASH-C12/LeatherCAD",
    live: "https://leather-cad.vercel.app/",
    image: "/images/LeatherCAD.png",
    details: [
      "Role-based dashboards for Users, Designers, and Admins",
      "Dynamic 2D/3D product preview engine",
      "Secure authentication and payment gateway integration"
    ]
  },
  {
    title: "ProdHouse",
    date: "January 2026",
    description: "Modern production house management platform enabling seamless project tracking, resource allocation, and team collaboration for creative teams and production workflows.",
    tech: ["React.js", "TypeScript", "Firebase", "Tailwind CSS", "Redux"],
    github: "https://github.com/KAILASH-C12/ProdHouse-Animated",
    live: "https://prod-house-animated.vercel.app/",
    image: "/images/prodhouse.png",
    details: [
      "Real-time project status tracking and updates",
      "Team collaboration with task assignment system",
      "Resource management and scheduling tools"
    ]
  },
  {
    title: "Smart Resume Maker",
    date: "February 2025",
    description: "AI-powered resume builder that helps users create professional, ATS-optimized resumes with intelligent suggestions and real-time preview capabilities.",
    tech: ["React.js", "Node.js", "OpenAI API", "MongoDB", "JWT Auth"],
    github: "https://github.com/KAILASH-C12/Smart-Resume-Maker",
    live: "https://v0-smart-resume-builder-phi.vercel.app/",
    image: "/images/smartresume.png",
    details: [
      "AI-powered content suggestions and optimization",
      "ATS-optimized template designs",
      "Real-time preview and PDF export functionality"
    ]
  },
  {
    title: "Quick AI",
    date: "December 2025",
    description: "Intelligent AI assistant platform providing quick answers, code generation, and productivity enhancement tools with a beautiful, intuitive interface.",
    tech: ["React.js", "TypeScript", "OpenAI API", "Tailwind CSS", "Next.js"],
    github: "https://github.com/KAILASH-C12",
    live: "https://quickai-lac.vercel.app/",
    image: "/images/quickai.png",
    details: [
      "Real-time AI response streaming",
      "Multi-modal support (text, code, images)",
      "Conversation history and bookmarking"
    ]
  }
];

const Projects = () => {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-4">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-heading font-semibold tracking-widest uppercase text-sm"
            >
              Portfolio
            </motion.h3>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-heading font-bold text-foreground"
            >
              Featured <GradientText
                colors={['#4A90E2', '#B0A0FF', '#4A90E2']}
                animationSpeed={8}
                className="text-4xl md:text-5xl font-heading font-bold"
              >
                Projects.
              </GradientText>
            </motion.h2>
          </div>
          
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            href="https://github.com/KAILASH-C12"
            target="_blank"
            className="flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors group"
          >
            View all on GitHub <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {projects.map((project, idx) => {
            const isLastOdd = idx === projects.length - 1 && projects.length % 2 !== 0;
            return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className={isLastOdd ? 'xl:col-span-2 xl:w-[calc(50%-1.5rem)] xl:mx-auto w-full' : ''}
            >
              <div 
                className={`relative rounded-3xl overflow-hidden bg-card border backdrop-blur-xl transition-all duration-500 group h-full flex flex-col ${
                  expandedIdx === idx 
                    ? 'border-accent/80 shadow-[0_0_30px_rgba(74,144,226,0.15)] scale-[1.02]' 
                    : 'border-border/30 hover:border-accent/50 hover:-translate-y-1'
                }`}
              >
                {/* Image Container */}
                <div 
                  className="relative aspect-[16/9] overflow-hidden bg-background/50 cursor-pointer"
                  onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://via.placeholder.com/800x450?text=${project.title}`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Content Container */}
                <div className="p-8 md:p-10 flex-1 flex flex-col">
                  <div 
                    className="cursor-pointer"
                    onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                  >
                    <div className="inline-flex px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest mb-6 w-fit">
                      {project.date}
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-foreground/70 text-base mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Details - collapsible on click */}
                  <AnimatePresence>
                    {expandedIdx === idx && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className="overflow-hidden mb-6 cursor-pointer"
                        onClick={() => setExpandedIdx(expandedIdx === idx ? null : idx)}
                      >
                        <div className="space-y-3 pb-2">
                          {project.details.map((detail, i) => (
                            <div key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                              <span>{detail}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(t => {
                      const Icon = techIcons[t] || FaCode;
                      return (
                        <div key={t} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-background/50 border border-border/40 text-foreground/70 hover:text-accent hover:border-accent/40 transition-colors text-xs font-medium group/tech">
                          <Icon className="text-[14px] group-hover/tech:scale-110 transition-transform" />
                          <span>{t}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-6 border-t border-border/30 mt-auto" onClickCapture={(e) => e.stopPropagation()}>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-accent/15 hover:bg-accent/30 border border-accent/40 hover:border-accent/70 text-accent rounded-lg transition-all duration-300 font-semibold text-sm shadow-sm hover:shadow-[0_0_20px_rgba(74,144,226,0.3)] cursor-pointer group/btn"
                    >
                      <Github size={16} className="group-hover/btn:scale-110 transition-transform duration-300" /> Code
                    </motion.a>
                    
                    <motion.a
                      href={project.live || '#'}
                      target={project.live ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!project.live) e.preventDefault();
                      }}
                      whileHover={project.live ? { scale: 1.05, y: -2 } : {}}
                      whileTap={project.live ? { scale: 0.95 } : {}}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg transition-all duration-300 font-semibold text-sm ${
                        project.live 
                          ? 'bg-accent hover:bg-accent/85 text-background shadow-sm hover:shadow-[0_0_20px_rgba(74,144,226,0.4)] cursor-pointer group/live-btn' 
                          : 'bg-accent/20 text-accent/50 cursor-not-allowed opacity-60'
                      }`}
                    >
                      <ExternalLink size={16} className={project.live ? 'group-hover/live-btn:scale-110 transition-transform duration-300' : ''} /> {project.live ? 'Live' : 'No Link'}
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;