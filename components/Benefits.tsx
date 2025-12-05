import React from 'react';
import { Clock, TrendingUp, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Benefits: React.FC = () => {
  return (
    <section id="beneficios" className="py-20 bg-brand-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 lg:mb-0"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
              ¿Por qué automatizar con <br/>
              <span className="text-brand-orange">D'MAN Automations?</span>
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              No solo implementamos software; diseñamos la arquitectura digital que permite a tu empresa escalar sin aumentar costos operativos.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Clock, title: "Ahorro de Tiempo Masivo", desc: "Recupera más de 20 horas semanales por empleado eliminando la entrada de datos manual y tareas repetitivas." },
                { icon: TrendingUp, title: "Escalabilidad Sin Dolor", desc: "Atiende a 10 o 10,000 clientes con la misma eficiencia. Nuestros sistemas crecen contigo sin necesidad de contratar más personal administrativo." },
                { icon: ShieldCheck, title: "Cero Errores Humanos", desc: "Garantiza que cada factura, correo y dato sea 100% preciso. La automatización elimina los olvidos y errores de dedo." }
              ].map((benefit, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="flex"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-brand-orange/30 text-brand-orange">
                      <benefit.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg leading-6 font-medium text-white">{benefit.title}</h3>
                    <p className="mt-2 text-base text-gray-500">{benefit.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
             {/* Abstract visual representation of automation */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-brand-dark transform hover:scale-[1.02] transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-orange/10 to-brand-red/10 mix-blend-overlay"></div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xs text-gray-500 font-mono">workflow_execution.json</div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  {[
                    { color: "text-green-400", icon: "✓", text: "New Lead Detected (Webform)" },
                    { color: "text-green-400", icon: "✓", text: "Gemini AI: Analyzing Intent..." },
                    { color: "text-gray-500", icon: "", text: '"Interest: High, Service: Chatbots"', isIndent: true },
                    { color: "text-green-400", icon: "✓", text: 'Notion: Created Page "Client X"' },
                    { color: "text-green-400", icon: "✓", text: "Gmail: Sent personalized proposal" },
                    { color: "text-brand-orange animate-pulse", icon: "➜", text: "Waiting for reply..." }
                  ].map((line, i) => (
                     <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + (i * 0.3) }}
                        className={`${line.isIndent ? 'pl-6 text-xs' : 'flex items-center'} ${line.color}`}
                     >
                        {!line.isIndent && <span className="mr-2">{line.icon}</span>}
                        <span>{line.text}</span>
                     </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;