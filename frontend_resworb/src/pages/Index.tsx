
import React, { useState } from 'react';
import Header from '@/components/Header';
import NewHeroSection from '@/components/NewHeroSection';
import WhyResworb from '@/components/WhyResworb';
import EmotionalStorytelling from '@/components/EmotionalStorytelling';
import NewTestimonials from '@/components/NewTestimonials';
import NewHowItWorks from '@/components/NewHowItWorks';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut';

const Index = () => {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useKeyboardShortcut({
    key: 'k',
    modifiers: { ctrl: true },
    callback: () => setIsCommandPaletteOpen(true)
  });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main>
        <NewHeroSection />
        <WhyResworb />
        <EmotionalStorytelling />
        <NewTestimonials />
        <NewHowItWorks />
        <CallToAction />
      </main>
      <Footer />
      <CommandPalette 
        open={isCommandPaletteOpen} 
        onOpenChange={setIsCommandPaletteOpen} 
      />
    </div>
  );
};

export default Index;
