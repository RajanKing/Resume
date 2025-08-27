import React from 'react';
import { motion } from 'framer-motion';
import { Award, TrendingUp, Users, Zap } from 'lucide-react';
import profileImage from '@assets/WhatsApp Image 2025-08-27 at 21.04.30_7dc452c5_1756308878758.jpg';

export function About() {
  const achievements = [
    { icon: Award, label: 'Awards', value: '3+', color: 'text-yellow-600 dark:text-yellow-400' },
    { icon: TrendingUp, label: 'Performance Boost', value: '85%', color: 'text-green-600 dark:text-green-400' },
    { icon: Users, label: 'Teams Led', value: '5+', color: 'text-blue-600 dark:text-blue-400' },
    { icon: Zap, label: 'Efficiency Gain', value: '60%', color: 'text-purple-600 dark:text-purple-400' }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-white/20 dark:border-gray-700/30 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          data-testid="about-card"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={profileImage}
                  alt="Professional portrait of Rajan Mani Tripathi"
                  className="w-full h-full object-cover"
                  data-testid="profile-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Floating achievement badges */}
              <motion.div
                className="absolute -top-4 -right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                5+ Years
              </motion.div>
              
              <motion.div
                className="absolute -bottom-4 -left-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 2 }}
              >
                AI Expert
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="space-y-6 text-gray-700 dark:text-gray-300">
                <motion.p 
                  className="text-lg leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  I'm a passionate Data Scientist based in <span className="font-semibold text-blue-600 dark:text-cyan-400">Hyderabad, India</span>, 
                  with expertise in transforming raw data into meaningful insights using cutting-edge technologies. Currently serving as a 
                  <span className="font-semibold text-purple-600 dark:text-purple-400"> Senior Data Analyst at Tiger Analytics</span>, 
                  a global leader in AI and Analytics.
                </motion.p>

                <motion.p 
                  className="text-lg leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  My journey spans across building <span className="font-semibold">scalable data pipelines</span>, optimizing system performance, 
                  and deploying machine learning models in fast-paced environments. I've successfully delivered projects that achieved 
                  <span className="font-semibold text-green-600 dark:text-green-400">60% efficiency improvements</span> and 
                  <span className="font-semibold text-blue-600 dark:text-cyan-400">85% execution time reductions</span>.
                </motion.p>

                <motion.p 
                  className="text-lg leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  I specialize in emerging technologies including <span className="font-semibold text-purple-600 dark:text-purple-400">PySpark</span>, 
                  <span className="font-semibold text-green-600 dark:text-green-400"> Databricks</span>, 
                  <span className="font-semibold text-orange-600 dark:text-orange-400"> Vertex AI</span>, and 
                  <span className="font-semibold text-cyan-600 dark:text-cyan-400"> AI agents</span>. My work includes building agentic platforms, 
                  implementing RAG pipelines, and creating multimodal AI solutions that drive business growth.
                </motion.p>

                {/* Achievements Grid */}
                <motion.div 
                  className="grid grid-cols-2 gap-4 pt-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.label}
                      className="text-center p-4 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-lg border border-white/10 dark:border-gray-700/30"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", damping: 25 }}
                      data-testid={`achievement-${achievement.label.toLowerCase().replace(' ', '-')}`}
                    >
                      <achievement.icon className={`w-8 h-8 mx-auto mb-2 ${achievement.color}`} />
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">{achievement.value}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{achievement.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
