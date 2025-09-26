import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Code as Code2, Database, Smartphone, Cloud, Paintbrush, Settings, Globe, Cpu, Monitor, Layers, Computer, GraduationCap } from 'lucide-react';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Monitor,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React/Next.js', level: 65 },
        { name: 'TypeScript', level: 50 },
        { name: 'Tailwind CSS', level: 80 },
        { name: 'JavaScript', level: 70 },
      ],
    },
    {
      title: 'Backend Development',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 60 },
        { name: 'Express.js', level: 65 },
        { name: 'PostgreSQL', level: 65 },
        { name: 'MongoDB', level: 70 },
      ],
    },
    {
      title: 'Problem Solving',
      icon: Computer,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Java', level: 75 },
        { name: 'C++', level: 70 },
        { name: 'Python', level: 60 },
        { name: 'C', level: 65 },
      ],
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'AWS/Azure', level: 40 },
        { name: 'Docker', level: 35 },
        { name: 'Kubernetes', level: 15 },
        { name: 'CI/CD', level: 10 },
      ],
    },
    {
      title: 'Certifications',
      icon: GraduationCap,
      color: 'from-pink-500 to-rose-500',
      skills: [
        { name: 'OCI Generative AI', level: 90 },
        { name: 'MongoDB Node.js', level: 70 },
        { name: 'DSA in Java', level: 80 },
        { name: 'Python for Data Science AI', level: 70 },
      ],
    },
    {
      title: 'Tools & Others',
      icon: Settings,
      color: 'from-gray-600 to-gray-800',
      skills: [
        { name: 'Git/GitHub', level: 85 },
        { name: 'VS Code', level: 85 },
        { name: 'Postman API', level: 75 },
        { name: 'Supabase', level: 70 },
      ],
    },
  ];

  const technologies = [
    'React', 'Next.js', 'JavaScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB',
    'AWS', 'Docker', 'TypeScript', 'Postman API', 'Express.js', 'Figma', 'Tailwind CSS',
    'Framer Motion', 'Supabase', 'Neon', 'Redux', 'Clerk AI', 'Firebase',
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              My <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Technologies and tools I work with to bring ideas to life
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-6 space-y-4">
                    {/* Category Header */}
                    <div className="flex items-center space-x-3">
                      <motion.div
                        className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                      >
                        <category.icon size={20} className="text-white" />
                      </motion.div>
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skills List */}
                    <div className="space-y-4">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                          transition={{ 
                            delay: categoryIndex * 0.2 + skillIndex * 0.1,
                            duration: 0.6 
                          }}
                          className="space-y-2"
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{skill.name}</span>
                            <span className="text-xs text-muted-foreground">{skill.level}%</span>
                          </div>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={inView ? { width: '100%' } : { width: 0 }}
                            transition={{ 
                              delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                              duration: 0.8,
                              ease: 'easeOut'
                            }}
                          >
                            <Progress 
                              value={inView ? skill.level : 0} 
                              className="h-2"
                            />
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Technologies Cloud */}
          <motion.div variants={itemVariants} className="text-center space-y-8">
            <h3 className="text-2xl font-semibold">Technologies I Work With</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: 1.5 + index * 0.05 }}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -5,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Badge 
                    variant="outline" 
                    className="px-4 py-2 text-sm font-medium bg-card/50 backdrop-blur-sm border-border/50 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
                  >
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;