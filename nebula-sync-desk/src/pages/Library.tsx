import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  Database, 
  MessageSquare, 
  BarChart, 
  Link2,
  Zap,
  FileText,
  Image,
  Calendar,
  Mail,
  Calculator
} from 'lucide-react';

const Library = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const categories = [
    { id: 'all', label: 'All Agents', count: 48 },
    { id: 'data', label: 'Data Processing', count: 12 },
    { id: 'communication', label: 'Communication', count: 8 },
    { id: 'analysis', label: 'Analysis', count: 15 },
    { id: 'integration', label: 'Integration', count: 13 }
  ];

  const agents = [
    {
      id: 1,
      name: "CSV Data Processor",
      category: 'data',
      icon: Database,
      description: "Parse, validate, and transform CSV files with intelligent error handling and data type detection.",
      rating: 4.8,
      downloads: 2540,
      tags: ['CSV', 'Data Processing', 'Validation'],
      difficulty: 'Easy'
    },
    {
      id: 2,
      name: "Email Campaign Manager",
      category: 'communication',
      icon: Mail,
      description: "Automate email campaigns with personalization, scheduling, and performance tracking.",
      rating: 4.9,
      downloads: 1890,
      tags: ['Email', 'Marketing', 'Automation'],
      difficulty: 'Medium'
    },
    {
      id: 3,
      name: "Analytics Reporter",
      category: 'analysis',
      icon: BarChart,
      description: "Generate comprehensive analytics reports from multiple data sources with custom visualizations.",
      rating: 4.7,
      downloads: 3210,
      tags: ['Analytics', 'Reporting', 'Visualization'],
      difficulty: 'Advanced'
    },
    {
      id: 4,
      name: "Slack Integration Bot",
      category: 'integration',
      icon: MessageSquare,
      description: "Connect your workflows to Slack with real-time notifications and interactive commands.",
      rating: 4.6,
      downloads: 1650,
      tags: ['Slack', 'Integration', 'Notifications'],
      difficulty: 'Easy'
    },
    {
      id: 5,
      name: "API Data Fetcher",
      category: 'integration',
      icon: Link2,
      description: "Reliably fetch and process data from REST APIs with retry logic and error handling.",
      rating: 4.8,
      downloads: 2890,
      tags: ['API', 'REST', 'Integration'],
      difficulty: 'Medium'
    },
    {
      id: 6,
      name: "Document Generator",
      category: 'data',
      icon: FileText,
      description: "Create dynamic documents from templates with data binding and export capabilities.",
      rating: 4.5,
      downloads: 1420,
      tags: ['Documents', 'Templates', 'PDF'],
      difficulty: 'Easy'
    },
    {
      id: 7,
      name: "Image Optimizer",
      category: 'data',
      icon: Image,
      description: "Automatically optimize, resize, and format images for web and mobile applications.",
      rating: 4.7,
      downloads: 980,
      tags: ['Images', 'Optimization', 'Media'],
      difficulty: 'Easy'
    },
    {
      id: 8,
      name: "Calendar Scheduler",
      category: 'communication',
      icon: Calendar,
      description: "Smart calendar management with automatic scheduling, conflict resolution, and reminders.",
      rating: 4.9,
      downloads: 2150,
      tags: ['Calendar', 'Scheduling', 'Events'],
      difficulty: 'Medium'
    },
    {
      id: 9,
      name: "Financial Calculator",
      category: 'analysis',
      icon: Calculator,
      description: "Perform complex financial calculations including ROI, NPV, and risk assessments.",
      rating: 4.6,
      downloads: 1780,
      tags: ['Finance', 'Calculations', 'Analysis'],
      difficulty: 'Advanced'
    }
  ];

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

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
                <Zap className="w-4 h-4 mr-2" />
                AI Agent Library
              </Badge>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              Discover AI Agents
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            >
              Browse our extensive library of pre-built AI agents. From data processing 
              to communication automation, find the perfect agents for your workflows.
            </motion.p>

            <motion.div variants={itemVariants} className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search agents..."
                  className="pl-10 cosmic-glass"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Filters and Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Categories */}
                <div className="lg:w-64">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <h3 className="font-semibold mb-4 flex items-center">
                      <Filter className="w-4 h-4 mr-2" />
                      Categories
                    </h3>
                    <TabsList className="flex flex-col h-auto space-y-2 bg-transparent p-0">
                      {categories.map(category => (
                        <TabsTrigger
                          key={category.id}
                          value={category.id}
                          className="w-full justify-between data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                        >
                          <span>{category.label}</span>
                          <Badge variant="secondary" className="ml-2">
                            {category.count}
                          </Badge>
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </motion.div>
                </div>

                {/* Agent Grid */}
                <div className="flex-1">
                  <TabsContent value={selectedCategory} className="mt-0">
                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {filteredAgents.map((agent, index) => (
                        <motion.div
                          key={agent.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                          <Card className="cosmic-glass hover:scale-105 transition-all duration-300 cursor-pointer h-full">
                            <CardHeader className="pb-4">
                              <div className="flex items-start justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className="p-2 rounded-lg bg-primary/10">
                                    <agent.icon className="w-5 h-5 text-primary" />
                                  </div>
                                  <div>
                                    <CardTitle className="text-lg">{agent.name}</CardTitle>
                                    <div className="flex items-center mt-1">
                                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                      <span className="text-sm text-muted-foreground ml-1">{agent.rating}</span>
                                    </div>
                                  </div>
                                </div>
                                <Badge className={getDifficultyColor(agent.difficulty)}>
                                  {agent.difficulty}
                                </Badge>
                              </div>
                            </CardHeader>
                            
                            <CardContent className="pt-0">
                              <p className="text-sm text-muted-foreground mb-4">
                                {agent.description}
                              </p>
                              
                              <div className="flex flex-wrap gap-1 mb-4">
                                {agent.tags.map(tag => (
                                  <Badge key={tag} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                              
                              <div className="flex items-center justify-between">
                                <div className="flex items-center text-sm text-muted-foreground">
                                  <Download className="w-4 h-4 mr-1" />
                                  {agent.downloads.toLocaleString()}
                                </div>
                                <Button size="sm" className="cosmic-glow">
                                  Install
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>

                    {filteredAgents.length === 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                      >
                        <p className="text-muted-foreground">No agents found matching your criteria.</p>
                      </motion.div>
                    )}
                  </TabsContent>
                </div>
              </div>
            </Tabs>
          </div>
        </section>

        {/* Featured Agents */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold mb-4">Featured Agents</h2>
              <p className="text-muted-foreground">Hand-picked agents that showcase the power of AI orchestration</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {agents.slice(0, 3).map((agent, index) => (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="cosmic-glass">
                    <CardContent className="p-6 text-center">
                      <div className="p-3 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                        <agent.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="font-semibold mb-2">{agent.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>
                      <Button variant="outline" size="sm" className="w-full">
                        Learn More
                      </Button>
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

export default Library;