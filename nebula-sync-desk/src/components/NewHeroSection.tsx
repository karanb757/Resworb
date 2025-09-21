import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, ArrowRight, Mail, FileText, Database, Globe, Clock, Activity, Sparkles, Network, Lock, ChevronDown } from 'lucide-react';

const NewHeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [liveStats, setLiveStats] = useState({
    tasksCompleted: 847263,
    timeSaved: 312487,
    usersOnline: 2847
  });
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Helpful information rotation
  const helpfulInfo = [
    { text: "Automate repetitive tasks with simple workflows" },
    { text: "Connect your tools without any coding" },
    { text: "Focus on strategy while AI handles operations" },
    { text: "Build powerful automations in minutes" }
  ];

  // Live stats animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        tasksCompleted: prev.tasksCompleted + Math.floor(Math.random() * 5),
        timeSaved: prev.timeSaved + Math.floor(Math.random() * 3),
        usersOnline: prev.usersOnline + Math.floor(Math.random() * 3) - 1
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Info rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % helpfulInfo.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: Network, text: "Connect Any Tool", color: "text-white/90" },
    { icon: Zap, text: "Instant Automation", color: "text-white/90" },
    { icon: Lock, text: "Secure & Private", color: "text-white/90" },
    { icon: Clock, text: "24/7 Operation", color: "text-white/90" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden cosmic-gradient cosmic-grid">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        {/* Cosmic Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <motion.div
        className="container mx-auto px-4 text-center relative z-10 max-w-6xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Product Introduction */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6"
        >
          <Badge variant="outline" className="cosmic-glass px-6 py-3 text-sm font-medium">
            <Sparkles className="w-4 h-4 mr-2 inline" />
            Intelligent Workflow Automation
          </Badge>
        </motion.div>

        {/* Clear Value Proposition */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-[0.95] tracking-tighter"
        >
          <span className="block">Build AI Teams</span>
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_200%]">
            That Work While You Sleep
          </span>
        </motion.h1>

        {/* Clear Description */}
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-4 leading-relaxed"
        >
          Connect any tool. Automate any workflow. 
          <br className="hidden md:block" />
          <span className="text-foreground font-medium">No coding needed.</span>
        </motion.p>
        
        {/* Rotating Helpful Information */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mb-8 h-6 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-sm md:text-base text-muted-foreground text-center"
            >
              {helpfulInfo[currentTestimonial].text}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Core Features */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mb-12"
        >
          <div className="grid grid-cols-2 md:flex md:items-center md:justify-center md:space-x-8 gap-4 text-sm">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center justify-center space-x-2 cosmic-glass px-4 py-3 rounded-full"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <feature.icon className={`w-4 h-4 ${feature.color}`} />
                <span className="font-medium">{feature.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Simple, Attractive CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          {/* Primary CTA - Enhanced Cosmic Animation */}
          <motion.div
            whileHover={{ 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            className="relative group"
          >
            <Button 
              size="lg" 
              className="text-lg px-12 py-6 relative overflow-hidden font-semibold bg-primary hover:bg-primary/90 cosmic-glow transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]"
            >
              {/* Particle Trail Effect */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              >
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white/60 rounded-full"
                    style={{
                      left: `${20 + i * 12}%`,
                      top: `${30 + (i % 2) * 40}%`,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </motion.div>
              <Sparkles className="w-5 h-5 mr-3 relative z-10" />
              <span className="relative z-10">Start Building</span>
            </Button>
          </motion.div>
          
          {/* Secondary CTA - Cosmic Glow */}
          <motion.div
            whileHover={{ 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            className="relative group"
          >
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 cosmic-glass font-medium transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:border-white/30"
            >
              <ArrowRight className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
              See How It Works
            </Button>
          </motion.div>
        </motion.div>

        {/* AI Agent Constellation */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative h-96 md:h-[500px] flex items-center justify-center">
            {/* Central Hub */}
            <motion.div
              className="absolute z-20 w-20 h-20 md:w-24 md:h-24 cosmic-glass rounded-full flex items-center justify-center cosmic-glow"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 360]
              }}
              transition={{
                scale: { duration: 4, repeat: Infinity },
                rotate: { duration: 20, repeat: Infinity, ease: "linear" }
              }}
            >
              <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-primary" />
            </motion.div>

            {/* AI Agent Nodes */}
            {[
              { icon: Mail, label: "Email Agent", description: "Automates email workflows", position: "top-0 left-1/2 -translate-x-1/2", color: "text-white/90", delay: 0 },
              { icon: FileText, label: "Document Agent", description: "Processes documents", position: "top-1/4 right-8", color: "text-white/90", delay: 0.2 },
              { icon: Database, label: "Data Agent", description: "Manages data flows", position: "bottom-1/4 right-8", color: "text-white/90", delay: 0.4 },
              { icon: Globe, label: "API Agent", description: "Connects systems", position: "bottom-0 left-1/2 -translate-x-1/2", color: "text-white/90", delay: 0.6 },
              { icon: Clock, label: "Scheduler Agent", description: "Manages timing", position: "bottom-1/4 left-8", color: "text-white/90", delay: 0.8 },
              { icon: Activity, label: "Monitor Agent", description: "Tracks performance", position: "top-1/4 left-8", color: "text-white/90", delay: 1.0 }
            ].map((agent, index) => (
              <motion.div
                key={agent.label}
                className={`absolute ${agent.position} group cursor-pointer`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 + agent.delay, duration: 0.6, type: "spring" }}
                whileHover={{ scale: 1.1 }}
              >
                {/* Connection Line to Center */}
                <motion.div
                  className="absolute inset-0 w-0.5 h-20 bg-gradient-to-b from-primary/50 to-transparent origin-bottom"
                  style={{
                    transform: `rotate(${30 + index * 60}deg)`,
                    transformOrigin: 'bottom center'
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 2 + agent.delay, duration: 0.8 }}
                />
                
                {/* Agent Node */}
                <motion.div
                  className={`w-16 h-16 md:w-20 md:h-20 cosmic-glass rounded-full flex items-center justify-center ${agent.color} cosmic-glow`}
                  animate={{
                    y: [0, -8, 0],
                    boxShadow: [
                      "0 0 20px rgba(139, 92, 246, 0.3)",
                      "0 0 30px rgba(139, 92, 246, 0.5)",
                      "0 0 20px rgba(139, 92, 246, 0.3)"
                    ]
                  }}
                  transition={{
                    y: { duration: 3, repeat: Infinity, delay: index * 0.5 },
                    boxShadow: { duration: 2, repeat: Infinity, delay: index * 0.3 }
                  }}
                >
                  <agent.icon className="w-6 h-6 md:w-8 md:h-8" />
                </motion.div>

                {/* Hover Tooltip */}
                <motion.div
                  className="absolute -bottom-16 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm border border-border rounded-lg px-3 py-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                  initial={false}
                >
                  <div className="font-medium">{agent.label}</div>
                  <div className="text-muted-foreground text-xs">{agent.description}</div>
                </motion.div>

                {/* Data Flow Animation */}
                <motion.div
                  className={`absolute top-1/2 left-1/2 w-2 h-2 ${agent.color} rounded-full opacity-70`}
                  animate={{
                    x: [0, 0, -40, -40, 0],
                    y: [0, -20, -20, 0, 0],
                    scale: [0, 1, 1, 0, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: 3 + index * 0.7,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            ))}

            {/* Connecting Energy Flows */}
            <div className="absolute inset-0">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-32 h-0.5 bg-gradient-to-r from-primary/30 via-accent/50 to-primary/30 origin-left"
                  style={{
                    transform: `rotate(${i * 120}deg)`,
                    transformOrigin: '0 center'
                  }}
                  animate={{
                    opacity: [0.3, 0.8, 0.3],
                    scaleX: [0.8, 1.2, 0.8]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 1
                  }}
                >
                  <motion.div
                    className="absolute left-0 w-2 h-1 bg-primary rounded-full"
                    animate={{
                      x: [0, 128, 0]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.7
                    }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Status Indicator */}
            <motion.div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-2 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>6 AI Agents Active</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Cosmic Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          <motion.div
            className="flex space-x-1"
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 h-1 bg-white/60 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
          <ChevronDown className="w-4 h-4 text-white/40" />
          <span className="text-xs text-white/40 font-light">Explore More</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default NewHeroSection;