import React from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft,
  Share2,
  Bookmark,
  ThumbsUp,
  MessageCircle,
  TrendingUp,
  ArrowRight
} from 'lucide-react';

const BlogPost = () => {
  const { id } = useParams();

  // Mock blog post data - in a real app, this would come from an API
  const blogPost = {
    id: 1,
    title: 'The Future of AI Agents in Business Automation',
    excerpt: 'Discover how AI agents are revolutionizing business processes and what the future holds for intelligent automation.',
    content: `
# Introduction

Artificial Intelligence agents are transforming the way businesses operate, bringing unprecedented levels of automation and efficiency to complex workflows. As we move into 2024, the landscape of AI-powered business automation continues to evolve at a rapid pace.

## What are AI Agents?

AI agents are autonomous software programs that can perceive their environment, make decisions, and take actions to achieve specific goals. Unlike traditional automation tools, AI agents can adapt to changing conditions and learn from their experiences.

### Key Characteristics:
- **Autonomy**: Can operate independently without constant human intervention
- **Adaptability**: Learn and adjust behavior based on new information
- **Goal-oriented**: Designed to achieve specific business objectives
- **Collaborative**: Can work together with other agents and humans

## The Current State of Business Automation

Today's businesses are dealing with increasingly complex processes that require intelligent decision-making. Traditional automation has reached its limits, creating a need for more sophisticated solutions.

### Common Challenges:
1. **Process Complexity**: Modern workflows involve multiple systems and decision points
2. **Data Volume**: Businesses generate massive amounts of data that need processing
3. **Scalability**: Traditional automation struggles to scale with business growth
4. **Flexibility**: Static rules-based systems can't adapt to changing conditions

## How AI Agents are Changing the Game

AI agents address these challenges by providing intelligent, adaptive automation that can handle complex scenarios and make decisions in real-time.

### Real-World Applications:

**Customer Service**
AI agents can handle customer inquiries across multiple channels, escalating complex issues to human agents when necessary.

**Financial Operations**
Automated invoice processing, expense management, and financial reporting with intelligent anomaly detection.

**Supply Chain Management**
Dynamic inventory optimization and supplier relationship management based on real-time market conditions.

**Human Resources**
Intelligent candidate screening, employee onboarding, and performance monitoring.

## The Technology Behind AI Agents

Modern AI agents leverage several key technologies:

### Machine Learning
Enables agents to learn from historical data and improve their performance over time.

### Natural Language Processing
Allows agents to understand and process human language, making them more accessible to non-technical users.

### Computer Vision
Enables agents to process visual information and make decisions based on images and videos.

### Reinforcement Learning
Helps agents learn optimal strategies through trial and error in simulated environments.

## Implementation Best Practices

Successfully implementing AI agents requires careful planning and consideration of several factors:

### 1. Start Small
Begin with simple, well-defined processes before tackling complex workflows.

### 2. Data Quality
Ensure your data is clean, consistent, and properly labeled for training AI models.

### 3. Human-AI Collaboration
Design systems that complement human capabilities rather than replacing them entirely.

### 4. Continuous Monitoring
Implement robust monitoring and feedback systems to ensure agents perform as expected.

### 5. Security and Compliance
Ensure AI agents meet all relevant security and regulatory requirements.

## Future Trends and Predictions

The future of AI agents in business automation looks incredibly promising:

### Multi-Agent Systems
Networks of specialized agents working together to solve complex business problems.

### Explainable AI
Agents that can explain their decision-making process, increasing trust and adoption.

### No-Code AI
Platforms that allow business users to create and deploy AI agents without programming knowledge.

### Edge Computing
AI agents running on edge devices for real-time processing and reduced latency.

## Getting Started with AI Agents

If you're considering implementing AI agents in your business, here are some steps to get started:

1. **Assess Your Needs**: Identify processes that would benefit from intelligent automation
2. **Choose the Right Platform**: Select a platform that matches your technical capabilities and business requirements
3. **Start with a Pilot**: Begin with a small-scale implementation to learn and iterate
4. **Scale Gradually**: Expand your AI agent deployment as you gain experience and confidence

## Conclusion

AI agents represent the next evolution in business automation, offering unprecedented capabilities for handling complex, dynamic processes. As the technology continues to mature, businesses that embrace AI agents will gain significant competitive advantages through improved efficiency, accuracy, and scalability.

The future belongs to organizations that can successfully integrate human intelligence with artificial intelligence, creating hybrid systems that leverage the best of both worlds.
    `,
    author: 'Sarah Chen',
    authorBio: 'Sarah is a senior AI researcher and consultant specializing in business automation. She has over 10 years of experience helping companies implement AI solutions.',
    date: '2024-01-15',
    readTime: '8 min',
    category: 'ai',
    tags: ['AI', 'Business', 'Future Tech', 'Automation'],
    likes: 142,
    comments: 28,
    shares: 35
  };

  const relatedPosts = [
    {
      id: 2,
      title: 'Getting Started with AI Agents: A Complete Guide',
      author: 'Michael Rodriguez',
      readTime: '12 min',
      category: 'tutorials'
    },
    {
      id: 4,
      title: '10 Creative Ways to Use AI Agents in Your Workflow',
      author: 'David Park',
      readTime: '10 min',
      category: 'automation'
    },
    {
      id: 6,
      title: 'Best Practices for AI Agent Security and Compliance',
      author: 'Robert Kim',
      readTime: '9 min',
      category: 'tutorials'
    }
  ];

  const tableOfContents = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'what-are-ai-agents', title: 'What are AI Agents?' },
    { id: 'current-state', title: 'The Current State of Business Automation' },
    { id: 'changing-the-game', title: 'How AI Agents are Changing the Game' },
    { id: 'technology', title: 'The Technology Behind AI Agents' },
    { id: 'best-practices', title: 'Implementation Best Practices' },
    { id: 'future-trends', title: 'Future Trends and Predictions' },
    { id: 'getting-started', title: 'Getting Started with AI Agents' },
    { id: 'conclusion', title: 'Conclusion' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      
      <main className="flex-1">
        {/* Back Navigation */}
        <div className="bg-muted/30 py-4">
          <div className="max-w-4xl mx-auto px-6">
            <Link to="/blog">
              <Button variant="ghost" className="group">
                <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <Badge className="mb-4 capitalize">{blogPost.category}</Badge>
                <h1 className="text-3xl md:text-5xl font-medium tracking-tight mb-6 text-balance">
                  {blogPost.title}
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  {blogPost.excerpt}
                </p>
                
                {/* Author and Meta Info */}
                <div className="flex flex-wrap items-center gap-6 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="font-medium">{blogPost.author}</div>
                      <div className="text-sm text-muted-foreground">Author</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(blogPost.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {blogPost.readTime}
                    </div>
                  </div>
                </div>

                {/* Social Actions */}
                <div className="flex items-center gap-4 mb-8">
                  <Button variant="outline" size="sm" className="cosmic-glass">
                    <ThumbsUp className="mr-2 h-4 w-4" />
                    {blogPost.likes} Likes
                  </Button>
                  <Button variant="outline" size="sm" className="cosmic-glass">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    {blogPost.comments} Comments
                  </Button>
                  <Button variant="outline" size="sm" className="cosmic-glass">
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="cosmic-glass">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {blogPost.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Article Content with Sidebar */}
        <section className="py-8 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="lg:grid lg:grid-cols-4 lg:gap-12">
              {/* Table of Contents - Desktop Sidebar */}
              <div className="lg:col-span-1 mb-8 lg:mb-0">
                <Card className="sticky top-8 cosmic-glass border-border/50">
                  <CardContent className="p-6">
                    <h3 className="font-medium mb-4">Table of Contents</h3>
                    <nav className="space-y-2">
                      {tableOfContents.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1"
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-li:text-foreground prose-a:text-primary hover:prose-a:text-primary/80"
                >
                  {/* Hero Image Placeholder */}
                  <div className="mb-12 h-64 md:h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-24 w-24 text-primary/60" />
                  </div>

                  {/* Article Content */}
                  <div className="space-y-8">
                    {blogPost.content.split('\n\n').map((paragraph, index) => {
                      if (paragraph.startsWith('#')) {
                        const level = paragraph.match(/^#+/)[0].length;
                        const text = paragraph.replace(/^#+\s/, '');
                        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                        
                        if (level === 1) {
                          return (
                            <h1 key={index} id={id} className="text-3xl font-medium mb-4 mt-12">
                              {text}
                            </h1>
                          );
                        } else if (level === 2) {
                          return (
                            <h2 key={index} id={id} className="text-2xl font-medium mb-4 mt-10">
                              {text}
                            </h2>
                          );
                        } else if (level === 3) {
                          return (
                            <h3 key={index} id={id} className="text-xl font-medium mb-3 mt-8">
                              {text}
                            </h3>
                          );
                        }
                      } else if (paragraph.startsWith('###')) {
                        return (
                          <div key={index} className="bg-muted/50 p-4 rounded-lg mt-6">
                            <h4 className="font-medium mb-2">{paragraph.replace('### ', '').replace(':', '')}</h4>
                          </div>
                        );
                      } else if (paragraph.includes('**') && paragraph.includes('AI')) {
                        return (
                          <div key={index} className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                            <p className="font-medium">{paragraph.replace(/\*\*/g, '')}</p>
                          </div>
                        );
                      } else if (paragraph.match(/^\d+\./)) {
                        const items = paragraph.split('\n').filter(line => line.trim());
                        return (
                          <ol key={index} className="list-decimal list-inside space-y-2 ml-4">
                            {items.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-foreground">
                                {item.replace(/^\d+\.\s*/, '')}
                              </li>
                            ))}
                          </ol>
                        );
                      } else if (paragraph.startsWith('- ')) {
                        const items = paragraph.split('\n').filter(line => line.trim());
                        return (
                          <ul key={index} className="list-disc list-inside space-y-2 ml-4">
                            {items.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-foreground">
                                {item.replace(/^-\s*/, '')}
                              </li>
                            ))}
                          </ul>
                        );
                      } else if (paragraph.trim()) {
                        return (
                          <p key={index} className="text-foreground leading-relaxed">
                            {paragraph}
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <Separator className="my-16" />

        {/* Author Bio */}
        <section className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <Card className="cosmic-glass border-border/50">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <User className="h-10 w-10 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium mb-2">About {blogPost.author}</h3>
                    <p className="text-muted-foreground mb-4">{blogPost.authorBio}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Follow</Button>
                      <Button variant="outline" size="sm">View Profile</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Related Posts */}
        <section className="py-16 px-6 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl font-medium text-center mb-4">Related Articles</h2>
              <p className="text-muted-foreground text-center">
                Continue reading to expand your knowledge
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/blog/${post.id}`}>
                    <Card className="h-full cursor-pointer transition-all duration-200 hover:shadow-lg border-border/50 cosmic-glass group">
                      <CardContent className="p-6">
                        <Badge variant="secondary" className="mb-3 capitalize">
                          {post.category}
                        </Badge>
                        <h3 className="font-medium mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {post.readTime}
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-4">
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
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;