import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Target,
  Eye,
  Heart,
  Users,
  Zap,
  Shield,
  Globe,
  Award,
  TrendingUp,
  Clock,
  CheckCircle,
  Sparkles,
  Blocks
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      background: 'Former VP of Product at Google, PhD in AI from Stanford',
      focus: 'Product Vision & Strategy'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'CTO & Co-Founder',
      background: 'Ex-Principal Engineer at OpenAI, MIT Computer Science',
      focus: 'AI Architecture & Engineering'
    },
    {
      name: 'Dr. Aisha Patel',
      role: 'Head of AI Research',
      background: 'Former Research Scientist at DeepMind, PhD in Machine Learning',
      focus: 'Agent Intelligence & Learning'
    },
    {
      name: 'James Kim',
      role: 'VP of Engineering',
      background: 'Former Lead at Stripe, Built scalable systems at Uber',
      focus: 'Platform Infrastructure'
    }
  ];

  const values = [
    {
      icon: Blocks,
      title: 'Modular Design',
      description: 'Our agents are built as independent blocks that connect seamlessly to create powerful workflows.'
    },
    {
      icon: Users,
      title: 'Human-Centric',
      description: 'AI should enhance human decision-making with intelligent automation and clear oversight controls.'
    },
    {
      icon: Shield,
      title: 'Predictable Results',
      description: 'Hard rules, automatic retries, and transparent execution ensure reliable outcomes every time.'
    },
    {
      icon: Zap,
      title: 'No-Code Innovation',
      description: 'Complex automation shouldn\'t require complex setup. Our visual pipeline builder makes AI accessible to everyone.'
    }
  ];

  const technologies = [
    'Multi-Agent Architecture',
    'Visual Pipeline Builder',
    'Token-Based Pricing',
    'Enterprise Security',
    'API Integrations',
    'Real-time Monitoring'
  ];

  const stats = [
    { number: '50+', label: 'Pre-built Agents' },
    { number: '10k+', label: 'Automated Workflows' },
    { number: '80%', label: 'Time Saved on Tasks' },
    { number: '99.9%', label: 'Success Rate' }
  ];

  const certifications = [
    'SOC 2 Type II',
    'GDPR Compliant',
    'ISO 27001',
    'CCPA Compliant'
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-24 px-4 bg-background relative overflow-hidden">
          <div className="cosmic-grid absolute inset-0 opacity-30"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 group transition-colors"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
              About Resworb
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              We're building the future of work where plug-and-play AI agents automate complex workflows, so teams can focus on strategy, creativity, and meaningful impact.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="cosmic-glow px-6 py-4 rounded-2xl border border-border/50 bg-background/50">
                  <div className="text-2xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8 mb-16">
              <Card className="cosmic-glass border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Target size={24} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To democratize AI automation with plug-and-play agents that require no coding. Every professional should have access to intelligent automation that transforms their workflows.
                  </p>
                </CardContent>
              </Card>

              <Card className="cosmic-glass border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Eye size={24} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A world where every team has specialized AI agents—Finance, Legal, Research, Admin—that work together seamlessly to automate entire business processes.
                  </p>
                </CardContent>
              </Card>

              <Card className="cosmic-glass border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Heart size={24} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Our Promise</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To build reliable, predictable AI agents with hard rules, automatic retries, and human-in-loop controls. No surprises, just consistent results.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Values Grid */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <Card key={index} className="cosmic-glass border-border/50 group hover:border-primary/30 transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <value.icon size={20} className="text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">{value.title}</h3>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-16 px-4 bg-muted/20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Users size={16} className="text-primary" />
                <span className="text-sm text-primary font-medium">Meet Our Team</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Led by AI & Product Experts
              </h2>
              
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our team combines decades of experience from leading tech companies with cutting-edge AI research.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="cosmic-glass border-border/50">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                        <Users size={24} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                        <p className="text-primary font-medium mb-2">{member.role}</p>
                        <p className="text-sm text-muted-foreground mb-3">{member.background}</p>
                        <Badge variant="secondary" className="text-xs">
                          {member.focus}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology & Security */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                  <Sparkles size={16} className="text-primary" />
                  <span className="text-sm text-primary font-medium">Technology Stack</span>
                </div>
                
                <h2 className="text-3xl font-bold mb-6">
                  Built for Plug-and-Play Automation
                </h2>
                
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Resworb's modular agent architecture lets you pick specialized AI agents and connect them into powerful 
                  workflows without any coding. Our visual pipeline builder makes complex automation accessible to everyone.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {technologies.map((tech, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-primary flex-shrink-0" />
                      <span className="text-sm">{tech}</span>
                    </div>
                  ))}
                </div>

                <Button className="bg-primary hover:bg-primary-foreground hover:text-primary">
                  Learn More About Our Tech
                </Button>
              </div>

              <div className="space-y-6">
                <Card className="cosmic-glass border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Shield size={20} className="text-primary" />
                      <h3 className="font-semibold">Enterprise Security</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your data is protected with bank-grade security and compliance certifications.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {certifications.map((cert, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="cosmic-glass border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp size={20} className="text-primary" />
                      <h3 className="font-semibold">Proven Results</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Teams using Resworb report 80% time savings on routine tasks and can build automation 
                      workflows in minutes, not months.
                    </p>
                  </CardContent>
                </Card>

                <Card className="cosmic-glass border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Globe size={20} className="text-primary" />
                      <h3 className="font-semibold">Global Scale</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Supporting teams across 50+ countries with 99.9% uptime and 24/7 reliability.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-muted/20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join the Future of Work?
            </h2>
            
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              We're always looking for talented individuals who share our vision of AI-augmented productivity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary-foreground hover:text-primary">
                View Open Positions
              </Button>
              <Button variant="outline" size="lg">
                Contact Our Team
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;