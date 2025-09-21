import React from 'react';
import { motion } from 'framer-motion';
import { Blocks, Zap, Puzzle } from 'lucide-react';

const WhyResworb = () => {
  const features = [
    {
      icon: Blocks,
      title: "Intuitive Pipeline Builder",
      description: "Drag & Drop visual editor",
      microcopy: "Build workflows without technical skills.",
      gradient: "from-primary/20 to-accent/20"
    },
    {
      icon: Zap,
      title: "Reliable Execution",
      description: "Human feedback loops + auto-retries",
      microcopy: "99.9% success rate, no manual errors.",
      gradient: "from-accent/20 to-primary/20"
    },
    {
      icon: Puzzle,
      title: "Modular Pre-Built Agents",
      description: "Finance, Legal, Admin",
      microcopy: "Plug-and-play automation modules.",
      gradient: "from-primary/30 to-accent/10"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 cosmic-grid opacity-30"></div>
      
      <motion.div 
        className="container mx-auto px-4 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Eliminate Complexity.
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Focus on Results.
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Transform your team's productivity with AI agents that work seamlessly together, 
            handling complexity while you focus on what matters most.
          </p>
        </motion.div>

        {/* Feature Blocks */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.2, duration: 0.8 }}
              whileHover={{ y: -10 }}
            >
              <div className="relative p-8 rounded-2xl cosmic-glass hover:border-primary/30 transition-all duration-500 h-full">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <feature.icon className="w-8 h-8 text-primary icon-glow" />
                  </motion.div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground mb-4 font-medium">
                    {feature.description}
                  </p>
                  
                  {/* Microcopy */}
                  <p className="text-sm text-muted-foreground/80 leading-relaxed">
                    {feature.microcopy}
                  </p>
                </div>

                {/* Hover Effect Lines */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent rounded-b-2xl"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-muted-foreground text-lg">
            Ready to eliminate complexity and boost productivity?
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WhyResworb;