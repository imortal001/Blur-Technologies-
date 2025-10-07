import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { 
  Code, 
  Search, 
  Target, 
  Palette, 
  Megaphone, 
  BarChart3,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites and web applications built with cutting-edge technologies.',
      features: ['React & Next.js', 'Full-Stack Development', 'API Integration', 'Performance Optimization'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Data-driven SEO strategies that boost rankings and drive organic traffic.',
      features: ['Technical SEO', 'Content Strategy', 'Local SEO', 'Analytics & Reporting'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Target,
      title: 'Lead Generation',
      description: 'Convert visitors into customers with optimized funnels and landing pages.',
      features: ['Landing Pages', 'A/B Testing', 'Conversion Optimization', 'Lead Magnets'],
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Palette,
      title: 'Brand Design',
      description: 'Create memorable brand identities that resonate with your target audience.',
      features: ['Logo Design', 'Brand Guidelines', 'UI/UX Design', 'Visual Identity'],
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Megaphone,
      title: 'Paid Advertising',
      description: 'Strategic ad campaigns that maximize ROI across all major platforms.',
      features: ['Google Ads', 'Facebook Ads', 'LinkedIn Marketing', 'Campaign Management'],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Turn data into actionable insights that drive business growth.',
      features: ['GA4 Setup', 'Conversion Tracking', 'Performance Reports', 'Data Visualization'],
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-accent/10 to-transparent rounded-full blur-3xl" />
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
            <span className="text-sm font-medium text-primary">Our Services</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
          >
            Complete Digital Solutions for{' '}
            <span className="text-gradient">Modern Businesses</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            From concept to conversion, we provide end-to-end digital services 
            that drive results and scale your business.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
              className="group relative"
            >
              <div className="glass-card p-8 rounded-2xl h-full transition-all duration-300 hover:shadow-glass border border-white/10 hover:border-primary/30 relative overflow-hidden">
                {/* Hover gradient overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === index ? 0.1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl`}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 rounded-xl glass-card border border-primary/20 flex items-center justify-center mb-6 group-hover:border-primary/40 transition-smooth"
                  >
                    <service.icon className="h-8 w-8 text-primary" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-gradient transition-smooth">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.8 + index * 0.1 + idx * 0.05 }}
                        className="flex items-center space-x-2"
                      >
                        <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredCard === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute bottom-6 right-6"
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:bg-primary/10 group/btn"
                    >
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center glass-card p-12 rounded-2xl border border-primary/20"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how our comprehensive digital solutions can help you achieve 
            your goals and drive sustainable growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="gradient-primary hover:shadow-glow transition-all duration-300"
            >
              Start Your Project
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="glass-card border-primary/30 hover:bg-primary/10"
            >
              View Our Work
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;