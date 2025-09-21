import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Check, 
  Zap, 
  Crown, 
  Building, 
  Star,
  TrendingUp,
  Shield,
  HeartHandshake
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "Starter",
      description: "Perfect for individuals and small teams getting started",
      monthlyPrice: 0,
      annualPrice: 0,
      icon: Zap,
      popular: false,
      color: "border-border",
      features: [
        "Up to 100 agent executions/month",
        "5 basic AI agents",
        "Simple workflow builder",
        "Email support",
        "Basic analytics",
        "Community access"
      ],
      limitations: [
        "No custom agents",
        "Limited integrations",
        "Standard support"
      ]
    },
    {
      name: "Professional",
      description: "For growing businesses ready to scale automation",
      monthlyPrice: 49,
      annualPrice: 39,
      icon: Crown,
      popular: true,
      color: "border-primary cosmic-glow",
      features: [
        "Up to 10,000 agent executions/month",
        "20+ premium AI agents",
        "Advanced workflow builder",
        "Priority support",
        "Advanced analytics & insights",
        "API access",
        "Custom integrations",
        "Team collaboration",
        "Webhook support",
        "White-label options"
      ],
      limitations: []
    },
    {
      name: "Enterprise",
      description: "For large organizations with complex automation needs",
      monthlyPrice: 199,
      annualPrice: 159,
      icon: Building,
      popular: false,
      color: "border-accent",
      features: [
        "Unlimited agent executions",
        "All AI agents + custom agents",
        "Enterprise workflow builder",
        "24/7 dedicated support",
        "Custom analytics dashboard",
        "Full API access",
        "Custom agent development",
        "Advanced team management",
        "SLA guarantees",
        "On-premise deployment",
        "Custom security controls",
        "Dedicated account manager"
      ],
      limitations: []
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <TrendingUp className="w-4 h-4" />
              Simple, Transparent Pricing
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Plans that <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">grow with you</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Start free, scale seamlessly. Choose the perfect plan for your automation needs 
              and unlock the power of AI agents.
            </p>

            {/* Billing Toggle */}
            <motion.div 
              className="flex items-center justify-center gap-4 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className={cn("text-sm", !isAnnual ? "text-foreground font-medium" : "text-muted-foreground")}>
                Monthly
              </span>
              <Switch 
                checked={isAnnual} 
                onCheckedChange={setIsAnnual}
                className="data-[state=checked]:bg-primary"
              />
              <span className={cn("text-sm", isAnnual ? "text-foreground font-medium" : "text-muted-foreground")}>
                Annual
              </span>
              {isAnnual && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    Save 20%
                  </Badge>
                </motion.div>
              )}
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground mb-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                14-day free trial
              </span>
              <span className="flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-blue-500" />
                No setup fees
              </span>
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                Cancel anytime
              </span>
            </motion.div>
          </motion.div>

          {/* Pricing Cards */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const currentPrice = isAnnual ? plan.annualPrice : plan.monthlyPrice;
              const originalPrice = isAnnual ? plan.monthlyPrice : null;
              
              return (
                <motion.div
                  key={plan.name}
                  variants={cardVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative"
                >
                  {plan.popular && (
                    <motion.div 
                      className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
                      initial={{ y: -20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Badge className="bg-primary text-primary-foreground px-4 py-1 rounded-full font-medium">
                        Most Popular
                      </Badge>
                    </motion.div>
                  )}
                  
                  <Card className={cn(
                    "relative h-full overflow-hidden",
                    plan.color,
                    plan.popular && "cosmic-glow"
                  )}>
                    <CardHeader className="text-center pb-8">
                      <div className="flex items-center justify-center mb-4">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center",
                          plan.popular ? "bg-primary/20" : "bg-muted"
                        )}>
                          <Icon className={cn(
                            "w-6 h-6",
                            plan.popular ? "text-primary" : "text-muted-foreground"
                          )} />
                        </div>
                      </div>
                      
                      <CardTitle className="text-2xl font-bold mb-2">{plan.name}</CardTitle>
                      <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-center gap-2">
                          <span className="text-4xl font-bold">
                            ${currentPrice}
                          </span>
                          {originalPrice && isAnnual && (
                            <span className="text-lg text-muted-foreground line-through">
                              ${originalPrice}
                            </span>
                          )}
                          <span className="text-muted-foreground">
                            /{isAnnual ? 'year' : 'month'}
                          </span>
                        </div>
                        {isAnnual && plan.monthlyPrice > 0 && (
                          <p className="text-sm text-green-600">
                            Save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year
                          </p>
                        )}
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="mb-8"
                      >
                        <Button 
                          className={cn(
                            "w-full h-12 font-medium text-base",
                            plan.popular 
                              ? "bg-primary text-primary-foreground hover:bg-primary/90 cosmic-glow" 
                              : "bg-background text-foreground border border-border hover:bg-muted"
                          )}
                          variant={plan.popular ? "default" : "outline"}
                        >
                          {plan.monthlyPrice === 0 ? "Start Free" : "Start 14-Day Trial"}
                        </Button>
                      </motion.div>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">
                          Everything included:
                        </h4>
                        <ul className="space-y-3">
                          {plan.features.map((feature, i) => (
                            <motion.li 
                              key={i} 
                              className="flex items-start gap-3"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 * i }}
                            >
                              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                                <Check className="w-3 h-3 text-primary" />
                              </div>
                              <span className="text-sm text-foreground">{feature}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* FAQ Section */}
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {[
                {
                  question: "Can I change plans anytime?",
                  answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
                },
                {
                  question: "What happens after the free trial?",
                  answer: "After 14 days, you'll be automatically subscribed to the plan you selected. Cancel anytime before the trial ends."
                },
                {
                  question: "Do you offer refunds?",
                  answer: "Yes, we offer a 30-day money-back guarantee on all paid plans. No questions asked."
                },
                {
                  question: "Is there a setup fee?",
                  answer: "No setup fees, ever. You only pay for your subscription and any additional usage beyond your plan limits."
                }
              ].map((faq, index) => (
                <motion.div 
                  key={index}
                  className="bg-card p-6 rounded-lg border border-border"
                  whileHover={{ scale: 1.02 }}
                >
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            className="text-center mt-16 p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl border border-primary/20"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            <h2 className="text-2xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-muted-foreground mb-6">
              Join thousands of businesses already automating with AI agents.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="px-8 cosmic-glow">
                Start Your Free Trial
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Schedule a Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PricingPage;