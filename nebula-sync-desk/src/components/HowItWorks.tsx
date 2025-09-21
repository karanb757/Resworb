import React from 'react';
import { Search, Plug, BarChart3 } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: <Search className="h-12 w-12 text-primary" />,
      title: "Choose an Agent",
      description: "Browse our library of specialized AI agents. From finance to research, find the perfect agent for your task.",
      details: ["50+ pre-built agents", "Filter by category", "Preview capabilities"]
    },
    {
      number: "02", 
      icon: <Plug className="h-12 w-12 text-accent" />,
      title: "Plug into Workflow",
      description: "Connect agents to your existing tools and create automated workflows with our visual pipeline builder.",
      details: ["Drag-and-drop builder", "Connect multiple agents", "Set automation rules"]
    },
    {
      number: "03",
      icon: <BarChart3 className="h-12 w-12 text-primary" />,
      title: "Automate & Track Results",
      description: "Let your agents work while you focus on strategic tasks. Monitor progress and results in real-time.",
      details: ["Real-time monitoring", "Performance analytics", "Human-in-loop controls"]
    }
  ];

  return (
    <section className="w-full py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            How it works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started with AI automation in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-border to-transparent z-0"></div>
              )}
              
              <div className="relative z-10 text-center lg:text-left">
                {/* Step number */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted border-2 border-border mb-6 mx-auto lg:mx-0">
                  <span className="text-2xl font-bold text-foreground">{step.number}</span>
                </div>
                
                {/* Icon */}
                <div className="flex justify-center lg:justify-start mb-4">
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className="text-2xl font-medium tracking-tight mb-4 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Details */}
                <ul className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center gap-2 text-sm text-muted-foreground justify-center lg:justify-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-muted border border-border">
            <span className="text-sm text-muted-foreground">Ready to get started?</span>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/80 transition-colors">
              Try it free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;