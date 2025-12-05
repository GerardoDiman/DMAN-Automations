import React from 'react';
import { motion } from 'framer-motion';

const technologies = [
  { name: 'n8n', color: '#ff6e61' },
  { name: 'Notion', color: '#ffffff' },
  { name: 'Gemini', color: '#4aa0f7' },
  { name: 'OpenAI', color: '#10a37f' },
  { name: 'Google Workspace', color: '#fbbc04' },
  { name: 'Python', color: '#3776ab' },
  { name: 'JavaScript', color: '#f7df1e' },
  { name: 'PDFMonkey', color: '#663399' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 }
};

const TechStack: React.FC = () => {
  return (
    <section id="tecnologia" className="py-16 bg-brand-dark border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-sm font-mono text-gray-500 uppercase tracking-widest">
            Motorizado por las mejores herramientas del mercado
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 md:gap-12 items-center"
        >
          {technologies.map((tech) => (
            <motion.div 
              key={tech.name} 
              variants={itemVariants}
              whileHover={{ scale: 1.1, filter: 'grayscale(0%)', opacity: 1 }}
              className="flex items-center space-x-2 group cursor-default opacity-70 grayscale transition-all duration-300"
            >
              {/* Badge simulation */}
              <span 
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 font-bold text-lg text-white group-hover:border-white/20 transition-all"
                style={{ textShadow: `0 0 20px ${tech.color}40` }}
              >
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;