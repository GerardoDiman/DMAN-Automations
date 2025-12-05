import React from 'react';
import { ArrowRight, Bot, Zap, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-20 left-10 w-72 h-72 bg-brand-orange/20 rounded-full blur-[100px]"
        ></motion.div>
        <motion.div 
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-brand-red/10 rounded-full blur-[120px]"
        ></motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm"
        >
          <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-sm text-gray-300 font-mono">Potenciado por n8n & Gemini AI</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight"
        >
          El Futuro es <br />
          <span className="gradient-text">Automático.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 max-w-2xl mx-auto text-xl text-gray-400 mb-10 leading-relaxed"
        >
          En <strong>D'MAN Automations</strong> transformamos tareas repetitivas en sistemas inteligentes. 
          Expertos en Chatbots, gestión de documentos y flujos de trabajo autónomos.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contacto"
            className="px-8 py-4 bg-brand-gradient rounded-lg text-white font-bold text-lg hover:shadow-2xl hover:shadow-orange-500/20 transition-all flex items-center justify-center gap-2 group"
          >
            Automatizar mi Negocio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            href="#servicios"
            className="px-8 py-4 bg-white/5 border border-white/10 rounded-lg text-white font-semibold text-lg transition-all flex items-center justify-center"
          >
            Ver Soluciones
          </motion.a>
        </motion.div>

        {/* Stats / Floating Icons */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-10"
        >
          <motion.div 
            whileHover={{ y: -5 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Bot className="w-8 h-8 text-brand-orange mb-3" />
            </motion.div>
            <h3 className="text-white font-bold text-lg">Chatbots IA</h3>
            <p className="text-gray-500 text-sm">Atención 24/7 sin pausas</p>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <Zap className="w-8 h-8 text-brand-red mb-3" />
            </motion.div>
            <h3 className="text-white font-bold text-lg">Workflows n8n</h3>
            <p className="text-gray-500 text-sm">Integración total de apps</p>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <Database className="w-8 h-8 text-brand-orange mb-3" />
            </motion.div>
            <h3 className="text-white font-bold text-lg">Notion Systems</h3>
            <p className="text-gray-500 text-sm">Gestión centralizada</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;