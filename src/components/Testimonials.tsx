import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      title: 'CEO, TechVenture',
      company: 'TechVenture Inc.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      content: 'DevForge transformed our digital presence completely. Their web development expertise and marketing strategies increased our lead generation by 300% in just 6 months.',
      rating: 5,
      metrics: {
        increase: '300%',
        metric: 'Lead Generation'
      }
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      title: 'Founder, EcoMart',
      company: 'EcoMart Solutions',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      content: 'The team delivered an exceptional e-commerce platform that exceeded our expectations. Our online sales grew by 250% and customer satisfaction improved dramatically.',
      rating: 5,
      metrics: {
        increase: '250%',
        metric: 'Online Sales'
      }
    },
    {
      id: 3,
      name: 'Ananya Patel',
      title: 'Marketing Director, HealthFirst',
      company: 'HealthFirst Medical',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'Outstanding work on our healthcare platform. The HIPAA-compliant solution they built has streamlined our patient management and improved our operational efficiency by 180%.',
      rating: 5,
      metrics: {
        increase: '180%',
        metric: 'Operational Efficiency'
      }
    },
    {
      id: 4,
      name: 'Arjun Mehta',
      title: 'CTO, FinanceFlow',
      company: 'FinanceFlow Analytics',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      content: 'Their technical expertise in building our real-time analytics dashboard is remarkable. The platform handles millions of transactions seamlessly with 99.9% uptime.',
      rating: 5,
      metrics: {
        increase: '99.9%',
        metric: 'Platform Uptime'
      }
    },
    {
      id: 5,
      name: 'Kavya Singh',
      title: 'Owner, FoodieHub',
      company: 'FoodieHub Delivery',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face',
      content: 'The food delivery platform they created revolutionized our business. We now handle over 10,000 orders daily with perfect tracking and customer satisfaction at an all-time high.',
      rating: 5,
      metrics: {
        increase: '10K+',
        metric: 'Daily Orders'
      }
    }
  ];

  const clientLogos = [
    { name: 'TechVenture', logo: '🚀' },
    { name: 'EcoMart', logo: '🌱' },
    { name: 'HealthFirst', logo: '⚕️' },
    { name: 'FinanceFlow', logo: '📊' },
    { name: 'FoodieHub', logo: '🍕' },
    { name: 'EduLearn', logo: '🎓' },
    { name: 'CloudSync', logo: '☁️' },
    { name: 'SportsPro', logo: '⚽' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-bl from-primary/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-3xl" />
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
            <span className="text-sm font-medium text-primary">Client Success Stories</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-3xl md:text-5xl font-bold mb-6 leading-tight"
          >
            Trusted by{' '}
            <span className="text-gradient">Industry Leaders</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-muted-foreground leading-relaxed"
          >
            Don't just take our word for it. Here's what our clients have to say 
            about working with us and the results we've achieved together.
          </motion.p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="max-w-4xl mx-auto mb-16"
        >
          <div className="relative glass-card p-8 md:p-12 rounded-3xl border border-primary/20 overflow-hidden">
            {/* Quote Icon */}
            <Quote className="absolute top-8 right-8 h-16 w-16 text-primary/20" />
            
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <motion.blockquote
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-foreground"
              >
                "{testimonials[currentIndex].content}"
              </motion.blockquote>

              <div className="flex items-center justify-between">
                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <motion.img
                    key={`${currentIndex}-img`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-foreground">{testimonials[currentIndex].name}</h4>
                    <p className="text-muted-foreground">{testimonials[currentIndex].title}</p>
                    <p className="text-sm text-primary font-medium">{testimonials[currentIndex].company}</p>
                  </div>
                </div>

                {/* Metric */}
                <div className="text-right">
                  <div className="text-3xl font-bold text-gradient">{testimonials[currentIndex].metrics.increase}</div>
                  <div className="text-sm text-muted-foreground">{testimonials[currentIndex].metrics.metric}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="glass-card border-primary/30 hover:bg-primary/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Indicators */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-primary scale-125' 
                      : 'bg-primary/30 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="glass-card border-primary/30 hover:bg-primary/10"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-center"
        >
          <h3 className="text-lg font-semibold text-muted-foreground mb-8">
            Trusted by 200+ companies worldwide
          </h3>
          
          <div className="grid grid-cols-4 md:grid-cols-8 gap-8 items-center justify-items-center">
            {clientLogos.map((client, index) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="flex flex-col items-center space-y-2 group"
              >
                <div className="w-16 h-16 glass-card rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 group-hover:border-primary/30 transition-all duration-300">
                  {client.logo}
                </div>
                <span className="text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {client.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;