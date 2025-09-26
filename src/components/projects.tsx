import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Eye } from 'lucide-react';
import QUICKAI from '../assets/quickai.png';
import SMARTRES from '../assets/smartresume.png';
import IMDB from '../assets/imdb.png';
import PROPERTY from '../assets/property.png';
import HOSPITAL from '../assets/hospital.png';


const Projects = () => {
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

  const projects = [
    {
      title: 'Quick AI',
      description: 'A full-stack SaaS application using PERN, designed to help users generate AI-powered articles, blog titles, and images seamlessly. The app features secure authentication and subscription management via Clerk, a scalable PostgreSQL database hosted on Neon, image hosting through Cloudinary, and content generation powered by Google Gemini and ClipDrop APIs',
      image: QUICKAI,
      technologies: ['React', 'Node.js', 'PostgressAQL', 'Clerk AI', 'Neon', 'Cloudinary', 'Gemini', 'ClipDrop'],
      githubUrl: 'https://github.com/KAILASH-C12/QUICKAI',
      liveUrl: 'https://quickai-lac.vercel.app',
      category: 'Full Stack',
    },
    {
      title: 'Smart Resume Maker',
      description: 'A web application that allows users to create AI-assisted resumes and content effortlessly.The responsive React frontend ensures smooth interactions and an intuitive user experience.',
      image: SMARTRES,
      technologies: ['React.js', 'JavaScript', 'Tailwind', 'API Integration'],
      githubUrl: 'https://github.com/KAILASH-C12/Smart-Resume-Maker',
      liveUrl: 'https://v0-smart-resume-builder-phi.vercel.app/',
      category: 'Web App',
    },
    {
      title: 'Imdb Movies',
      description: 'Built a responsive movie listing website using React, Vite, and Axios, integrated with the TMDB API. The app features pagination for smooth navigation, a personal watchlist with add/remove functionality, and filters by genre, rating, and popularity',
      image: IMDB,
      technologies: ['React.js', 'React Router', 'TMDB API', 'Axios'],
      githubUrl: 'https://github.com/KAILASH-C12/Imdb_movies',
      liveUrl: '#',
      category: 'Web App',
    },
    {
      title: 'KC Property Market',
      description: 'A React-based web application for managing property listings, allowing users to add, delete, buy, and sell properties seamlessly. The app features a responsive and intuitive interface, dynamic state management, and efficient handling of property data',
      image: PROPERTY,
      technologies: ['React.js', 'Axios', 'Tailwind Css', 'React Router'],
      githubUrl: 'https://github.com/KAILASH-C12/propertymarket',
      liveUrl: '#',
      category: 'Web App',
    },
    {
      title: 'Hospital Hub',
      description: 'A Next.js web application provides a centralized platform for managing hospital services. Users can browse departments, book appointments, and access healthcare information seamlessly.',
      image: HOSPITAL,
      technologies: ['Next.js', 'Frontend', 'TypeScript', 'Redis'],
      githubUrl: 'https://github.com/KAILASH-C12/Hospital-Hub',
      liveUrl: 'https://v0-enhance-astonishing-website.vercel.app/',
      category: 'Web App',
    },
    {
      title: 'Xoom',
      description: 'A real-time web application that enables video calls, live chat, and collaborative whiteboarding. Users can communicate seamlessly while sharing ideas visually, making it ideal for team collaboration, online classes, and virtual meetings',
      image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Express.js', 'MongoDB', 'Docker' ,'Websockets' , 'Socket.io'],
      githubUrl: '#',
      liveUrl: '#',
      category: 'VC and Web App',
    },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
      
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
              My <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A showcase of my recent work and creative projects
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/70 transition-all duration-500 hover:shadow-2xl overflow-hidden">
                  <div className="relative overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                      whileHover={{ scale: 1.05 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Project Category */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute top-4 right-4"
                    >
                      <Badge variant="secondary" className="bg-white/90 text-black">
                        {project.category}
                      </Badge>
                    </motion.div>

                    {/* Hover Actions */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="absolute bottom-4 left-4 right-4 flex space-x-2"
                    >
                      <Button size="sm" variant="secondary" className="flex-1">
                        <Eye size={16} className="mr-2" />
                        Preview
                      </Button>
                      <Button size="sm" variant="outline" className="bg-white/10 border-white/20">
                        <Github size={16} />
                      </Button>
                    </motion.div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <motion.div
                          key={tech}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Badge variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3 pt-2">
                      {/* <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                        >
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </Button>
                      </motion.div>
                      
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button size="sm" variant="outline" className="aspect-square p-0">
                          <Github size={16} />
                        </Button>
                      </motion.div> */}
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
  <Button asChild size="sm" className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
      <ExternalLink size={16} className="mr-2" />
      Live Demo
    </a>
  </Button>
</motion.div>

<motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
  <Button asChild size="sm" variant="outline" className="aspect-square p-0">
    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
      <Github size={16} />
    </a>
  </Button>
</motion.div>

                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* View More Projects */}
          <motion.div variants={itemVariants} className="text-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-3 rounded-full font-medium"
              >
                View All Projects
                <ExternalLink size={16} className="ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;