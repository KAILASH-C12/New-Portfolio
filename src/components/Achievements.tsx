import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Target, Users } from 'lucide-react';

const achievements = [
  {
    title: "700+ DSA Problems Solved",
    description: "Across LeetCode, CodeChef, Codeforces, and GFG.",
    icon: Target,
    stats: "700+",
    color: "text-blue-500"
  },
  {
    title: "Global Rank 335 in CodeChef",
    description: "Secured a top global rank in Starters 220 contest.",
    icon: Trophy,
    stats: "Rank 335",
    color: "text-yellow-500"
  },
  {
    title: "5★ in Java & C++",
    description: "HackerRank proficiency badges in core languages.",
    icon: Star,
    stats: "5 Stars",
    color: "text-purple-500"
  },
  {
    title: "CP Batch Selection",
    description: "Selected for Competitive Programming batch after interview.",
    icon: Users,
    stats: "Top Batch",
    color: "text-green-500"
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-heading font-semibold tracking-widest uppercase text-sm mb-4"
          >
            Milestones
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold text-foreground"
          >
            Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">Excellence.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="h-full p-8 rounded-3xl bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 relative group overflow-hidden hover:scale-105 hover:shadow-xl hover:shadow-accent/20">
                <div className={`p-4 rounded-2xl bg-white/5 w-fit mb-6 ${item.color} group-hover:scale-110 transition-transform duration-500`}>
                  <item.icon size={28} />
                </div>
                
                <h4 className="text-3xl font-heading font-bold text-foreground mb-2">{item.stats}</h4>
                <h5 className="text-lg font-bold text-foreground/90 mb-4">{item.title}</h5>
                <p className="text-sm text-foreground/50 leading-relaxed">{item.description}</p>
                
                <div className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 group-hover:scale-125 transition-all duration-500">
                  <item.icon size={100} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
