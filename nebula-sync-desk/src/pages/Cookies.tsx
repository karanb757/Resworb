import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Cookie, Settings, BarChart3, Shield, Globe, Users } from 'lucide-react';

const Cookies = () => {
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

  const cookieTypes = [
    {
      icon: Settings,
      title: "Essential Cookies",
      description: "These cookies are necessary for the website to function and cannot be switched off.",
      examples: "Login status, session management, security tokens"
    },
    {
      icon: BarChart3,
      title: "Analytics Cookies",
      description: "These cookies help us understand how visitors interact with our website.",
      examples: "Page views, user behavior, performance metrics"
    },
    {
      icon: Users,
      title: "Functional Cookies",
      description: "These cookies enable enhanced functionality and personalization.",
      examples: "Language preferences, customized content, user settings"
    },
    {
      icon: Globe,
      title: "Marketing Cookies",
      description: "These cookies are used to deliver relevant advertisements to you.",
      examples: "Ad targeting, campaign tracking, social media integration"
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
              <Cookie className="w-8 h-8 text-primary" />
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 text-balance"
            >
              Cookie Policy
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
              Learn about how we use cookies and similar technologies to improve your experience on our website.
            </motion.p>
            
            <motion.p 
              variants={itemVariants}
              className="text-sm text-muted-foreground"
            >
              Last updated: January 2024
            </motion.p>
          </motion.div>
        </section>

        {/* What Are Cookies */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-4xl mx-auto"
            >
              <motion.div variants={itemVariants} className="cosmic-card p-8 rounded-2xl mb-12">
                <h2 className="text-3xl font-semibold mb-6">What Are Cookies?</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cookies are small text files that are placed on your computer or mobile device when you visit a website. 
                  They are widely used to make websites work more efficiently and to provide information to website owners.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies to enhance your browsing experience, analyze site traffic, and understand where our visitors are coming from.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Cookie Types */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.h2 
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="text-3xl font-semibold text-center mb-12"
            >
              Types of Cookies We Use
            </motion.h2>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {cookieTypes.map((cookie, index) => (
                <motion.div
                  key={cookie.title}
                  variants={itemVariants}
                  className="cosmic-card p-8 rounded-2xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <cookie.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{cookie.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-3">{cookie.description}</p>
                      <div className="text-sm text-muted-foreground">
                        <strong>Examples:</strong> {cookie.examples}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Cookie Management */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-4xl mx-auto"
            >
              <motion.div variants={itemVariants} className="cosmic-card p-8 rounded-2xl">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-4">Managing Your Cookie Preferences</h3>
                    <div className="space-y-4 text-muted-foreground">
                      <p>
                        You can control and manage cookies in various ways. Please note that removing or blocking 
                        cookies can impact your user experience and parts of our website may no longer be fully accessible.
                      </p>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Browser Settings</h4>
                        <p>Most web browsers allow you to control cookies through their settings preferences. Look for "cookies" or "privacy" settings in your browser menu.</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Third-Party Cookies</h4>
                        <p>Some cookies are placed by third-party services that appear on our pages. You can manage these through the respective third-party's privacy settings.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="text-center cosmic-card p-8 rounded-2xl max-w-2xl mx-auto"
            >
              <h3 className="text-2xl font-semibold mb-4">Questions About Cookies?</h3>
              <p className="text-muted-foreground mb-6">
                If you have any questions about our use of cookies, please contact us at privacy@resworb.com
              </p>
              <p className="text-sm text-muted-foreground">
                This cookie policy is part of our Privacy Policy and Terms of Service.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Cookies;