import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Projects() {
  const projects = [
    {
      title: "Birla Capital & Financial Services",
      subtitle: "Financial Services Platform",
      description: "Developed and deployed a comprehensive financial services website offering loans, investments, insurance, and payment solutions. Features modern responsive design, secure architecture, and user-friendly interface for financial transactions.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "TypeScript", "Node.js", "Financial APIs", "Security", "Responsive Design"],
      period: "2024 – Deployed",
      highlights: [
        "Live production deployment",
        "Secure financial transactions",
        "Modern responsive design",
        "Comprehensive service offerings"
      ],
      gradient: "from-emerald-500 to-teal-500",
      liveUrl: "https://www.birlacaps.in/"
    },
    {
      title: "AI Knowledge Hub",
      subtitle: "Multimodal Intelligence Platform",
      description: "Built a unified, multimodal AI platform integrating documents, videos, audio, and data for collaborative discovery, analysis, and automation with LLM-powered chat, RAG pipelines, and agent-driven workflows.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["AI", "RAG", "LLM", "Python", "GPT-4", "Gemini"],
      period: "05/2024 – Present",
      highlights: [
        "Multimodal AI integration",
        "Advanced RAG pipelines",
        "Agent-driven workflows",
        "Flexible deployment modes"
      ],
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Exelon ADMS Pipeline",
      subtitle: "Advanced Data Management System",
      description: "Developed comprehensive data management system with automated processing and verification, achieving 60% efficiency increase and 85% reduction in execution time for display validation.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "Automation", "ETL", "Oracle SQL", "Data Processing"],
      period: "2022 – 2024",
      highlights: [
        "40% processing speed increase",
        "35% error reduction",
        "85% execution time improvement",
        "Cross-regional data visibility"
      ],
      gradient: "from-blue-500 to-cyan-500",
      award: "Applause Award 2023"
    },
    {
      title: "Face Detection Suite",
      subtitle: "AI Security & Recognition System",
      description: "Comprehensive face detection, liveness detection, and anti-spoofing system with 95%+ accuracy rates, featuring optimized models and advanced security measures.",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Computer Vision", "TensorFlow", "ML", "Python", "Security"],
      period: "2021",
      highlights: [
        "95% liveness detection accuracy",
        "98% anti-spoofing precision",
        "80% detection time reduction",
        "75% recognition accuracy boost"
      ],
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              data-testid={`project-${index}`}
            >
              <motion.div
                className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 dark:border-gray-700/30 shadow-lg hover:shadow-2xl transition-all duration-500"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Project Period */}
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.period}
                  </div>

                  {/* Award Badge */}
                  {project.award && (
                    <div className="absolute top-4 left-4 bg-yellow-500 text-yellow-900 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                      <Award className="w-3 h-3 mr-1" />
                      {project.award}
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className={`text-sm font-medium bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Achievements:</h4>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      {project.highlights.map((highlight, highlightIndex) => (
                        <div key={highlightIndex} className="flex items-center text-gray-600 dark:text-gray-400">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} mr-2`} />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          className={`px-2 py-1 rounded text-xs font-medium bg-gradient-to-r ${project.gradient} bg-opacity-10 text-gray-700 dark:text-gray-300 border border-current border-opacity-20`}
                          whileHover={{ scale: 1.1 }}
                          transition={{ type: "spring", damping: 25 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.liveUrl ? (
                      <Button
                        onClick={() => window.open(project.liveUrl, '_blank')}
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white border-none"
                        size="sm"
                        data-testid={`button-view-live-${index}`}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live Site
                      </Button>
                    ) : (
                      <Button
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-none"
                        size="sm"
                        data-testid={`button-view-project-${index}`}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    )}
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                      data-testid={`button-github-${index}`}
                    >
                      <Github className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-xl p-8 border border-white/20 dark:border-gray-700/30 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Want to see more projects?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I'm constantly working on innovative data science solutions. Let's discuss how I can help transform your data challenges into opportunities.
            </p>
            <Button
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg"
              data-testid="button-contact-projects"
            >
              Get In Touch
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
