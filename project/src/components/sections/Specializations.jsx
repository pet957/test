import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const specializations = [
  {
    title: 'Administração de Empresas',
    icon: '💼',
    color: 'blue',
  },
  {
    title: 'Tecnologia da Informação',
    icon: '💻',
    color: 'purple',
  },
  {
    title: 'Pedagogia',
    icon: '🎓',
    color: 'green',
  },
  {
    title: 'Psicologia',
    icon: '🧠',
    color: 'pink',
  },
  {
    title: 'Engenharia',
    icon: '🔧',
    color: 'orange',
  },
  {
    title: 'Direito',
    icon: '⚖️',
    color: 'red',
  },
  {
    title: 'Enfermagem',
    icon: '🏥',
    color: 'teal',
  },
  {
    title: 'Artes & Design',
    icon: '🎨',
    color: 'indigo',
  },
];

const colorClasses = {
  blue: 'bg-blue-50 text-blue-600 border-blue-200',
  purple: 'bg-purple-50 text-purple-600 border-purple-200',
  green: 'bg-green-50 text-green-600 border-green-200',
  pink: 'bg-pink-50 text-pink-600 border-pink-200',
  orange: 'bg-orange-50 text-orange-600 border-orange-200',
  red: 'bg-red-50 text-red-600 border-red-200',
  teal: 'bg-teal-50 text-teal-600 border-teal-200',
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
};

const SpecializationCard = ({ title, icon, color, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`card cursor-pointer border-2 hover:border-secondary-300 ${colorClasses[color]}`}
    >
      <div className="p-6">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-lg font-bold mb-1">{title}</h3>
        <div className="w-12 h-1 bg-secondary-300 rounded mt-2"></div>
      </div>
    </motion.div>
  );
};

const Specializations = () => {
  const [headingRef, headingInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const [buttonRef, buttonInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  return (
    <section id="specializations" className="section bg-white">
      <div className="container">
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
            Áreas de Especialização
          </span>
          <h2 className="text-primary-600 mb-6">Escolha Sua Área de Especialização</h2>
          <p className="text-gray-600 text-lg">
            Oferecemos diplomas em dezenas de disciplinas acadêmicas populares, cada uma cuidadosamente 
            projetada para atender aos padrões esperados no mundo profissional.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {specializations.map((spec, index) => (
            <SpecializationCard 
              key={index}
              title={spec.title}
              icon={spec.icon}
              color={spec.color}
              index={index}
            />
          ))}
        </div>
        
        <motion.div
          ref={buttonRef}
          initial={{ opacity: 0, y: 20 }}
          animate={buttonInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <a 
            href="#contact" 
            className="btn-secondary inline-flex items-center gap-2"
          >
            Solicite Sua Especialização
            <span className="text-secondary-300">→</span>
          </a>
          <p className="text-gray-500 mt-4">
            Não encontrou sua área? Entre em contato para especializações personalizadas.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Specializations;