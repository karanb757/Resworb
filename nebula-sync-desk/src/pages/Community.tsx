import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Users, MessageCircle, Calendar, Award, GitBranch, Heart, Star, Zap } from 'lucide-react';

const Community = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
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

  const features = [
    {
      icon: MessageCircle,
      title: "Discord Community",
      description: "Join our active Discord server with 10,000+ members sharing tips, solutions, and collaborating on projects.",
      action: "Join Discord"
    },
    {
      icon: GitBranch,
      title: "Open Source Projects",
      description: "Contribute to our open-source initiatives and help shape the future of AI agent collaboration.",
      action: "View Projects"
    },
    {
      icon: Calendar,
      title: "Community Events",
      description: "Participate in webinars, workshops, and meetups to learn from experts and network with peers.",
      action: "See Events"
    },
    {
      icon: Award,
      title: "Recognition Program",
      description: "Get recognized for your contributions with badges, featured posts, and exclusive perks.",
      action: "Learn More"
    }
  ];

  const stats = [
    { number: "15,000+", label: "Community Members" },
    { number: "500+", label: "Daily Messages" },
    { number: "50+", label: "Open Source Contributors" },
    { number: "100+", label: "Community Events" }
  ];

  const guidelines = [
    {
      icon: Heart,
      title: "Be Respectful",
      description: "Treat all community members with kindness and respect, regardless of their experience level."
    },
    {
      icon: Star,
      title: "Share Knowledge",
      description: "Help others by sharing your expertise and learning from the experiences of fellow members."
    },
    {
      icon: Zap,
      title: "Stay On Topic",
      description: "Keep discussions relevant to AI agents, automation, and related technologies."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="relative py-20 cosmic-gradient cosmic-grid">
          <motion.div
            className="container mx-auto px-4 text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
              <Users className="w-8 h-8 text-primary" />
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 text-balance"
            >
              Join Our Community
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
              Connect with thousands of developers, entrepreneurs, and AI enthusiasts building the future of intelligent automation.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <MessageCircle className="w-5 h-5 mr-2" />
                Join Discord
              </Button>
              <Button size="lg" variant="outline">
                <GitBranch className="w-5 h-5 mr-2" />
                View GitHub
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="py-16 border-b border-border">
          <div className="container mx-auto px-4">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center mb-16"
            >
              <motion.h2 variants={itemVariants} className="text-3xl font-semibold mb-4">
                Ways to Engage
              </motion.h2>
              <motion.p variants={itemVariants} className="text-muted-foreground max-w-2xl mx-auto">
                Discover the many ways you can participate, contribute, and grow within our vibrant community.
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="cosmic-card p-8 rounded-2xl group hover:scale-105 transition-transform duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">{feature.description}</p>
                      <Button variant="outline" size="sm">
                        {feature.action}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Community Guidelines */}
        <section className="py-20 cosmic-gradient">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center mb-16"
            >
              <motion.h2 variants={itemVariants} className="text-3xl font-semibold mb-4">
                Community Guidelines
              </motion.h2>
              <motion.p variants={itemVariants} className="text-muted-foreground max-w-2xl mx-auto">
                Help us maintain a welcoming and productive environment for everyone.
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {guidelines.map((guideline, index) => (
                <motion.div
                  key={guideline.title}
                  variants={itemVariants}
                  className="text-center cosmic-card p-6 rounded-2xl"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mb-4">
                    <guideline.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{guideline.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{guideline.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="text-center cosmic-card p-12 rounded-2xl max-w-4xl mx-auto"
            >
              <h2 className="text-3xl font-semibold mb-6">Ready to Get Started?</h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Join thousands of innovators who are already building the future with AI agents. 
                Your journey starts with a single click.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Users className="w-5 h-5 mr-2" />
                  Join Community
                </Button>
                <Button size="lg" variant="outline">
                  <Calendar className="w-5 h-5 mr-2" />
                  Upcoming Events
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Community;