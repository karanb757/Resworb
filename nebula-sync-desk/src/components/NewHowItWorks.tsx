import React from 'react';
import { motion } from 'framer-motion';
import { Library, Workflow, BarChart3, ArrowRight } from 'lucide-react';

const NewHowItWorks = () => {
  const steps = [
    {
      icon: Library,
      title: "Select Your Agents",
      description: "Browse categorized library of AI agents",
      details: "Choose from our extensive library of pre-built AI agents designed for specific tasks like data processing, document automation, and workflow orchestration.",
      number: "01"
    },
    {
      icon: Workflow,
      title: "Build Pipelines", 
      description: "Drag & drop workflow builder",
      details: "Connect agents using our intuitive visual builder. No coding required - just drag, drop, and configure to create powerful automation workflows.",
      number: "02"
    },
    {
      icon: BarChart3,
      title: "Automate & Monitor",
      description: "Real-time dashboard",
      details: "Watch your agents work in real-time with comprehensive monitoring, analytics, and performance insights to optimize your automated workflows.",
      number: "03"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden cosmic-gradient">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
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
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
            Automate in
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              3 Simple Steps
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            No tech skills needed. Follow our intuitive steps to transform your workflows.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="max-w-7xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="grid lg:grid-cols-2 gap-12 items-center mb-20 last:mb-0"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.2, duration: 0.8 }}
            >
              {/* Content Side */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="max-w-xl">
                  {/* Step Number */}
                  <motion.div 
                    className="inline-flex items-center space-x-4 mb-6"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {step.number}
                      </span>
                    </div>
                    <div className="h-px w-16 bg-gradient-to-r from-primary to-accent"></div>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xl text-primary font-medium mb-6">
                    {step.description}
                  </p>

                  {/* Details */}
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    {step.details}
                  </p>

                  {/* Step Indicator */}
                  <div className="flex items-center space-x-2">
                    <div className="text-sm text-muted-foreground">
                      Step {index + 1} of {steps.length}
                    </div>
                    <div className="flex space-x-1">
                      {steps.map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                            i <= index ? 'bg-primary' : 'bg-primary/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Side */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="cosmic-glass p-12 rounded-3xl relative overflow-hidden group">
                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Icon Container */}
                    <motion.div
                      className="w-32 h-32 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-8 relative z-10"
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    >
                      <step.icon className="w-16 h-16 text-primary icon-glow" />
                      
                      {/* Pulse Effect */}
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-primary/30"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0, 0.5],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3,
                        }}
                      />
                    </motion.div>

                    {/* Animated Elements */}
                    <div className="relative z-10">
                      {step.number === "01" && (
                        <div className="grid grid-cols-3 gap-4">
                          {[...Array(6)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="h-8 bg-primary/20 rounded-lg"
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              transition={{ delay: i * 0.1, duration: 0.5 }}
                            />
                          ))}
                        </div>
                      )}
                      
                      {step.number === "02" && (
                        <div className="flex items-center justify-center space-x-4">
                          {[...Array(3)].map((_, i) => (
                            <React.Fragment key={i}>
                              <motion.div
                                className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center"
                                animate={{
                                  scale: [1, 1.1, 1],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  delay: i * 0.5,
                                }}
                              >
                                <div className="w-4 h-4 bg-primary/50 rounded-full" />
                              </motion.div>
                              {i < 2 && (
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  transition={{ delay: 0.5 + i * 0.3, duration: 0.8 }}
                                >
                                  <ArrowRight className="w-6 h-6 text-primary/50" />
                                </motion.div>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                      
                      {step.number === "03" && (
                        <div className="space-y-3">
                          {[...Array(4)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="flex items-center space-x-3"
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.2, duration: 0.5 }}
                            >
                              <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                              <div className="flex-1 h-2 bg-primary/20 rounded-full overflow-hidden">
                                <motion.div
                                  className="h-full bg-primary/50 rounded-full"
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${70 + Math.random() * 30}%` }}
                                  transition={{ delay: 1 + i * 0.2, duration: 1 }}
                                />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to automate your workflows in minutes?
          </p>
          <motion.div whileHover={{ scale: 1.05 }}>
            <div className="inline-flex items-center space-x-2 cosmic-glass px-6 py-3 rounded-full">
              <span className="text-primary font-medium">Get started today</span>
              <ArrowRight className="w-4 h-4 text-primary" />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default NewHowItWorks;