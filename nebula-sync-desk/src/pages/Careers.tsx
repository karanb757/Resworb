import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  MapPin, 
  Clock, 
  Users, 
  Heart, 
  Zap, 
  Globe, 
  BookOpen, 
  Coffee,
  Briefcase,
  ExternalLink
} from 'lucide-react';

const Careers = () => {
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
      transition: { duration: 0.6 }
    }
  };

  const openPositions = [
    {
      title: "Senior AI Engineer",
      department: "Engineering",
      location: "San Francisco, CA / Remote",
      type: "Full-time",
      description: "Build and optimize AI agent systems that work together to solve complex automation challenges."
    },
    {
      title: "Product Manager - AI Orchestration",
      department: "Product",
      location: "New York, NY / Remote",
      type: "Full-time",
      description: "Lead product strategy for our AI agent orchestration platform and drive user experience innovation."
    },
    {
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      description: "Scale our infrastructure to support thousands of AI agents working in parallel across global deployments."
    },
    {
      title: "UX/UI Designer",
      department: "Design",
      location: "London, UK / Remote",
      type: "Full-time",
      description: "Design intuitive interfaces that make complex AI agent workflows accessible to non-technical users."
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs"
    },
    {
      icon: Globe,
      title: "Remote First",
      description: "Work from anywhere with flexible hours and async-friendly collaboration"
    },
    {
      icon: BookOpen,
      title: "Learning & Growth",
      description: "Education budget, conference attendance, and mentorship programs"
    },
    {
      icon: Zap,
      title: "Innovation Time",
      description: "20% time for personal projects and exploring cutting-edge AI technologies"
    },
    {
      icon: Coffee,
      title: "Work-Life Balance",
      description: "Unlimited PTO, sabbatical options, and family support programs"
    },
    {
      icon: Users,
      title: "Equity & Growth",
      description: "Competitive equity packages and transparent career advancement paths"
    }
  ];

  const teamMembers = [
    {
      name: "Alex Chen",
      role: "CEO & Co-founder",
      background: "Former AI researcher at Google, 10+ years in machine learning"
    },
    {
      name: "Maria Rodriguez",
      role: "CTO & Co-founder", 
      background: "Ex-senior engineer at OpenAI, PhD in Computer Science from MIT"
    },
    {
      name: "David Kim",
      role: "Head of Product",
      background: "Former product lead at Slack, expert in developer tools UX"
    },
    {
      name: "Sarah Johnson",
      role: "VP of Engineering",
      background: "Previously at Tesla Autopilot, specialized in distributed systems"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 cosmic-gradient cosmic-grid">
          <motion.div
            className="container mx-auto px-4 text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <Badge variant="outline" className="cosmic-glass px-4 py-2">
                <Briefcase className="w-4 h-4 mr-2" />
                Join Our Team
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              Build the Future of AI
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            >
              Join a passionate team of engineers, designers, and visionaries creating 
              the next generation of AI agent orchestration technology.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="cosmic-glow">
                <Users className="w-5 h-5 mr-2" />
                View Open Positions
              </Button>
              <Button size="lg" variant="outline">
                <Heart className="w-5 h-5 mr-2" />
                Learn Our Culture
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Company Values */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're building more than just technology - we're creating a culture of innovation, 
                collaboration, and continuous learning.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  title: "Innovation First",
                  description: "We push boundaries and challenge conventional thinking to create breakthrough AI solutions.",
                  icon: "🚀"
                },
                {
                  title: "Collaborative Spirit",
                  description: "Just like our AI agents, we work better together, sharing knowledge and supporting each other.",
                  icon: "🤝"
                },
                {
                  title: "User Obsession",
                  description: "Every decision we make is guided by creating exceptional value for our users and customers.",
                  icon: "❤️"
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="cosmic-glass text-center h-full">
                    <CardContent className="p-6">
                      <div className="text-4xl mb-4">{value.icon}</div>
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits & Perks */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Benefits & Perks</h2>
              <p className="text-muted-foreground">We believe in taking care of our team members</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="cosmic-glass hover:scale-105 transition-transform duration-300">
                    <CardContent className="p-6">
                      <benefit.icon className="w-8 h-8 text-primary mb-4" />
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
              <p className="text-muted-foreground">Join us in shaping the future of AI automation</p>
            </motion.div>

            <div className="space-y-6 mb-16">
              {openPositions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="cosmic-glass hover:scale-[1.02] transition-transform duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-semibold">{position.title}</h3>
                            <Badge variant="secondary">{position.department}</Badge>
                          </div>
                          <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {position.location}
                            </div>
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {position.type}
                            </div>
                          </div>
                          <p className="text-muted-foreground">{position.description}</p>
                        </div>
                        <Button variant="outline">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Apply
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-muted-foreground mb-4">
                Don't see the right position? We're always looking for exceptional talent.
              </p>
              <Button variant="outline">
                Send Us Your Resume
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Team Showcase */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
              <p className="text-muted-foreground">The brilliant minds behind Resworb</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="cosmic-glass text-center">
                    <CardContent className="p-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4"></div>
                      <h3 className="font-semibold mb-1">{member.name}</h3>
                      <p className="text-sm text-primary mb-3">{member.role}</p>
                      <p className="text-xs text-muted-foreground">{member.background}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Careers;