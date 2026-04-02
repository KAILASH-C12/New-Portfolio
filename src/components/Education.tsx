import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const educationData = [
  {
    type: 'Degree',
    title: 'B.Tech in Computer Science Engineering',
    institution: 'Lovely Professional University, Punjab',
    duration: 'Aug 2023 – Present',
    result: 'Current CGPA: 7.85',
    icon: GraduationCap,
    location: 'Phagwara, Punjab'
  },
  {
    type: 'Intermediate (12th)',
    title: 'Science Stream (PCM)',
    institution: "Little Angel's Hr. Sec. School, Kathua",
    duration: 'Apr 2021 – Mar 2023',
    result: 'Percentage: 87.6%',
    icon: School,
    location: 'Kathua, J&K'
  },
  {
    type: 'Matriculation (10th)',
    title: 'High School',
    institution: "Little Angel's Hr. Sec. School, Kathua",
    duration: 'Apr 2019 – Mar 2021',
    result: 'Percentage: 78.8%',
    icon: School,
    location: 'Kathua, J&K'
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-accent font-heading font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Academic Foundation
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Education.</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-12 pb-16 last:pb-0 group"
            >
              {/* Vertical Line Segment */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 to-transparent transform -translate-x-1/2 group-last:h-12" />
              
              {/* Timeline Dot */}
              <div className="absolute left-6 top-0 w-6 h-6 rounded-full bg-card border-2 border-accent transform -translate-x-1/2 z-10 flex items-center justify-center group-hover:scale-125 transition-transform duration-300">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>

              <div className="p-8 rounded-3xl bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 shadow-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-white/5 text-accent w-fit">
                    <edu.icon size={28} />
                  </div>
                  <div className="flex flex-col md:items-end">
                    <span className="flex items-center gap-2 text-foreground/40 text-sm">
                      <Calendar size={14} /> {edu.duration}
                    </span>
                    <span className="flex items-center gap-2 text-foreground/40 text-sm mt-1">
                      <MapPin size={14} /> {edu.location}
                    </span>
                  </div>
                </div>

                <h3 className="text-2xl font-heading font-bold text-foreground mb-2 leading-tight">
                  {edu.title}
                </h3>
                <h4 className="text-lg font-bold text-accent/80 mb-6 font-heading">
                  {edu.institution}
                </h4>

                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground/5 w-fit border border-foreground/10 text-foreground font-bold">
                  <CheckCircle2 className="text-emerald-500" size={18} />
                  {edu.result}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
