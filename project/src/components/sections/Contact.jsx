import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSend, FiMessageCircle, FiClock, FiLock } from 'react-icons/fi';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  
  const whatsappNumber = "SEUNUMEROAQUI"; // Substitua pelo número do WhatsApp
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  
  return (
    <section id="contact" className="section bg-white">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
            Entre em Contato
          </span>
          <h2 className="text-primary-600 mb-6">Pronto para Obter Seu Diploma?</h2>
          <p className="text-gray-600 text-lg">
            Entre em contato hoje mesmo pelo WhatsApp para falar com um especialista e começar 
            o processo de obtenção do seu diploma de ensino superior.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-5 space-y-6"
          >
            <div className="bg-primary-50 p-6 rounded-lg border border-primary-100">
              <h3 className="text-xl font-bold text-primary-600 mb-4">Por que Contatar via WhatsApp?</h3>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-secondary-300 flex items-center justify-center shrink-0 mr-4">
                    <FiMessageCircle className="text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-600 mb-1">Comunicação Instantânea</h4>
                    <p className="text-gray-600 text-sm">Mensagens diretas com nossa equipe especializada para respostas imediatas.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-secondary-300 flex items-center justify-center shrink-0 mr-4">
                    <FiClock className="text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-600 mb-1">Disponível 24/7</h4>
                    <p className="text-gray-600 text-sm">Nossa equipe está disponível 24 horas por dia para ajudar com suas dúvidas.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-10 h-10 rounded-full bg-secondary-300 flex items-center justify-center shrink-0 mr-4">
                    <FiLock className="text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-600 mb-1">Seguro e Privado</h4>
                    <p className="text-gray-600 text-sm">Conversas criptografadas de ponta a ponta garantem que suas informações permaneçam confidenciais.</p>
                  </div>
                </div>
              
              </div>
            </div>
            
            <div className="bg-secondary-50 p-6 rounded-lg border border-secondary-100">
              <h3 className="text-xl font-bold text-primary-600 mb-4">Visão Geral do Processo</h3>
              <ol className="space-y-3">
                <li className="flex items-center">
                  <span className="w-6 h-6 rounded-full bg-secondary-300 text-primary-600 flex items-center justify-center mr-3 font-semibold text-sm">1</span>
                  <span className="text-gray-700">Entre em contato via WhatsApp</span>
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 rounded-full bg-secondary-300 text-primary-600 flex items-center justify-center mr-3 font-semibold text-sm">2</span>
                  <span className="text-gray-700">Discuta seus requisitos</span>
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 rounded-full bg-secondary-300 text-primary-600 flex items-center justify-center mr-3 font-semibold text-sm">3</span>
                  <span className="text-gray-700">Confirme sua especialização</span>
                </li>
                <li className="flex items-center">
                  <span className="w-6 h-6 rounded-full bg-secondary-300 text-primary-600 flex items-center justify-center mr-3 font-semibold text-sm">4</span>
                  <span className="text-gray-700">Receba seu diploma em poucos dias</span>
                </li>
              </ol>
            </div>
          </motion.div>
          
          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="md:col-span-7"
          >
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200">
              <div className="bg-primary-600 text-white p-8 text-center">
                <h3 className="text-2xl font-bold mb-2">Contate-nos via WhatsApp</h3>
                <p className="text-gray-200 mb-0">
                  Nossos especialistas estão prontos para ajudar com seu diploma
                </p>
              </div>
              
              <div className="p-8 text-center">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FiSend className="text-white text-3xl" />
                </div>
                
                <h4 className="text-xl font-bold text-gray-800 mb-4">
                  Pronto para Começar sua Jornada?
                </h4>
                
                <p className="text-gray-600 mb-8">
                  Clique no botão abaixo para se conectar diretamente com um de nossos especialistas via WhatsApp. 
                  Vamos guiá-lo por todo o processo.
                </p>
                
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-lg text-lg font-medium transition-colors duration-300 w-full mb-4"
                >
                  <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current">
                    <path d=" M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-.143-.73-.43-.618-1.79-1.624-3.684-1.624-3.856 0-.287.518-.487.518-.487-.447-.93-.546-2.004-.374-2.792 0 0 .073-.43.073-.086 0-.172-.287-.258-.287-.258-.863-.689-1.9-1.146-2.664-1.446-.459-.187-.947-.173-1.18.14-.45.392-.886 1.196-1.306 1.803a3.36 3.36 0 0 0-.344 2.978 7.992 7.992 0 0 0 2.135 3.472 15.52 15.52 0 0 0 4.928 3.685 8.506 8.506 0 0 0 1.578.426c.708.127 1.43 0 1.923-.43.255-.23.718-.757 1.073-1.175.242-.287.232-.617-.059-.819-1.673-1.242-2.546-2.577-2.62-3.197a.555.555 0 0 1 .276-.662c.183-.058.396-.058.593-.087 1.532-.24 3.137-.534 3.866.82.242.445.332 1.06.447 1.704.07.391.07 1.031-.63 1.46-.87.272-.585.272-.585.529 0 .415 1.417 1.68 1.417 2.237 0 .215-.143.43-.503.675-1.263.859-2.35.974-2.836.974l.001-.001z"></path><path d="M16.267 2C8.567 2 2.327 8.24 2.327 15.94c0 2.562.68 4.965 1.867 7.039L2 30.994l8.327-2.182a13.926 13.926 0 0 0 5.94 1.323c7.7 0 13.94-6.24 13.94-13.94S23.967 2 16.267 2zm0 25.487a11.56 11.56 0 0 1-5.88-1.6l-.421-.25-4.371 1.146 1.167-4.25-.276-.44a11.562 11.562 0 0 1-1.774-6.153c0-6.397 5.203-11.6 11.6-11.6 6.396 0 11.6 5.203 11.6 11.6-.001 6.397-5.204 11.597-11.6 11.597z"></path>
                  </svg>
                  Obtenha Seu Diploma no WhatsApp
                </a>
                
                <p className="text-gray-500 text-sm">
                  Normalmente responde em minutos
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;