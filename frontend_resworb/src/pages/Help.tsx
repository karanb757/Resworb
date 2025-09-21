import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  BookOpen, 
  Settings, 
  AlertCircle, 
  Code, 
  CreditCard, 
  User,
  MessageCircle,
  Mail,
  Phone,
  ExternalLink,
  Clock,
  ThumbsUp,
  ArrowRight
} from 'lucide-react';

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'getting-started', name: 'Getting Started', icon: BookOpen, color: 'bg-blue-100 text-blue-700' },
    { id: 'agents', name: 'Agent Library', icon: Settings, color: 'bg-green-100 text-green-700' },
    { id: 'troubleshooting', name: 'Troubleshooting', icon: AlertCircle, color: 'bg-red-100 text-red-700' },
    { id: 'api', name: 'API Documentation', icon: Code, color: 'bg-purple-100 text-purple-700' },
    { id: 'billing', name: 'Billing & Pricing', icon: CreditCard, color: 'bg-yellow-100 text-yellow-700' },
    { id: 'account', name: 'Account Management', icon: User, color: 'bg-indigo-100 text-indigo-700' }
  ];

  const popularArticles = [
    {
      id: 1,
      title: 'Getting Started with AI Agents',
      description: 'Learn how to set up your first AI agent workflow in minutes.',
      category: 'getting-started',
      readTime: '5 min',
      helpful: 142
    },
    {
      id: 2,
      title: 'Connecting Multiple Agents',
      description: 'How to chain agents together for complex workflows.',
      category: 'agents',
      readTime: '8 min',
      helpful: 98
    },
    {
      id: 3,
      title: 'API Authentication Guide',
      description: 'Step-by-step guide to authenticate with our API.',
      category: 'api',
      readTime: '3 min',
      helpful: 87
    },
    {
      id: 4,
      title: 'Understanding Pricing Tiers',
      description: 'Compare features across our pricing plans.',
      category: 'billing',
      readTime: '4 min',
      helpful: 76
    },
    {
      id: 5,
      title: 'Common Error Messages',
      description: 'Solutions for the most frequently encountered errors.',
      category: 'troubleshooting',
      readTime: '6 min',
      helpful: 134
    },
    {
      id: 6,
      title: 'Managing Team Members',
      description: 'How to add and manage users in your organization.',
      category: 'account',
      readTime: '7 min',
      helpful: 63
    }
  ];

  const filteredArticles = popularArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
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
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-background cosmic-gradient py-24">
          <div className="absolute inset-0 cosmic-grid opacity-20"></div>
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
                How can we <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">help you?</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Find answers to your questions and get the most out of our AI agent platform.
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for help articles, guides, and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 text-lg cosmic-glass border-border/50"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-12"
            >
              <motion.h2 
                variants={itemVariants}
                className="text-3xl font-medium text-center mb-4"
              >
                Browse by Category
              </motion.h2>
              <motion.p 
                variants={itemVariants}
                className="text-muted-foreground text-center"
              >
                Find help articles organized by topic
              </motion.p>
            </motion.div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
            >
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <motion.div key={category.id} variants={itemVariants}>
                    <Card 
                      className={`cursor-pointer transition-all duration-200 hover:shadow-lg border-border/50 cosmic-glass ${
                        selectedCategory === category.id ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <CardHeader className="text-center">
                        <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center mx-auto mb-3`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        <CardDescription>
                          Get help with {category.name.toLowerCase()}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
                className="cosmic-glass"
              >
                All Articles
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.id)}
                  className="cosmic-glass"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Articles */}
        <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h2 
                variants={itemVariants}
                className="text-3xl font-medium text-center mb-4"
              >
                {selectedCategory === 'all' ? 'Popular Articles' : `${categories.find(c => c.id === selectedCategory)?.name} Articles`}
              </motion.h2>
              <motion.p 
                variants={itemVariants}
                className="text-muted-foreground text-center mb-12"
              >
                {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'} found
              </motion.p>

              <motion.div 
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredArticles.map((article) => (
                  <motion.div key={article.id} variants={itemVariants}>
                    <Card className="h-full cursor-pointer transition-all duration-200 hover:shadow-lg border-border/50 cosmic-glass group">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {categories.find(c => c.id === article.category)?.name}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {article.readTime}
                          </div>
                        </div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {article.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                          {article.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <ThumbsUp className="h-4 w-4" />
                            {article.helpful} helpful
                          </div>
                          <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-medium mb-4">Still need help?</h2>
              <p className="text-muted-foreground mb-8">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="cosmic-glass border-border/50">
                  <CardHeader className="text-center">
                    <MessageCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Live Chat</CardTitle>
                    <CardDescription>
                      Get instant help from our support team
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Start Chat</Button>
                  </CardContent>
                </Card>

                <Card className="cosmic-glass border-border/50">
                  <CardHeader className="text-center">
                    <Mail className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Email Support</CardTitle>
                    <CardDescription>
                      Send us a detailed message
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      Send Email
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>

                <Card className="cosmic-glass border-border/50">
                  <CardHeader className="text-center">
                    <Phone className="h-8 w-8 text-primary mx-auto mb-2" />
                    <CardTitle className="text-lg">Phone Support</CardTitle>
                    <CardDescription>
                      Call us for urgent issues
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      +1 (555) 123-4567
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Help;