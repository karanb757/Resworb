import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Blocks, Zap, ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  const agentVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const floatVariants = {
    animate: {
      y: [0, -8, 0],
      transition: {
        duration: 4,
        repeat: Infinity
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden cosmic-gradient cosmic-grid">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <motion.div
        className="container mx-auto px-4 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Beta Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <Badge variant="outline" className="cosmic-glass px-6 py-2 text-sm font-medium">
            ✨ Now in Beta - Join the Future of AI Automation
          </Badge>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-4xl md:text-7xl font-bold mb-6 text-balance leading-tight"
        >
          AI Agents That
          <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Work Together
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Orchestrate multiple AI agents in perfect harmony. No coding required, 
          infinite possibilities unlocked.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Button size="lg" className="text-lg px-8 py-6 cosmic-glow">
            <Zap className="w-5 h-5 mr-2" />
            Start Building Free
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6">
            <ArrowRight className="w-5 h-5 mr-2" />
            Watch Demo
          </Button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div 
          variants={itemVariants}
          className="mb-20"
        >
          <p className="text-sm text-muted-foreground mb-4">Trusted by innovative teams worldwide</p>
          <div className="flex items-center justify-center space-x-8 opacity-60">
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
          </div>
        </motion.div>

        {/* Enhanced Agent Chain Visualization */}
        <motion.div 
          className="flex justify-center w-full"
          variants={itemVariants}
        >
          <div className="relative flex items-center justify-center max-w-4xl mx-auto px-8">
            <div className="flex items-center space-x-6 md:space-x-12">
              {[
                { 
                  label: "Data Agent", 
                  icon: Blocks, 
                  delay: 0,
                  description: "Collects & validates data",
                  example: "CSV → JSON"
                },
                { 
                  label: "Process Agent", 
                  icon: Zap, 
                  delay: 0.2,
                  description: "Transforms & enriches",
                  example: "Analysis + AI"
                },
                { 
                  label: "Output Agent", 
                  icon: ArrowRight, 
                  delay: 0.4,
                  description: "Delivers results",
                  example: "Reports + Actions"
                }
              ].map((agent, index) => (
                <div key={agent.label} className="flex items-center">
                  {/* Agent Container */}
                  <motion.div
                    className="flex flex-col items-center space-y-4 group cursor-pointer"
                    variants={agentVariants}
                    animate={isVisible ? "visible" : "hidden"}
                    whileHover={{ scale: 1.05 }}
                  >
                    {/* Agent Icon with Enhanced Animation */}
                    <motion.div
                      className="relative w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-gradient-to-br from-card to-card/80 border-2 border-border/50 flex items-center justify-center cosmic-glass overflow-hidden"
                      animate={isVisible ? {
                        rotate: [0, 360],
                        borderColor: ["hsl(var(--border))", "hsl(var(--primary))", "hsl(var(--border))"]
                      } : {}}
                      transition={{
                        rotate: {
                          repeat: Infinity,
                          duration: 10 + agent.delay * 2,
                          delay: agent.delay,
                          ease: "linear"
                        },
                        borderColor: {
                          repeat: Infinity,
                          duration: 3,
                          delay: agent.delay
                        }
                      }}
                    >
                      {/* Rotating Background */}
                      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Icon */}
                      <agent.icon className="w-12 h-12 md:w-14 md:h-14 text-foreground icon-glow relative z-10" />
                      
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-3xl border-2 border-primary/30 animate-ping opacity-0 group-hover:opacity-75" />
                    </motion.div>
                    
                    {/* Agent Info */}
                    <div className="text-center space-y-1">
                      <h4 className="text-sm md:text-base font-semibold text-foreground">{agent.label}</h4>
                      <p className="text-xs text-muted-foreground max-w-20 md:max-w-24">{agent.description}</p>
                      <motion.div
                        className="text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ y: 5 }}
                        whileHover={{ y: 0 }}
                      >
                        {agent.example}
                      </motion.div>
                    </div>
                  </motion.div>
                  
                  {/* Animated Connection Flow */}
                  {index < 2 && (
                    <motion.div
                      className="relative mx-3 md:mx-6"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + index * 0.3, duration: 0.6 }}
                    >
                      {/* Main Arrow */}
                      <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-muted-foreground" />
                      
                      {/* Animated Data Flow */}
                      <motion.div
                        className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary/60 to-accent/60 origin-left"
                        initial={{ scaleX: 0 }}
                        animate={{ 
                          scaleX: [0, 1, 0],
                          opacity: [0, 1, 0]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          delay: 1.5 + index * 0.5,
                          ease: "easeInOut"
                        }}
                      />
                      
                      {/* Pulse Dots */}
                      <motion.div
                        className="absolute top-1/2 left-0 w-2 h-2 bg-primary rounded-full"
                        animate={{
                          x: [0, 32, 64],
                          opacity: [0, 1, 0],
                          scale: [0.5, 1, 0.5]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          delay: 2 + index * 0.5,
                          ease: "easeInOut"
                        }}
                      />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Description */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 max-w-2xl mx-auto"
        >
          <p className="text-muted-foreground leading-relaxed">
            Watch as your AI agents collaborate seamlessly, passing data and insights 
            between each other to deliver results that no single agent could achieve alone.
          </p>
        </motion.div>

        {/* Floating Animation */}
        <motion.div
          className="absolute bottom-20 left-1/2 transform -translate-x-1/2"
          animate={{
            y: [0, -8, 0],
            transition: {
              duration: 4,
              repeat: Infinity
            }
          }}
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-muted-foreground/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;