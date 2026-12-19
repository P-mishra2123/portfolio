import React, { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactModal } from './components/ContactModal';

const CONTACT_POPUP_INTERVAL_MS = 2 * 60 * 1000; // 2 minutes

export const App: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    if (isContactOpen) return;

    let timer: number | null = null;

    const schedule = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (document.visibilityState === 'visible') {
          setIsContactOpen(true);
        } else {
          schedule();
        }
      }, CONTACT_POPUP_INTERVAL_MS);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && timer === null) {
        schedule();
      }
    };

    schedule();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [isContactOpen]);

  return (
    <main
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip', fontFamily: "'Kanit', sans-serif" }}
    >
      <HeroSection onContactClick={() => setIsContactOpen(true)} />
      <MarqueeSection />
      <AboutSection onContactClick={() => setIsContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection onContactClick={() => setIsContactOpen(true)} />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </main>
  );
};

export default App;
