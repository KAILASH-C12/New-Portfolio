import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Briefcase, GraduationCap, Coffee, Clock, Star } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const stats = [
    { icon: Briefcase, label: 'Projects Completed', value: '15+' },
    { icon: Clock, label: 'Learning Hours', value: '800+' },
    { icon: GraduationCap, label: 'Years Experience', value: '2+' },
    { icon: Star, label: 'Problem Solving', value: '600+' },
  ];

  const interests = [
    'Web Development',
    'Problem Solving',
    'Artificial Intelligence',
    'Machine Learning',
    'Cloud Computing',
    'DevOps',
    'Sports',
    'Gaming',
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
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
              About <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Passionate developer with a love for creating innovative solutions
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Text */}
            <motion.div variants={itemVariants} className="space-y-6">
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-0 space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600">
                      <User size={20} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold">My Story</h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    I’m a passionate full-stack developer with a strong foundation in modern web technologies and a growing expertise in Generative AI. My journey in technology began with a curiosity to solve real-world problems through code, and over the years it has evolved into a commitment to building innovative, scalable, and intelligent digital solutions.
                  </p>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    I specialize in designing and developing seamless user experiences while architecting robust backends that power them. Beyond web development, I leverage AI-driven tools and large language models to enhance workflows, automate processes, and create smarter applications.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    I believe in writing clean, maintainable code and creating user interfaces that are not only 
                    beautiful but also intuitive and accessible to everyone.
                  </p>
                </CardContent>
              </Card>

              {/* Interests */}
              <motion.div variants={itemVariants}>
                <h4 className="text-lg font-semibold mb-4">Interests & Hobbies</h4>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <motion.div
                      key={interest}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ delay: 1 + index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Badge variant="secondary" className="px-3 py-1">
                        {interest}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group"
                >
                  <Card className="p-6 h-full bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-300 hover:shadow-lg">
                    <CardContent className="p-0 text-center space-y-3">
                      <motion.div
                        className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 w-fit mx-auto"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.8 }}
                      >
                        <stat.icon size={24} className="text-white" />
                      </motion.div>
                      
                      <motion.div
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        className="space-y-1"
                      >
                        <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                          {stat.value}
                        </div>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;