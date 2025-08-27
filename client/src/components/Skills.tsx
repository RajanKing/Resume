import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Brain, Settings } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Python", level: 95, color: "bg-blue-500" },
        { name: "C/C++", level: 80, color: "bg-green-500" },
        { name: "Bash", level: 75, color: "bg-purple-500" },
        { name: "SQL", level: 90, color: "bg-yellow-500" }
      ]
    },
    {
      title: "Data Science & ML",
      icon: Brain,
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Pandas", level: 95, color: "bg-red-500" },
        { name: "NumPy", level: 90, color: "bg-indigo-500" },
        { name: "Scikit-learn", level: 88, color: "bg-pink-500" },
        { name: "TensorFlow", level: 85, color: "bg-teal-500" },
        { name: "Matplotlib", level: 90, color: "bg-orange-500" }
      ]
    },
    {
      title: "Big Data & Cloud",
      icon: Database,
      color: "from-green-500 to-teal-500",
      skills: [
        { name: "PySpark", level: 85, color: "bg-blue-500" },
        { name: "Databricks", level: 80, color: "bg-gray-500" },
        { name: "Vertex AI", level: 75, color: "bg-green-500" },
        { name: "Oracle SQL", level: 88, color: "bg-red-500" }
      ]
    },
    {
      title: "Tools & Frameworks",
      icon: Settings,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Jupyter", level: 95, color: "bg-purple-500" },
        { name: "Visual Studio Code", level: 90, color: "bg-blue-500" },
        { name: "Android Studio", level: 70, color: "bg-green-500" },
        { name: "Unity", level: 65, color: "bg-gray-700" }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-xl p-6 border border-white/20 dark:border-gray-700/30 shadow-lg hover:shadow-xl transition-all duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              data-testid={`skill-category-${categoryIndex}`}
            >
              {/* Category Header */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                    viewport={{ once: true }}
                    data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {skill.name}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full ${skill.color} rounded-full relative`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Tags */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">
            Additional Technologies
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'Contentstack', 'REST API', 'MCP', 'BeautifulSoup', 'Seaborn', 
              'SciPy', 'ADK', 'Agent Engine', 'RAG', 'GPT-4', 'LLaMA', 
              'Vertex Discovery', 'ETL Pipelines', 'Data Visualization'
            ].map((tech, index) => (
              <motion.span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700/50 hover:scale-105 transition-transform duration-200 cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                data-testid={`tech-tag-${tech.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
