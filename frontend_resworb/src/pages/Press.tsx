import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Download, ExternalLink, Calendar, User, Mail, Phone } from 'lucide-react';

const Press = () => {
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

  const pressReleases = [
    {
      title: "Resworb Launches Revolutionary AI Agent Orchestration Platform",
      date: "November 15, 2024",
      excerpt: "Company introduces groundbreaking platform that enables multiple AI agents to work together seamlessly, revolutionizing automation workflows."
    },
    {
      title: "Resworb Secures Series A Funding to Expand AI Agent Technology",
      date: "October 20, 2024",
      excerpt: "Investment will accelerate development of multi-agent AI systems and expand global market presence."
    },
    {
      title: "Industry Leaders Adopt Resworb's AI Agent Platform for Enterprise Automation",
      date: "September 10, 2024",
      excerpt: "Fortune 500 companies report 80% reduction in manual processes after implementing Resworb's AI agent workflows."
    }
  ];

  const coverage = [
    {
      publication: "TechCrunch",
      title: "The Future of AI Automation is Multi-Agent Systems",
      date: "November 20, 2024",
      url: "#"
    },
    {
      publication: "Forbes",
      title: "How Resworb is Changing Enterprise AI Implementation",
      date: "November 12, 2024",
      url: "#"
    },
    {
      publication: "VentureBeat",
      title: "AI Agents Working Together: The Next Frontier",
      date: "October 25, 2024",
      url: "#"
    }
  ];

  const mediaAssets = [
    { name: "Company Logo (High-res)", type: "PNG", size: "2.1 MB" },
    { name: "Executive Headshots", type: "ZIP", size: "15.3 MB" },
    { name: "Product Screenshots", type: "ZIP", size: "8.7 MB" },
    { name: "Company Fact Sheet", type: "PDF", size: "1.2 MB" }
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
                <Calendar className="w-4 h-4 mr-2" />
                Press & Media
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              Resworb in the News
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            >
              Stay updated with the latest news, announcements, and media coverage 
              about Resworb's AI agent orchestration technology.
            </motion.p>

            <motion.div variants={itemVariants}>
              <Button size="lg" className="cosmic-glow">
                <Mail className="w-5 h-5 mr-2" />
                Contact Press Team
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Latest Press Releases */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Latest Press Releases</h2>
              <p className="text-muted-foreground">Official company announcements and news</p>
            </motion.div>

            <div className="grid gap-6 mb-16">
              {pressReleases.map((release, index) => (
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
                          <h3 className="text-xl font-semibold mb-2">{release.title}</h3>
                          <p className="text-muted-foreground mb-3">{release.excerpt}</p>
                          <p className="text-sm text-muted-foreground">{release.date}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Read More
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Media Coverage */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Media Coverage</h2>
              <p className="text-muted-foreground">Featured articles and mentions</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {coverage.map((article, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="cosmic-glass hover:scale-105 transition-transform duration-300 cursor-pointer">
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-3">{article.publication}</Badge>
                      <h3 className="font-semibold mb-2">{article.title}</h3>
                      <p className="text-sm text-muted-foreground">{article.date}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Media Kit */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Media Assets */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6">Media Kit</h2>
                <p className="text-muted-foreground mb-8">
                  Download high-quality assets for your stories and coverage
                </p>
                
                <div className="space-y-4">
                  {mediaAssets.map((asset, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <h4 className="font-medium">{asset.name}</h4>
                        <p className="text-sm text-muted-foreground">{asset.type} • {asset.size}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Press Contact */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="cosmic-glass">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Press Contact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Sarah Chen</h4>
                      <p className="text-muted-foreground">Head of Communications</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span>press@resworb.com</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                        <span>+1 (555) 123-4567</span>
                      </div>
                    </div>

                    <div className="pt-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        For media inquiries, interview requests, or additional information
                      </p>
                      <Button className="w-full cosmic-glow">
                        <Mail className="w-4 h-4 mr-2" />
                        Send Media Inquiry
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Press;