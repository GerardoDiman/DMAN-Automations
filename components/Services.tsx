import React from 'react';
import { MessageSquare, FileText, Mail, Layout, Terminal, Bot } from 'lucide-react';
import { Service } from '../types';
import { motion } from 'framer-motion';

const services: Service[] = [
  {
    id: 'chatbots',
    title: 'Chatbots Inteligentes',
    description: 'Asistentes virtuales entrenados con la data de tu empresa. Responden dudas, agendan citas y califican leads automáticamente.',
    icon: MessageSquare,
    features: ['Atención 24/7', 'Integración WhatsApp/Web', 'Calificación de Leads']
  },
  {
    id: 'docs',
    title: 'Generación Documental',
    description: 'Creamos contratos, reportes y facturas en automático usando PDFMonkey y datos de tu CRM o formularios.',
    icon: FileText,
    features: ['PDFs Dinámicos', 'Contratos Automáticos', 'Reportes Semanales']
  },
  {
    id: 'email',
    title: 'Gestión de Correos',
    description: 'Algoritmos que clasifican tu bandeja de entrada, redactan borradores de respuesta y extraen datos clave de adjuntos.',
    icon: Mail,
    features: ['Clasificación AI', 'Redacción de Respuestas', 'Extracción de Datos']
  },
  {
    id: 'notion',
    title: 'Ecosistemas Notion',
    description: 'Plantillas avanzadas y bases de datos conectadas. Tu "Segundo Cerebro" empresarial sincronizado en tiempo real.',
    icon: Layout,
    features: ['Dashboards Ejecutivos', 'Sincronización CRM', 'Gestión de Proyectos']
  },
  {
    id: 'n8n',
    title: 'Orquestación n8n',
    description: 'El corazón de nuestras automatizaciones. Conectamos APIs complejas para que tus herramientas hablen entre sí.',
    icon: Terminal,
    features: ['Workflows Híbridos', 'Webhooks Custom', 'Lógica Compleja']
  },
  {
    id: 'ai-agents',
    title: 'Agentes Autónomos',
    description: 'Implementación de Agentes con Gemini y OpenAI capaces de razonar y ejecutar tareas secuenciales complejas.',
    icon: Bot,
    features: ['Investigación Web', 'Análisis de Datos', 'Toma de Decisiones']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-20 bg-brand-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-base text-brand-orange font-semibold tracking-wide uppercase"
          >
            Nuestras Soluciones
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Tecnología que trabaja <span className="gradient-text">por ti</span>
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-xl text-gray-400 mx-auto"
          >
            Deja de perder tiempo en tareas manuales. Implementamos sistemas escalables que funcionan mientras duermes.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-brand-dark border border-white/5 rounded-2xl p-8 hover:border-brand-orange/50 transition-colors duration-300 group hover:shadow-2xl hover:shadow-orange-500/10 flex flex-col"
            >
              <div className="h-12 w-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-brand-gradient transition-colors duration-300">
                <service.icon className="h-6 w-6 text-brand-orange group-hover:text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;