
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "Resworb reduced our manual data processing by 80%. The agents just work reliably, every time.",
      author: "Sarah Chen",
      position: "Operations Manager",
      avatar: "bg-muted"
    },
    {
      quote: "Finally, AI automation that doesn't require a PhD to set up. Our legal team loves the document agent.",
      author: "Michael Torres",
      position: "Legal Director",
      avatar: "bg-muted"
    },
    {
      quote: "The pipeline builder is intuitive. We connected 5 agents in our first week and saved 20 hours.",
      author: "Emma Williams",
      position: "Finance Lead",
      avatar: "bg-muted"
    },
    {
      quote: "Token-based pricing means we only pay for what we use. No surprise bills, just predictable automation.",
      author: "David Kim",
      position: "Startup Founder",
      avatar: "bg-muted"
    }
  ];
  
  return (
    <section className="w-full py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-foreground">
            Loved by teams everywhere
          </h2>
          <p className="text-muted-foreground text-lg">
            See how businesses automate their workflows with Resworb
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl border border-border bg-background/80 backdrop-blur-sm hover:border-border/60 transition-all duration-300 cosmic-glass"
            >
              <div className="mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary inline-block mr-1 text-sm">★</span>
                ))}
              </div>
              <p className="text-sm mb-6 text-foreground/90 leading-relaxed">"{testimonial.quote}"</p>
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-full ${testimonial.avatar} border border-border`}></div>
                <div>
                  <h4 className="font-medium text-foreground text-sm">{testimonial.author}</h4>
                  <p className="text-xs text-muted-foreground">{testimonial.position}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
