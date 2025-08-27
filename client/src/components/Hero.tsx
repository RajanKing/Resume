import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 px-6">
      <div className="container mx-auto text-center z-10">
        <motion.div
          className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-2xl p-8 md:p-12 max-w-4xl mx-auto border border-white/20 dark:border-gray-700/30 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          data-testid="hero-card"
        >
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
              Rajan Mani Tripathi
            </span>
          </motion.h1>

          <motion.div 
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            transition={{ duration: 2, delay: 1 }}
          >
            <span className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-blue-600 dark:border-cyan-400">
              Data Scientist & AI Engineer
            </span>
          </motion.div>

          <motion.p 
            className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            Dedicated and results-driven Data Scientist with over 5 years of experience in leveraging Python and 
            advanced data science techniques to deliver impactful solutions. Passionate about transforming raw data 
            into meaningful insights and building scalable AI systems.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2 }}
          >
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid="button-contact"
            >
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
            
            <Button
              onClick={() => scrollToSection('projects')}
              variant="outline"
              className="px-8 py-3 rounded-lg text-lg border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
              data-testid="button-projects"
            >
              <FileText className="w-5 h-5 mr-2" />
              View Projects
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.5 }}
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-cyan-400" data-testid="stat-experience">5+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-purple-600 dark:text-purple-400" data-testid="stat-projects">20+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-green-600 dark:text-green-400" data-testid="stat-accuracy">95%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Model Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-orange-600 dark:text-orange-400" data-testid="stat-improvement">60%</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Efficiency Boost</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown 
            className="w-8 h-8 text-gray-400 dark:text-gray-500 cursor-pointer hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
            onClick={() => scrollToSection('about')}
            data-testid="scroll-indicator"
          />
        </motion.div>
      </div>
    </section>
  );
}
