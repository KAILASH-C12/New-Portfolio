import React from 'react';
import { motion } from 'framer-motion';
import { GitHubCalendar } from 'react-github-calendar';
import { Github, Code2, ExternalLink, Star, Trophy, CheckCircle2, Award, Calendar } from 'lucide-react';

const profilePic = new URL('../assets/mainpic.png', import.meta.url).href;

/* ── Platform stat cards — data from your actual profiles ── */
const platformCards = [
  {
    platform: 'GitHub',
    username: 'KAILASH-C12',
    href: 'https://github.com/KAILASH-C12',
    color: '#39d353',
    bgColor: 'rgba(57,211,83,0.08)',
    borderColor: 'rgba(57,211,83,0.2)',
    stats: [
      { label: 'Public Repos', value: '30+', icon: Code2 },
      { label: 'Contributions', value: '40+', icon: CheckCircle2 },
    ],
    badges: ['Open Source', 'Active 2025', 'Javascript · React'],
  },
  {
    platform: 'Coding',
    username: '@snow_zer',
    href: 'https://codolio.com/profile/snow_zer',
    color: '#F4A01C',
    bgColor: 'rgba(244,160,28,0.08)',
    borderColor: 'rgba(244,160,28,0.2)',
    stats: [
      { label: 'Questions Solved', value: '843', icon: CheckCircle2 },
      { label: 'Active Days', value: '310', icon: Calendar },
    ],
    badges: ['Daily Active', 'Long Challenge', 'Starters'],
  },
  {
    platform: 'LeetCode',
    username: 'KAILASH-C12',
    href: 'https://leetcode.com/KAILASH-C12',
    color: '#FFA116',
    bgColor: 'rgba(255,161,22,0.08)',
    borderColor: 'rgba(255,161,22,0.2)',
    stats: [
      { label: 'Problems Solved', value: '400', icon: CheckCircle2 },
      { label: 'Global Rank', value: '#254619', icon: Trophy },
    ],
    badges: ['Easy 162', 'Medium 210', 'Hard 28'],
  },
  {
    platform: 'Codeforces',
    username: 'KAILASH-C12',
    href: 'https://codeforces.com/profile/KAILASH-C12',
    color: '#1F8DD6',
    bgColor: 'rgba(31,141,214,0.08)',
    borderColor: 'rgba(31,141,214,0.2)',
    stats: [
      { label: 'Contests', value: '3+', icon: Trophy },
      { label: 'Global Rank', value: 'Pupil', icon: Star },
    ],
    badges: ['Time Complexity', 'Actively Participating', 'CP Templates'],
  },
];

const Heatmaps = () => {
  return (
    <section id="heatmaps" className="py-20 bg-card/10">
      <div className="container mx-auto px-6 max-w-6xl">

        {/* ── Section Header ─────────────────────────────────────── */}
        <div className="mb-12 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-heading font-semibold tracking-widest uppercase text-xs mb-3"
          >
            Consistency
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-foreground"
          >
            Coding{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              Activity.
            </span>
          </motion.h2>
        </div>

        <div className="flex flex-col gap-5">

          {/* ── GitHub Contribution Heatmap ─────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl bg-card border border-white/5 backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 px-6 pt-5 pb-4 border-b border-white/5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/10">
                <Github className="text-accent" size={16} />
              </div>
              <div>
                <h4 className="text-sm font-heading font-bold text-foreground leading-none">GitHub Contributions</h4>
                <p className="text-xs text-foreground/40 mt-0.5">Live activity · KAILASH-C12</p>
              </div>
            </div>
            <div
              className="px-6 py-6 overflow-x-auto"
              style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(255,255,255,0.08) transparent' }}
            >
              <div className="min-w-max mx-auto">
                <GitHubCalendar
                  username="KAILASH-C12"
                  colorScheme="dark"
                  blockSize={14}
                  blockMargin={4}
                  fontSize={12}
                  theme={{
                    dark: ['#1a1f2e', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* ── Bottom Row: LeetCode card + Platform Stats ─────────── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">

            {/* LeetCode Stats image card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-card border border-white/5 backdrop-blur-sm flex flex-col"
            >
              <div className="flex items-center gap-3 px-6 pt-5 pb-4 border-b border-white/5">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-yellow-500/10">
                  <Code2 className="text-yellow-400" size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-heading font-bold text-foreground leading-none">LeetCode Stats</h4>
                  <p className="text-xs text-foreground/40 mt-0.5">Live problem-solving progress</p>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-center p-5">
                <img
                  src="https://leetcard.jacoblin.cool/KAILASH-C12?theme=dark&font=Inter&ext=activity"
                  alt="LeetCode Stats"
                  className="w-full h-auto rounded-xl"
                  style={{ maxHeight: '340px', objectFit: 'contain' }}
                />
              </div>
            </motion.div>

            {/* Platform Stat Cards 2×2 */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-3"
            >
              <div className="grid grid-cols-2 gap-3 flex-1">
                {platformCards.map((card, i) => (
                  <motion.a
                    key={card.platform}
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.93 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.07 * i }}
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                    className="rounded-xl p-4 border flex flex-col gap-3 group cursor-pointer no-underline"
                    style={{
                      backgroundColor: card.bgColor,
                      borderColor: card.borderColor,
                    }}
                  >
                    {/* Header: profile pic + platform name */}
                    <div className="flex items-center gap-2.5">
                      <img
                        src={profilePic}
                        alt="Kailash"
                        className="w-9 h-9 rounded-full object-cover object-top border-2 flex-shrink-0"
                        style={{ borderColor: card.color }}
                      />
                      <div className="min-w-0">
                        <div
                          className="text-xs font-bold leading-none truncate"
                          style={{ color: card.color }}
                        >
                          {card.platform}
                        </div>
                        <div className="text-[10px] text-foreground/50 mt-0.5 truncate">
                          {card.username}
                        </div>
                      </div>
                      <ExternalLink
                        size={12}
                        className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-60 transition-opacity"
                        style={{ color: card.color }}
                      />
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-2 gap-2">
                      {card.stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col gap-0.5">
                          <span
                            className="text-lg font-bold leading-none font-heading"
                            style={{ color: card.color }}
                          >
                            {stat.value}
                          </span>
                          <span className="text-[9px] text-foreground/50 leading-tight">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1 mt-auto">
                      {card.badges.map((badge) => (
                        <span
                          key={badge}
                          className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                          style={{
                            backgroundColor: `${card.color}18`,
                            color: card.color,
                            border: `1px solid ${card.color}30`,
                          }}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Heatmaps;
