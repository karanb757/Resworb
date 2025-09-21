import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NewTestimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "Reduced manual processing by 80%. Our team can finally focus on strategic work instead of repetitive tasks.",
      author: "Sarah Chen",
      position: "Operations Manager",
      company: "TechFlow Solutions",
      avatar: "SC",
      metrics: "80% reduction in manual work"
    },
    {
      quote: "No coding needed to automate legal docs. What used to take hours now happens in minutes.",
      author: "Michael Torres",
      position: "Legal Director", 
      company: "InnovateCorp",
      avatar: "MT",
      metrics: "Hours → Minutes processing time"
    },
    {
      quote: "Saved us 20+ work hours weekly. The ROI was immediate and continues to grow.",
      author: "Emma Williams",
      position: "Finance Lead",
      company: "GrowthBridge",
      avatar: "EW",
      metrics: "20+ hours saved weekly"
    },
    {
      quote: "Token-based pricing: no surprise bills. Finally, transparent AI automation that scales with our needs.",
      author: "David Kim",
      position: "Startup Founder",
      company: "NextGen Dynamics",
      avatar: "DK",
      metrics: "100% transparent pricing"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 cosmic-grid opacity-20"></div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Trusted by
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Innovators Across Industries
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Join thousands of teams who've transformed their workflows with Resworb's AI automation
          </p>
        </motion.div>

        {/* Main Testimonial Carousel */}
        <div className="max-w-5xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="cosmic-glass p-12 md:p-16 rounded-3xl relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl" />
              
              {/* Quote Icon */}
              <motion.div 
                className="absolute top-8 left-8 text-primary/30"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Quote className="w-12 h-12" />
              </motion.div>

              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex justify-center mb-8">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1, duration: 0.3 }}
                    >
                      <Star className="w-6 h-6 text-primary fill-primary" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-2xl md:text-3xl font-medium text-foreground mb-8 text-center leading-relaxed">
                  "{testimonials[currentIndex].quote}"
                </blockquote>

                {/* Metrics Badge */}
                <div className="flex justify-center mb-8">
                  <div className="cosmic-glass px-6 py-3 rounded-full">
                    <p className="text-primary font-semibold">
                      {testimonials[currentIndex].metrics}
                    </p>
                  </div>
                </div>

                {/* Author Info */}
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonials[currentIndex].avatar}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground text-lg">
                      {testimonials[currentIndex].author}
                    </p>
                    <p className="text-muted-foreground">
                      {testimonials[currentIndex].position}
                    </p>
                    <p className="text-primary font-medium text-sm">
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 cosmic-glass hover:bg-primary/20"
            onClick={goToPrevious}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 cosmic-glass hover:bg-primary/20"
            onClick={goToNext}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center space-x-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-primary scale-125' 
                  : 'bg-primary/30 hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <p className="text-primary font-semibold text-lg mb-4">
            Rated 5/5 by thousands of satisfied customers
          </p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default NewTestimonials;