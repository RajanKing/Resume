import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Award } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: "Senior Data Analyst",
      company: "Tiger Analytics",
      location: "Hyderabad, India",
      period: "02/2024 – Present",
      achievements: [
        "Developed scalable pipeline using Python and BeautifulSoup for dynamic content extraction from websites and blogs",
        "Implemented Vertex AI Discovery Search with semantic search capabilities and relevance boosting optimization",
        "Architected agentic hosting platform using ADK enabling 'agent-as-a-service' with modular engine design",
        "Converted and optimized PySpark code from R, achieving 60% performance improvement with Databricks scheduling",
        "Built supply chain intelligence solution leveraging GPT-3.5 Turbo, GPT-4, and LLaMA 3.1 with autonomous agents",
        "Synced product content from Contentstack CMS with semantic embeddings for enhanced search effectiveness"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "DC Analyst",
      company: "Deloitte Touche Tohmatsu Limited",
      location: "Hyderabad, India",
      period: "11/2022 – 02/2024",
      achievements: [
        "Increased data processing speed by 40% through automation",
        "Reduced manual errors by 35% with Python script development",
        "Improved data accuracy by 45% with automated verification tasks",
        "Enhanced cross-regional data visibility by 40%",
        "Reduced execution time by 85% for display validation"
      ],
      color: "from-purple-500 to-pink-500",
      award: "Applause Award 2023"
    },
    {
      title: "DC Analyst (Intern)",
      company: "Deloitte Touche Tohmatsu Limited",
      location: "Hyderabad, India",
      period: "11/2021 – 11/2022",
      achievements: [
        "Slashed data processing time by 50% with Python-powered pipeline",
        "Boosted data accuracy and quality by 45% using Matillion ETL",
        "Streamlined data management process by 30%",
        "Unlocked 40% improvement in cross-regional data analysis",
        "Accelerated processing speed and accuracy by 60%"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Machine Learning Engineer (Intern)",
      company: "Nprime Technologies",
      location: "Hyderabad, India",
      period: "04/2021 – 09/2021",
      achievements: [
        "Reduced face detection time by 80% through optimization",
        "Achieved 95% accuracy in Face Liveness Detection model",
        "Implemented Face Mask Detection with 70% security increase",
        "Created anti-spoofing model with 98% precision",
        "Increased Face Recognition accuracy by 75%"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Professional Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-green-500 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                data-testid={`experience-${index}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 w-4 h-4 bg-white dark:bg-gray-900 border-4 border-blue-500 rounded-full hidden md:block" />
                
                <div className="md:ml-20">
                  <motion.div
                    className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-xl p-6 border border-white/20 dark:border-gray-700/30 shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                          {exp.title}
                        </h3>
                        <div className={`text-lg font-medium bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-2`}>
                          {exp.company}
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-1 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {exp.period}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {exp.location}
                        </div>
                        {exp.award && (
                          <div className="flex items-center text-yellow-600 dark:text-yellow-400">
                            <Award className="w-4 h-4 mr-2" />
                            {exp.award}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <motion.div
                          key={achievementIndex}
                          className="flex items-start text-gray-700 dark:text-gray-300"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: (index * 0.2) + (achievementIndex * 0.1) }}
                          viewport={{ once: true }}
                        >
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${exp.color} mt-2 mr-3 flex-shrink-0`} />
                          <span>{achievement}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Skills used (implied from achievements) */}
                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex flex-wrap gap-2">
                        {index === 0 && (
                          <>
                            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-sm">Python</span>
                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded text-sm">Vertex AI</span>
                            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded text-sm">PySpark</span>
                            <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded text-sm">LLM</span>
                          </>
                        )}
                        {index === 1 && (
                          <>
                            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-sm">Python</span>
                            <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded text-sm">Oracle SQL</span>
                            <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 rounded text-sm">Automation</span>
                          </>
                        )}
                        {index === 2 && (
                          <>
                            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded text-sm">ETL</span>
                            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-sm">Matillion</span>
                            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded text-sm">SQL</span>
                          </>
                        )}
                        {index === 3 && (
                          <>
                            <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded text-sm">Computer Vision</span>
                            <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 rounded text-sm">TensorFlow</span>
                            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded text-sm">ML</span>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
