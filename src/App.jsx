import React, { useState, useEffect } from 'react';
import TopHeader from './components/TopHeader';
import StickySubNav from './components/StickySubNav';
import HeroSection from './components/HeroSection';
import FeaturedWork from './components/FeaturedWork';
import RecentProjects from './components/RecentProjects';
import TechStack from './components/TechStack';
import ClientFeedback from './components/ClientFeedback';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BottomDockNav from './components/BottomDockNav';
import TerminalModal from './components/TerminalModal';
import { NAV_SECTIONS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (const section of NAV_SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <TopHeader
        activeSection={activeSection}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      <StickySubNav
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main>
        <HeroSection />
        <FeaturedWork />
        <RecentProjects />
        <TechStack />
        <ClientFeedback />
        <ContactSection />
      </main>

      <Footer />

      <BottomDockNav
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </>
  );
}