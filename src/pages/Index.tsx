
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ConversationalChatbot from '@/components/ConversationalChatbot';

import SkillTimeline from '@/components/SkillTimeline';

const Index = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Optimize the effect to reduce reflows and repaints
  useEffect(() => {
    // Enhanced observer configuration for mobile
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id') || '';
            setActiveSection(sectionId);

            // Add visible class to animate elements
            entry.target.querySelectorAll('.animate-on-scroll').forEach(el => {
              el.classList.add('animate-fade-in');
            });
          }
        });
      },
      {
        threshold: 0.2, // Reduced threshold for mobile
        rootMargin: '-10% 0px -10% 0px' // Added margin for better mobile detection
      }
    );

    // Observe all sections
    document.querySelectorAll('section[id]').forEach(section => {
      observer.observe(section);
    });

    // Enhanced smooth scrolling for mobile
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'nearest'
          });
        }
      }
    };

    // Add smooth scroll to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleSmoothScroll);
    });

    // Clean up
    return () => {
      observer.disconnect();
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleSmoothScroll);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <Navbar activeSection={activeSection} />

      <main className="relative">
        {/* Page content with mobile spacing */}
        <div className="space-y-0">
          <Hero />
          <About />
          <Projects />
          <SkillTimeline />
          <Skills />
          <Contact />
        </div>
      </main>

      <Footer />

      {/* Conversational AI Chatbot - Mobile optimized */}
      <ConversationalChatbot />
    </div>
  );
};

export default Index;
