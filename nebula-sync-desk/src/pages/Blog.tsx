import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight,
  Filter,
  TrendingUp
} from 'lucide-react';

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'ai', name: 'AI & Machine Learning', count: 12 },
    { id: 'automation', name: 'Automation', count: 8 },
    { id: 'tutorials', name: 'Tutorials', count: 15 },
    { id: 'case-studies', name: 'Case Studies', count: 6 },
    { id: 'product', name: 'Product Updates', count: 9 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI Agents in Business Automation',
      excerpt: 'Discover how AI agents are revolutionizing business processes and what the future holds for intelligent automation.',
      author: 'Sarah Chen',
      date: '2024-01-15',
      readTime: '8 min',
      category: 'ai',
      image: '/api/placeholder/600/300',
      featured: true,
      tags: ['AI', 'Business', 'Future Tech']
    },
    {
      id: 2,
      title: 'Getting Started with AI Agents: A Complete Guide',
      excerpt: 'Everything you need to know to start automating your workflows with AI agents, from setup to advanced configurations.',
      author: 'Michael Rodriguez',
      date: '2024-01-12',
      readTime: '12 min',
      category: 'tutorials',
      image: '/api/placeholder/600/300',
      featured: false,
      tags: ['Tutorial', 'Getting Started', 'Agents']
    },
    {
      id: 3,
      title: 'How TechCorp Saved 40 Hours Per Week with AI Automation',
      excerpt: 'A detailed case study showing how a growing company transformed their operations using our AI agent platform.',
      author: 'Emily Johnson',
      date: '2024-01-10',
      readTime: '6 min',
      category: 'case-studies',
      image: '/api/placeholder/600/300',
      featured: false,
      tags: ['Case Study', 'ROI', 'Success Story']
    },
    {
      id: 4,
      title: '10 Creative Ways to Use AI Agents in Your Workflow',
      excerpt: 'Explore innovative applications of AI agents beyond traditional automation to boost productivity and creativity.',
      author: 'David Park',
      date: '2024-01-08',
      readTime: '10 min',
      category: 'automation',
      image: '/api/placeholder/600/300',
      featured: false,
      tags: ['Automation', 'Productivity', 'Innovation']
    },
    {
      id: 5,
      title: 'New Agent Library: Finance and Accounting Automation',
      excerpt: 'Introducing our latest collection of AI agents specifically designed for financial processes and accounting workflows.',
      author: 'Lisa Thompson',
      date: '2024-01-05',
      readTime: '5 min',
      category: 'product',
      image: '/api/placeholder/600/300',
      featured: false,
      tags: ['Product Update', 'Finance', 'New Features']
    },
    {
      id: 6,
      title: 'Best Practices for AI Agent Security and Compliance',
      excerpt: 'Learn how to implement AI agents while maintaining security standards and regulatory compliance in your organization.',
      author: 'Robert Kim',
      date: '2024-01-03',
      readTime: '9 min',
      category: 'tutorials',
      image: '/api/placeholder/600/300',
      featured: false,
      tags: ['Security', 'Compliance', 'Best Practices']
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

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
          <div className="relative max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl md:text-6xl font-medium tracking-tight mb-6">
                Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Blog</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Insights, tutorials, and stories about AI automation and the future of work.
              </p>
              
              {/* Search Bar */}
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 cosmic-glass border-border/50"
                />
              </div>
            </motion.div>

            {/* Featured Article */}
            {featuredPost && selectedCategory === 'all' && !searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-16"
              >
                <Card className="cosmic-glass border-border/50 overflow-hidden group cursor-pointer">
                  <div className="md:flex">
                    <div className="md:w-1/2">
                      <div className="h-64 md:h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <TrendingUp className="h-24 w-24 text-primary/60" />
                      </div>
                    </div>
                    <div className="md:w-1/2 p-8">
                      <Badge className="mb-4">Featured</Badge>
                      <h2 className="text-2xl md:text-3xl font-medium mb-4 group-hover:text-primary transition-colors">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground mb-6 line-clamp-3">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {featuredPost.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(featuredPost.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {featuredPost.readTime}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {featuredPost.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Link to={`/blog/${featuredPost.id}`}>
                        <Button className="group">
                          Read Article
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </section>

        {/* Categories and Articles */}
        <section className="py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <Filter className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-medium">Filter by Category</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedCategory === 'all' ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory('all')}
                  className="cosmic-glass"
                >
                  All Articles ({blogPosts.length})
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category.id)}
                    className="cosmic-glass"
                  >
                    {category.name} ({category.count})
                  </Button>
                ))}
              </div>
            </motion.div>

            {/* Articles Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div 
                variants={itemVariants}
                className="mb-8"
              >
                <h2 className="text-2xl font-medium mb-2">
                  {selectedCategory === 'all' ? 'Latest Articles' : `${categories.find(c => c.id === selectedCategory)?.name} Articles`}
                </h2>
                <p className="text-muted-foreground">
                  {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} found
                </p>
              </motion.div>

              <motion.div 
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {regularPosts.map((post) => (
                  <motion.div key={post.id} variants={itemVariants}>
                    <Link to={`/blog/${post.id}`}>
                      <Card className="h-full cursor-pointer transition-all duration-200 hover:shadow-lg border-border/50 cosmic-glass group">
                        <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                          <TrendingUp className="h-12 w-12 text-primary/40" />
                        </div>
                        <CardHeader>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {categories.find(c => c.id === post.category)?.name}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {post.readTime}
                            </div>
                          </div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </CardTitle>
                          <CardDescription className="line-clamp-3">
                            {post.excerpt}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {post.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(post.date).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1 mb-4">
                            {post.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {post.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{post.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-primary group-hover:underline">
                              Read more
                            </span>
                            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-medium mb-4">Stay Updated</h2>
              <p className="text-muted-foreground mb-8">
                Get the latest articles and insights delivered to your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <Input
                  placeholder="Enter your email"
                  className="cosmic-glass"
                />
                <Button className="cosmic-glow">
                  Subscribe
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground mt-4">
                No spam. Unsubscribe at any time.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;