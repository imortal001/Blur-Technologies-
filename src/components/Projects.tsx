import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filters = ['All', 'Web Development', 'E-Commerce', 'SaaS', 'Marketing'];

  const projects = [
    {
      id: 1,
      title: 'TechFlow SaaS Platform',
      category: 'SaaS',
      description: 'A comprehensive project management platform with real-time collaboration features.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
      stats: { conversion: '+150%', traffic: '2.5M users', revenue: '$2.8M ARR' }
    },
    {
      id: 2,
      title: 'EcoMart E-Commerce',
      category: 'E-Commerce',
      description: 'Sustainable products marketplace with advanced filtering and personalization.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      tags: ['Next.js', 'Stripe', 'PostgreSQL', 'AWS'],
      stats: { conversion: '+220%', traffic: '500K visits', revenue: '$1.2M GMV' }
    },
    {
      id: 3,
      title: 'MedCare Digital Health',
      category: 'Web Development',
      description: 'HIPAA-compliant telemedicine platform connecting patients with healthcare providers.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop',
      tags: ['React Native', 'Express', 'PostgreSQL', 'WebRTC'],
      stats: { conversion: '+180%', traffic: '100K patients', revenue: '$850K ARR' }
    },
    {
      id: 4,
      title: 'FinanceFlow Dashboard',
      category: 'SaaS',
      description: 'Real-time financial analytics dashboard for investment firms.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tags: ['Vue.js', 'Python', 'Redis', 'Chart.js'],
      stats: { conversion: '+200%', traffic: '50K traders', revenue: '$3.2M AUM' }
    },
    {
      id: 5,
      title: 'FoodieHub Delivery',
      category: 'E-Commerce',
      description: 'Multi-vendor food delivery platform with real-time tracking.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop',
      tags: ['React', 'GraphQL', 'PostgreSQL', 'Maps API'],
      stats: { conversion: '+190%', traffic: '1M orders', revenue: '$4.5M GMV' }
    },
    {
      id: 6,
      title: 'EduLearn Platform',
      category: 'Web Development',
      description: 'Interactive learning management system with AI-powered recommendations.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      tags: ['Next.js', 'TensorFlow', 'MongoDB', 'Socket.io'],
      stats: { conversion: '+160%', traffic: '300K students', revenue: '$1.8M ARR' }
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-gradient-to-r from-primary/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-gradient-to-l from-accent/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center px-4 py-2 rounded-full glass-card border border-primary/20 mb-6"
          >
            <span className="text-sm font-medium text-primary">Featured Projects</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
          >
            Real Results from{' '}
            <span className="text-gradient">Real Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Explore our portfolio of successful projects that have driven significant 
            growth and transformation for businesses across industries.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeFilter === filter
                  ? 'gradient-primary text-white shadow-glow'
                  : 'glass-card border border-white/10 hover:border-primary/30 text-muted-foreground hover:text-foreground'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className="group relative overflow-hidden rounded-2xl glass-card border border-white/10 hover:border-primary/30 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent"
                />

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: hoveredProject === project.id ? 1 : 0,
                    y: hoveredProject === project.id ? 0 : 20
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-4 right-4 flex space-x-2"
                >
                  <Button
                    size="sm"
                    variant="secondary"
                    className="glass-card hover:bg-primary/20"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="glass-card hover:bg-primary/20"
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-primary px-3 py-1 rounded-full glass-card border border-primary/20">
                    {project.category}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-gradient transition-smooth">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs px-2 py-1 rounded-md bg-muted/50 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-sm font-bold text-primary">{project.stats.conversion}</div>
                    <div className="text-xs text-muted-foreground">Conversion</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-primary">{project.stats.traffic}</div>
                    <div className="text-xs text-muted-foreground">Traffic</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-primary">{project.stats.revenue}</div>
                    <div className="text-xs text-muted-foreground">Revenue</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-center mt-16"
        >
          <Button 
            variant="outline" 
            size="lg" 
            className="glass-card border-primary/30 hover:bg-primary/10 group"
          >
            View All Projects
            <ArrowUpRight className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;