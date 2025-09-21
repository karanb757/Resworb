import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Users, 
  Handshake, 
  HelpCircle,
  Send,
  ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Please provide more details'),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const Contact = () => {
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = (data: ContactFormData) => {
    console.log('Contact form submitted:', data);
    // TODO: Implement actual form submission
  };

  const contactMethods = [
    {
      icon: MessageSquare,
      title: 'Agent Library Demo',
      description: 'See our 50+ pre-built agents and visual pipeline builder in action',
      action: 'Book a Demo',
      highlight: true
    },
    {
      icon: HelpCircle,
      title: 'Technical Support',
      description: 'Get help with agent setup, integrations, and workflow troubleshooting',
      action: 'Get Support',
      highlight: false
    },
    {
      icon: Handshake,
      title: 'Custom Agent Development',
      description: 'Need specialized agents? We build custom automation for enterprise teams',
      action: 'Discuss Requirements',
      highlight: false
    },
    {
      icon: Users,
      title: 'General Inquiries',
      description: 'Press, partnerships, careers, and other business questions',
      action: 'Send Message',
      highlight: false
    }
  ];

  const faqs = [
    {
      question: 'How quickly can we start using AI agents?',
      answer: 'Most teams can set up their first automated workflow within 30 minutes. Our pre-built agents require no coding—just connect them to your tools and configure the workflow in our visual builder.'
    },
    {
      question: 'What types of agents do you offer?',
      answer: 'We have 50+ specialized agents including Finance Agent (expense reports, invoices), Research Agent (data gathering, analysis), Legal Agent (document review), Admin Agent (scheduling, emails), and many more.'
    },
    {
      question: 'How does the token-based pricing work?',
      answer: 'You pay only for what you use. Each agent task costs tokens based on complexity—simple tasks start at $0.01. No monthly subscriptions, no hidden fees, completely transparent pricing.'
    },
    {
      question: 'Can I build custom workflows?',
      answer: 'Yes! Our visual pipeline builder lets you chain multiple agents together. For example: Research Agent → Finance Agent → Admin Agent for complete expense workflow automation.'
    },
    {
      question: 'What happens if an agent makes a mistake?',
      answer: 'We use hard rules, automatic retries, and human-in-loop controls. If confidence is low, agents pause for your approval. You maintain full control over automated decisions.'
    }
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
              Get in Touch
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Ready to automate your workflows with plug-and-play AI agents? Let's transform how your team works together.
            </p>
          </div>
        </section>

        {/* Contact Methods Grid */}
        <section className="py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {contactMethods.map((method, index) => (
                <Card 
                  key={index} 
                  className={`cosmic-glass border-border/50 hover:border-primary/30 transition-all duration-300 group cursor-pointer ${
                    method.highlight ? 'ring-1 ring-primary/20' : ''
                  }`}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center ${
                      method.highlight ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                    } group-hover:scale-110 transition-transform`}>
                      <method.icon size={20} />
                    </div>
                    <h3 className="font-semibold mb-2">{method.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{method.description}</p>
                    <Button 
                      variant={method.highlight ? "default" : "outline"} 
                      size="sm" 
                      className="w-full"
                    >
                      {method.action}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="cosmic-glass border-border/50">
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John Smith" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address</FormLabel>
                              <FormControl>
                                <Input placeholder="john@company.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Acme Corp" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Subject</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="What can we help with?" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="sales">Sales Inquiry</SelectItem>
                                <SelectItem value="support">Technical Support</SelectItem>
                                <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                                <SelectItem value="press">Press Inquiry</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us more about how we can help..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary-foreground hover:text-primary group transition-all duration-300"
                      >
                        Send Message
                        <Send size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              {/* Company Info & FAQ */}
              <div className="space-y-8">
                {/* Company Information */}
                <Card className="cosmic-glass border-border/50">
                  <CardHeader>
                    <CardTitle>Company Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Headquarters</p>
                        <p className="text-sm text-muted-foreground">San Francisco, CA</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Mail size={20} className="text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">hello@resworb.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock size={20} className="text-primary mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium">Business Hours</p>
                        <p className="text-sm text-muted-foreground">Monday - Friday, 9 AM - 6 PM PST</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* FAQ Section */}
                <Card className="cosmic-glass border-border/50">
                  <CardHeader>
                    <CardTitle>Frequently Asked Questions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                          <AccordionTrigger className="text-left">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;