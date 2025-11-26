import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-16 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden"
    >
      {/* Background dots pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle,_#fff_1px,_transparent_1px)] [background-size:20px_20px]"></div>
      </div>
      
      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-secondary-300 text-primary-700 rounded-full text-sm font-medium mb-6">
              Documentos 100% Autênticos
            </span>
            <h1 className="mb-6 leading-tight">
              Obtenha seu Diploma de Ensino Superior Online
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-200 max-w-xl">
              Bem-vindo à nossa plataforma – sua solução rápida, segura e confidencial para obter seu diploma de ensino superior reconhecido online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="btn-primary flex items-center justify-center gap-2 group"
              >
                Entre em Contato Agora
                <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a 
                href="#specializations" 
                className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20"
              >
                Ver Especializações
              </a>
            </div>
          </motion.div>
          
          {/* Image/Diploma Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block relative"
          >
            <div className="relative w-full aspect-[4/3] bg-white rounded-lg shadow-2xl overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-white p-8 flex flex-col">
                <div className="w-full flex justify-between mb-4">
                  <div className="w-24 h-24 bg-secondary-300 rounded-full flex items-center justify-center">
                    <div className="text-primary-700 font-bold text-3xl">EC</div>
                  </div>
                  <div className="w-20 h-20 border-2 border-primary-600 rounded-full"></div>
                </div>
                <div className="flex-grow flex flex-col items-center justify-center text-center">
                  <h3 className="text-primary-600 text-xl mb-2">DIPLOMA</h3>
                  <div className="w-4/5 border-b-2 border-primary-600 mb-4"></div>
                  <p className="text-gray-700 mb-4">Certifica que</p>
                  <p className="text-2xl text-primary-700 font-bold italic mb-4">João Silva</p>
                  <p className="text-gray-700 mb-6">concluiu com êxito todos os requisitos para</p>
                  <p className="text-xl text-primary-600 font-semibold">Administração de Empresas</p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-gray-500 text-sm">
                    <p>Registro #: 2025-0001</p>
                  </div>
                  <div className="text-gray-500 text-sm">
                    <p>Data: 2025</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-secondary-300 rounded-full opacity-40 animate-pulse"></div>
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center"
          >
            <p className="text-gray-300 text-sm mb-2">Role para explorar</p>
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;