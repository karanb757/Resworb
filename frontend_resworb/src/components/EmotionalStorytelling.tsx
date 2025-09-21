import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const EmotionalStorytelling = () => {
  return (
    <section className="py-32 relative overflow-hidden cosmic-gradient">
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>

      <motion.div 
        className="container mx-auto px-4 text-center relative z-10 max-w-5xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Main Title */}
        <motion.h2 
          className="text-5xl md:text-7xl font-bold mb-12 text-balance leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Imagine Work That
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_200%]">
            Feels Effortless
          </span>
        </motion.h2>

        {/* Emotional Paragraph */}
        <motion.div 
          className="max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
            What if your daily tasks were intelligently managed by AI while you focus on what matters most? 
          </p>
          <p className="text-lg md:text-xl text-foreground font-medium leading-relaxed">
            Experience effortless automation designed to amplify your productivity, 
            creativity, and strategic thinking.
          </p>
        </motion.div>

        {/* Inspirational Quote */}
        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="cosmic-glass p-12 rounded-3xl relative overflow-hidden">
            {/* Quote Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 rounded-3xl" />
            
            {/* Quote Icon */}
            <motion.div 
              className="absolute top-6 left-6 text-primary/30"
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
            >
              <Quote className="w-12 h-12" />
            </motion.div>

            {/* Quote Content */}
            <div className="relative z-10 pt-8">
              <blockquote className="text-2xl md:text-3xl font-medium text-foreground mb-6 leading-relaxed italic">
                "The best way to predict the future is to create it."
              </blockquote>
              <cite className="text-lg text-muted-foreground">— Peter Drucker</cite>
            </div>

            {/* Animated Accent Lines */}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent rounded-b-3xl"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ delay: 1, duration: 1.5 }}
            />
          </div>
        </motion.div>

        {/* Vision Statement */}
        <motion.div 
          className="mt-16 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-lg text-muted-foreground leading-relaxed">
            At Resworb, we believe technology should enhance human potential, not replace it. 
            Our AI agents work as your intelligent workforce, handling routine tasks so you can 
            focus on innovation, strategy, and the work that truly matters.
          </p>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-4 h-4 bg-primary/20 rounded-full blur-sm">
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="w-full h-full bg-primary/40 rounded-full"
          />
        </div>
        
        <div className="absolute bottom-1/4 right-10 w-6 h-6 bg-accent/20 rounded-full blur-sm">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: 2,
            }}
            className="w-full h-full bg-accent/40 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default EmotionalStorytelling;