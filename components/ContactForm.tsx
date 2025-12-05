import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contacto" className="py-24 bg-brand-dark relative overflow-hidden">
        {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-orange/5 to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-brand-darker border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="md:grid md:grid-cols-5 h-full">
            
            {/* Left Info Panel */}
            <div className="md:col-span-2 bg-brand-gradient p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Hablemos de Automatización</h3>
                <p className="text-white/90 mb-6">
                  ¿Listo para liberar tu tiempo? Cuéntanos sobre tu proceso actual y te diremos cómo optimizarlo.
                </p>
              </div>
              <div className="space-y-4 text-sm font-medium">
                <p>contact@dmanautomations.com</p>
                <p>+52 (55) 1234-5678</p>
                <div className="pt-4 border-t border-white/20">
                  <p className="opacity-75 text-xs">Especialistas en n8n & Notion</p>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="md:col-span-3 p-10 bg-brand-darker">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <CheckCircle className="w-16 h-16 text-green-500" />
                  <h3 className="text-2xl font-bold text-white">¡Mensaje Enviado!</h3>
                  <p className="text-gray-400">Analizaremos tu caso y te responderemos en breve con una propuesta.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-brand-orange hover:text-white underline"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Nombre Completo</label>
                    <input
                      type="text"
                      id="name"
                      required
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                      placeholder="Juan Pérez"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Correo Electrónico</label>
                    <input
                      type="email"
                      id="email"
                      required
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                      placeholder="juan@empresa.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-gray-400 mb-1">Interés Principal</label>
                    <select
                      id="interest"
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                    >
                      <option>Chatbots & Atención al Cliente</option>
                      <option>Automatización de Documentos</option>
                      <option>Sistemas Notion</option>
                      <option>Consultoría General</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Tu Reto Actual</label>
                    <textarea
                      id="message"
                      rows={4}
                      className="w-full bg-brand-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                      placeholder="Ej: Paso 3 horas al día copiando datos de correos a Excel..."
                    ></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-white text-brand-darker font-bold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    Solicitar Auditoría Gratuita
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;