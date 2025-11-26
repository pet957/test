import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiShield, FiCheck, FiUsers, FiStar } from 'react-icons/fi';

const Trust = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const trustItems = [
    {
      icon: <FiShield className="text-xl" />,
      title: 'Processo Seguro',
      description: 'Suas informações pessoais são protegidas com segurança empresarial durante todo o processo.'
    },
    {
      icon: <FiCheck className="text-xl" />,
      title: 'Qualidade Verificada',
      description: 'Todos os nossos documentos são cuidadosamente elaborados para atender aos mais altos padrões de autenticidade.'
    },
    {
      icon: <FiUsers className="text-xl" />,
      title: 'Clientes Satisfeitos',
      description: 'Junte-se a milhares de profissionais de sucesso que confiaram em nossos serviços.'
    },
    {
      icon: <FiStar className="text-xl" />,
      title: 'Suporte Premium',
      description: 'Nossa equipe dedicada está disponível para ajudá-lo durante todo o processo.'
    }
  ];
  
  return (
    <section id="trust" className="section bg-primary-50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(#1A365D_1px,transparent_1px),linear-gradient(90deg,#1A365D_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      </div>
      
      <div className="container relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
            Confiança e Segurança
          </span>
          <h2 className="text-primary-600 mb-6">Construído com Confiança e Confidencialidade</h2>
          <p className="text-gray-600 text-lg">
            Entendemos a importância da privacidade e segurança em nossos serviços. 
            Por isso, implementamos medidas robustas para garantir sua tranquilidade.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {trustItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-md flex items-start"
            >
              <div className="w-12 h-12 rounded-full bg-secondary-300 flex items-center justify-center shrink-0 mr-4">
                {item.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary-600 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-primary-600 text-white rounded-xl shadow-xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-secondary-300 text-4xl font-bold mb-2">5.000+</div>
              <p className="text-gray-300">Diplomas Emitidos</p>
            </div>
            <div>
              <div className="text-secondary-300 text-4xl font-bold mb-2">98%</div>
              <p className="text-gray-300">Taxa de Satisfação</p>
            </div>
            <div>
              <div className="text-secondary-300 text-4xl font-bold mb-2">100+</div>
              <p className="text-gray-300">Especializações</p>
            </div>
            <div>
              <div className="text-secondary-300 text-4xl font-bold mb-2">7 Dias</div>
              <p className="text-gray-300">Prazo Médio</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Trust;