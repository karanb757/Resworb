import React from 'react';
import { Blocks, Shield, Workflow, DollarSign } from 'lucide-react';

const FeatureHighlights = () => {
  const features = [
    {
      icon: <Blocks className="h-8 w-8 text-primary" />,
      title: "Modular Agents",
      description: "Finance, Legal, Research, Admin—specialized agents for every business function.",
      highlight: "50+ Pre-built Agents"
    },
    {
      icon: <Shield className="h-8 w-8 text-accent" />,
      title: "Predictable Execution",
      description: "Hard rules, automatic retries, and human feedback loops ensure reliable results.",
      highlight: "99.9% Success Rate"
    },
    {
      icon: <Workflow className="h-8 w-8 text-primary" />,
      title: "Pipeline Builder",
      description: "Chain agents visually with our intuitive drag-and-drop workflow designer.",
      highlight: "No-Code Required"
    },
    {
      icon: <DollarSign className="h-8 w-8 text-accent" />,
      title: "Simple Pricing",
      description: "Token-based, transparent pricing. Pay only for what you use.",
      highlight: "From $0.01/task"
    }
  ];

  return (
    <section className="w-full py-16 px-6 md:px-12 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            Everything you need to automate
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to make AI automation accessible and reliable for every team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl border border-border bg-background/80 backdrop-blur-sm hover:border-border/60 hover:bg-background/90 transition-all duration-300 cosmic-glass"
            >
              <div className="mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-medium tracking-tight mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                {feature.description}
              </p>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-muted text-xs font-medium text-foreground">
                {feature.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;