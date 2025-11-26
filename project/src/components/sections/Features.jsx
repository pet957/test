import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCheckCircle, FiClock, FiShield, FiBook } from 'react-icons/fi';

const FeatureCard = ({ icon, title, description, delay }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="card p-6 hover:translate-y-[-8px]"
    >
      <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center text-2xl text-primary-600 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-primary-600 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const Features = () => {
  const features = [
    {
      icon: <FiCheckCircle />,
      title: "Documentos 100% Autênticos",
      description: "Todos os diplomas são registrados, acompanhados de histórico escolar e indistinguíveis dos emitidos por universidades.",
    },
    {
      icon: <FiClock />,
      title: "Entrega Rápida",
      description: "Receba seu diploma em dias, não anos, permitindo que você inicie sua jornada profissional sem demora.",
    },
    {
      icon: <FiShield />,
      title: "Seguro e Confidencial",
      description: "Suas informações são protegidas com segurança de última geração. Garantimos total confidencialidade durante todo o processo.",
    },
    {
      icon: <FiBook />,
      title: "Sem Necessidade de Aulas",
      description: "Pule as aulas e trabalhos demorados, mantendo uma qualificação reconhecida.",
    },
  ];
  
  const [headingRef, headingInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="features" className="section bg-gray-50">
      <div className="container">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
            Por Que Nos Escolher
          </span>
          <h2 className="text-primary-600 mb-6">O Caminho Inteligente Para Seu Diploma</h2>
          <p className="text-gray-600 text-lg">
            Nosso serviço oferece uma alternativa prática aos caminhos tradicionais de educação, 
            entregando diplomas autênticos sem o incômodo de longos períodos de estudo.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;