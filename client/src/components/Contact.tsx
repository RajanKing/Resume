import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import resumePdf from '@assets/Rajan-Mani-Tripathi-FlowCV-Resume-20250827_1756307207816.pdf';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const currentScore = parseInt(localStorage.getItem('portfolio-high-score') || '0');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(formData.subject);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      const mailtoLink = `mailto:rajanmanitripathi99@gmail.com?subject=${subject}&body=${body}`;
      
      // Open default email client
      window.open(mailtoLink, '_self');
      
      setTimeout(() => {
        toast({
          title: "Email Client Opened!",
          description: "Your default email application should open. Thank you for reaching out!",
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setIsSubmitting(false);
      }, 1000);
    } catch (error) {
      toast({
        title: "Error",
        description: "Please try contacting directly at rajanmanitripathi99@gmail.com",
      });
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "rajanmanitripathi99@gmail.com",
      href: "mailto:rajanmanitripathi99@gmail.com",
      color: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8309867024",
      href: "tel:+918309867024",
      color: "text-green-600 dark:text-green-400"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Hyderabad, India",
      href: "#",
      color: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "rajan-mani-tripathi",
      href: "https://linkedin.com/in/rajan-mani-tripathi",
      color: "text-cyan-600 dark:text-cyan-400"
    }
  ];

  const stats = [
    { label: "Experience", value: "5+ Years" },
    { label: "Projects", value: "20+" },
    { label: "Specialization", value: "Data Science" },
    { label: "Game Score", value: currentScore.toString() }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </motion.h2>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-xl p-8 border border-white/20 dark:border-gray-700/30 shadow-lg h-full">
                <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                  Contact Information
                </h3>

                <div className="space-y-6 mb-8">
                  {contactInfo.map((info, index) => (
                    <motion.a
                      key={index}
                      href={info.href}
                      className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/10 dark:hover:bg-black/20 transition-all duration-300 group"
                      whileHover={{ scale: 1.02 }}
                      data-testid={`contact-${info.label.toLowerCase()}`}
                    >
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{info.label}</div>
                        <div className={`font-medium ${info.color} group-hover:underline`}>
                          {info.value}
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Quick Stats */}
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                    Quick Stats
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={index}
                        className="text-center p-3 bg-white/20 dark:bg-black/20 rounded-lg"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", damping: 25 }}
                        data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}
                      >
                        <div className="text-xl font-bold text-blue-600 dark:text-cyan-400">
                          {stat.value}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Download Resume */}
                <motion.div
                  className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Button
                    onClick={() => {
                      const link = document.createElement('a');
                      link.href = resumePdf;
                      link.download = 'Rajan_Mani_Tripathi_Resume.pdf';
                      link.click();
                    }}
                    className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white"
                    data-testid="button-download-resume"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-white/10 dark:bg-black/30 backdrop-blur-lg rounded-xl p-8 border border-white/20 dark:border-gray-700/30 shadow-lg h-full">
                <h3 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-black/50 border-gray-300 dark:border-gray-600"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-white/50 dark:bg-black/50 border-gray-300 dark:border-gray-600"
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="bg-white/50 dark:bg-black/50 border-gray-300 dark:border-gray-600"
                      data-testid="input-subject"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-white/50 dark:bg-black/50 border-gray-300 dark:border-gray-600 resize-none"
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 text-lg disabled:opacity-50"
                    data-testid="button-send-message"
                  >
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>

                {/* Call to Action */}
                <motion.div
                  className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 text-center"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Ready to transform your data into actionable insights? Let's collaborate on innovative solutions that drive business growth.
                  </p>
                  <div className="flex justify-center space-x-4">
                    <motion.a
                      href="https://linkedin.com/in/rajan-mani-tripathi"
                      className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      data-testid="link-linkedin"
                    >
                      <Linkedin className="w-6 h-6" />
                    </motion.a>
                    <motion.a
                      href="https://github.com/rajanmanitripathi"
                      className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      data-testid="link-github"
                    >
                      <Github className="w-6 h-6" />
                    </motion.a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
