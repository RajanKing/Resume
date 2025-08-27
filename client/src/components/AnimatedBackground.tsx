import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: string;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
}

interface CodeSnippet {
  id: string;
  text: string;
  x: number;
  y: number;
  opacity: number;
}

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = React.useState<Particle[]>([]);
  const [codeSnippets, setCodeSnippets] = React.useState<CodeSnippet[]>([]);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [mouseTrail, setMouseTrail] = React.useState<Array<{x: number, y: number, id: string}>>([]);

  const codeTexts = [
    'import pandas as pd',
    'model.fit(X_train, y_train)',
    'df.head()',
    'np.array(data)',
    'plt.show()',
    'SELECT * FROM data',
    'from sklearn import *',
    'tensorflow.keras',
    'spark.sql(query)',
    'vertex_ai.search()'
  ];

  const floatingIcons = ['🐍', '📊', '🤖', '💻', '📈', '🔬', '⚡', '🎯', '🧠', '🔮'];

  useEffect(() => {
    const createParticle = (): Particle => ({
      id: Math.random().toString(36),
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 8 + 4,
      speedX: (Math.random() - 0.5) * 2,
      speedY: (Math.random() - 0.5) * 2,
      color: Math.random() > 0.5 ? 'primary' : 'accent'
    });

    const createCodeSnippet = (): CodeSnippet => ({
      id: Math.random().toString(36),
      text: codeTexts[Math.floor(Math.random() * codeTexts.length)],
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 50,
      opacity: 0.6
    });

    // Initialize particles
    const initialParticles = Array.from({ length: 15 }, createParticle);
    setParticles(initialParticles);

    // Add particles periodically
    const particleInterval = setInterval(() => {
      setParticles(prev => {
        const newParticles = [...prev, createParticle()];
        return newParticles.slice(-20); // Keep max 20 particles
      });
    }, 2000);

    // Add code snippets periodically
    const codeInterval = setInterval(() => {
      setCodeSnippets(prev => {
        const newSnippets = [...prev, createCodeSnippet()];
        return newSnippets.slice(-5); // Keep max 5 snippets
      });
    }, 3000);

    return () => {
      clearInterval(particleInterval);
      clearInterval(codeInterval);
    };
  }, []);

  useEffect(() => {
    const animateParticles = () => {
      setParticles(prev => prev.map(particle => ({
        ...particle,
        x: particle.x + particle.speedX,
        y: particle.y + particle.speedY,
        // Bounce off edges
        speedX: particle.x <= 0 || particle.x >= window.innerWidth ? -particle.speedX : particle.speedX,
        speedY: particle.y <= 0 || particle.y >= window.innerHeight ? -particle.speedY : particle.speedY
      })));

      setCodeSnippets(prev => prev.map(snippet => ({
        ...snippet,
        y: snippet.y - 1,
        opacity: snippet.y < -50 ? 0 : snippet.opacity
      })).filter(snippet => snippet.y > -100));
    };

    const animationFrame = setInterval(animateParticles, 50);
    return () => clearInterval(animationFrame);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const newPosition = { x: e.clientX, y: e.clientY };
    setMousePosition(newPosition);
    
    // Add to mouse trail
    setMouseTrail(prev => {
      const newTrail = [...prev, { ...newPosition, id: Math.random().toString(36) }];
      return newTrail.slice(-8); // Keep last 8 positions
    });
    
    // Create particles on mouse move
    if (Math.random() < 0.3) {
      setParticles(prev => {
        const newParticles = [...prev, {
          id: Math.random().toString(36),
          x: newPosition.x,
          y: newPosition.y,
          size: Math.random() * 6 + 2,
          speedX: (Math.random() - 0.5) * 4,
          speedY: (Math.random() - 0.5) * 4,
          color: Math.random() > 0.5 ? 'primary' : 'accent'
        }];
        return newParticles.slice(-25); // Keep max 25 particles
      });
    }
  };

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      onMouseMove={handleMouseMove}
      data-testid="animated-background"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20 opacity-50" />
      
      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full ${particle.color === 'primary' ? 'bg-blue-500' : 'bg-purple-500'} dark:${particle.color === 'primary' ? 'bg-cyan-400' : 'bg-purple-400'}`}
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.x,
            top: particle.y,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Code Snippets */}
      {codeSnippets.map((snippet) => (
        <motion.div
          key={snippet.id}
          className="absolute font-mono text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap"
          style={{
            left: snippet.x,
            top: snippet.y,
            opacity: snippet.opacity,
          }}
          animate={{
            y: snippet.y - 100,
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 8,
            ease: "linear"
          }}
        >
          {snippet.text}
        </motion.div>
      ))}

      {/* Floating Icons */}
      {floatingIcons.map((icon, index) => (
        <motion.div
          key={index}
          className="absolute text-2xl pointer-events-none"
          style={{
            left: `${10 + (index * 8) % 90}%`,
            top: `${20 + (index * 12) % 60}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4 + index % 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5,
          }}
        >
          {icon}
        </motion.div>
      ))}

      {/* Mouse Trail Effect */}
      {mouseTrail.map((position, index) => (
        <motion.div
          key={position.id}
          className="absolute w-3 h-3 bg-blue-500/30 dark:bg-cyan-400/30 rounded-full pointer-events-none"
          style={{
            left: position.x - 6,
            top: position.y - 6,
          }}
          animate={{
            scale: [1, 0],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 0.8,
            delay: index * 0.05,
          }}
        />
      ))}
      
      <motion.div
        className="absolute w-4 h-4 bg-blue-500/40 dark:bg-cyan-400/40 rounded-full pointer-events-none"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 200,
        }}
      />
    </div>
  );
}
