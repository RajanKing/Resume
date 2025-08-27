import React, { useState } from 'react';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Contact } from '@/components/Contact';
import { MiniGame } from '@/components/MiniGame';

export function Portfolio() {
  const [isGameOpen, setIsGameOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 relative overflow-x-hidden">
      <AnimatedBackground />
      
      <Navigation onGameOpen={() => setIsGameOpen(true)} />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <MiniGame 
        isOpen={isGameOpen} 
        onClose={() => setIsGameOpen(false)} 
      />

      {/* Footer */}
      <footer className="relative z-10 bg-white/10 dark:bg-black/30 backdrop-blur-lg border-t border-white/20 dark:border-gray-700/30 py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            © 2024 Rajan Mani Tripathi. Built with React, TypeScript, and passion for data science.
          </p>
        </div>
      </footer>
    </div>
  );
}
