import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText, Scale, AlertTriangle, UserCheck, CreditCard, Shield } from 'lucide-react';

const Terms = () => {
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

  const sections = [
    {
      icon: UserCheck,
      title: "Acceptance of Terms",
      content: "By accessing and using Resworb's services, you accept and agree to be bound by the terms and provision of this agreement."
    },
    {
      icon: FileText,
      title: "Service Description",
      content: "Resworb provides an AI-powered agent collaboration platform. We reserve the right to modify, suspend, or discontinue services at any time."
    },
    {
      icon: CreditCard,
      title: "Payment Terms",
      content: "Subscription fees are billed in advance on a monthly or annual basis. Refunds are provided according to our refund policy outlined separately."
    },
    {
      icon: Shield,
      title: "User Responsibilities",
      content: "You are responsible for maintaining the confidentiality of your account and for all activities that occur under your account."
    },
    {
      icon: AlertTriangle,
      title: "Prohibited Uses",
      content: "You may not use our service for any unlawful purpose or to solicit others to perform unlawful acts. Violation may result in service termination."
    },
    {
      icon: Scale,
      title: "Limitation of Liability",
      content: "In no event shall Resworb be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service."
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
              <Scale className="w-8 h-8 text-primary" />
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-6xl font-bold mb-6 text-balance"
            >
              Terms of Service
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
              Please read these terms carefully before using our services. Your use of Resworb constitutes acceptance of these terms.
            </motion.p>
            
            <motion.p 
              variants={itemVariants}
              className="text-sm text-muted-foreground"
            >
              Effective date: January 1, 2024
            </motion.p>
          </motion.div>
        </section>

        {/* Content Sections */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  variants={itemVariants}
                  className="cosmic-card p-8 rounded-2xl"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <section.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{section.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Additional Terms */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="mt-16 cosmic-card p-8 rounded-2xl max-w-4xl mx-auto"
            >
              <h3 className="text-2xl font-semibold mb-6">Additional Important Terms</h3>
              <div className="space-y-6 text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Intellectual Property</h4>
                  <p>The service and its original content, features, and functionality are owned by Resworb and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Termination</h4>
                  <p>We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever including without limitation if you breach the Terms.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Changes to Terms</h4>
                  <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.</p>
                </div>
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              className="mt-16 text-center cosmic-card p-8 rounded-2xl max-w-2xl mx-auto"
            >
              <h3 className="text-2xl font-semibold mb-4">Questions About These Terms?</h3>
              <p className="text-muted-foreground mb-6">
                If you have any questions about these Terms of Service, please contact us at legal@resworb.com
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;