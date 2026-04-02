import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Layers, 
  Database, 
  Wrench, 
  Cpu, 
  Terminal,
  Braces,
  Brain,
  Network,
  Monitor,
  Box
} from 'lucide-react';
import {
  SiPython,
  SiC,
  SiCplusplus,
  SiJavascript,
  SiPhp,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiReact,
  SiExpress,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiSupabase,
  SiWebrtc,
  SiGithubactions,
  SiJira,
  SiLangchain
} from 'react-icons/si';

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    skills: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'PHP'],
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Frameworks',
    icon: Layers,
    skills: ['HTML5', 'CSS3', 'TailwindCSS', 'NodeJS', 'ReactJS', 'ExpressJS', 'NextJS'],
    color: 'from-purple-500 to-pink-400'
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Neon'],
    color: 'from-green-500 to-emerald-400'
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['Git', 'Docker', 'Kubernetes', 'Jenkins', 'Supabase', 'WebRTC', 'GitHub Actions', 'Jira'],
    color: 'from-orange-500 to-yellow-400'
  },
  {
    title: 'Generative AI',
    icon: Cpu,
    skills: ['LLMs', 'Prompt Engineering', 'AI Agents', 'RAG Pipelines', 'LangChain'],
    color: 'from-red-500 to-orange-400'
  },
  {
    title: 'Core CS',
    icon: Terminal,
    skills: ['DBMS', 'OS', 'OOP', 'Cloud Computing', 'Computer Networks', 'DSA'],
    color: 'from-indigo-500 to-blue-400'
  }
];

const skillIcons: Record<string, React.ElementType> = {
  Java: Code2,
  Python: SiPython,
  C: SiC,
  'C++': SiCplusplus,
  JavaScript: SiJavascript,
  PHP: SiPhp,
  HTML5: SiHtml5,
  CSS3: SiCss,
  TailwindCSS: SiTailwindcss,
  NodeJS: SiNodedotjs,
  ReactJS: SiReact,
  ExpressJS: SiExpress,
  NextJS: SiNextdotjs,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Neon: Database,
  Git: SiGit,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Jenkins: SiJenkins,
  Supabase: SiSupabase,
  WebRTC: SiWebrtc,
  'GitHub Actions': SiGithubactions,
  Jira: SiJira,
  LLMs: Brain,
  'Prompt Engineering': Braces,
  'AI Agents': Cpu,
  'RAG Pipelines': Network,
  LangChain: SiLangchain,
  DBMS: Database,
  OS: Monitor,
  OOP: Box,
  'Cloud Computing': Cpu,
  'Computer Networks': Network,
  DSA: Braces
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center space-y-4">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-heading font-semibold tracking-widest uppercase text-sm"
          >
            Capabilities
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground"
          >
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Excellence.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="h-full"
            >
              <div className="h-full p-8 rounded-3xl bg-card/50 border border-white/5 backdrop-blur-sm group hover:border-accent/30 transition-all duration-500 glow-card hover:scale-105 hover:shadow-xl hover:shadow-accent/20">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                    <category.icon className="text-foreground group-hover:text-accent transition-colors" size={28} />
                  </div>
                </div>
                
                <h4 className="text-xl font-heading font-bold text-foreground mb-6 flex items-center gap-3">
                  {category.title}
                </h4>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => {
                    const SkillIcon = skillIcons[skill] || Code2;
                    return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-foreground/80 text-sm font-medium hover:bg-accent/10 hover:border-accent/30 hover:text-accent transition-all duration-300"
                    >
                      <SkillIcon className="text-[14px] opacity-90" />
                      <span>{skill}</span>
                    </span>
                  );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;