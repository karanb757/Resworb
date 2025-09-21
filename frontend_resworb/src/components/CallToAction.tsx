import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Zap, ArrowRight, Users, Clock, Shield } from 'lucide-react';

const CallToAction = () => {
  const urgencyIndicators = [
    { icon: Users, text: "Join 10,000+ teams" },
    { icon: Clock, text: "Setup in 5 minutes" },
    { icon: Shield, text: "No risk, cancel anytime" }
  ];

  return (
    <section className="py-32 relative overflow-hidden cosmic-gradient">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          />
        ))}
        
        {/* Cosmic Starfield Effect */}
        <div className="absolute inset-0 opacity-30">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              delay: 2,
            }}
          />
        </div>
      </div>

      <motion.div 
        className="container mx-auto px-4 text-center relative z-10 max-w-5xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Main Headline */}
        <motion.h2 
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-balance leading-[0.9] tracking-tighter"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Ready to transform
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_200%]">
            your workflows today?
          </span>
        </motion.h2>

        {/* Emotional Subtext */}
        <motion.p 
          className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Join thousands already automating smarter. 
          <br className="hidden md:block" />
          <span className="text-foreground font-medium">
            Sign up now and experience the future of work.
          </span>
        </motion.p>

        {/* Urgency Indicators */}
        <motion.div 
          className="flex flex-wrap justify-center items-center gap-6 md:gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {urgencyIndicators.map((indicator, index) => (
            <motion.div
              key={index}
              className="flex items-center space-x-3 cosmic-glass px-6 py-3 rounded-full"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, backgroundColor: "hsl(var(--primary) / 0.1)" }}
            >
              <indicator.icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">{indicator.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {/* Primary CTA */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="lg" 
              className="text-lg px-12 py-6 cosmic-glow relative overflow-hidden group"
            >
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 opacity-0 group-hover:opacity-100"
                animate={{
                  x: [-100, 100],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Pulsating Effect */}
              <motion.div
                className="absolute inset-0 bg-primary/20 rounded-lg"
                animate={{
                  scale: [1, 1.05, 1],
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
              
              <Zap className="w-6 h-6 mr-3 relative z-10" />
              <span className="relative z-10 font-semibold">
                Try Free Now – Instant Access
              </span>
            </Button>
          </motion.div>
          
          {/* Secondary CTA */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-12 py-6 cosmic-glass hover:bg-primary/10"
            >
              <ArrowRight className="w-5 h-5 mr-3" />
              Contact Sales
            </Button>
          </motion.div>
        </motion.div>

        {/* Trust & Reassurance */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {/* Risk-Free Guarantee */}
          <div className="cosmic-glass p-6 rounded-2xl inline-block">
            <p className="text-muted-foreground">
              <span className="text-primary font-semibold">Free 14-day trial</span> • No credit card required • Cancel anytime
            </p>
          </div>

          {/* Social Proof */}
          <p className="text-sm text-muted-foreground">
            Trusted by startups to Fortune 500 companies worldwide
          </p>
          
          {/* Company Logos Placeholder */}
          <div className="flex items-center justify-center space-x-8 opacity-50">
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
            <div className="h-8 w-24 bg-muted rounded-lg"></div>
          </div>
        </motion.div>

        {/* Floating Action Elements */}
        <div className="absolute top-1/4 left-8 opacity-20">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Zap className="w-8 h-8 text-primary" />
          </motion.div>
        </div>
        
        <div className="absolute bottom-1/4 right-8 opacity-20">
          <motion.div
            animate={{
              rotate: [0, -360],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <ArrowRight className="w-6 h-6 text-accent" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CallToAction;