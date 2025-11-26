import React from 'react';
import Logo from '../ui/Logo';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiLinkedin, FiFacebook } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary-600 text-white pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <Logo scrolled={true} footer={true} />
            <p className="mt-4 text-gray-300">
              Sua solução rápida, segura e confidencial para obter seu diploma de ensino superior reconhecido online.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                <FiInstagram className="text-xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                <FiLinkedin className="text-xl" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                <FiFacebook className="text-xl" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-white transition-colors duration-300">Início</a></li>
              <li><a href="#features" className="text-gray-300 hover:text-white transition-colors duration-300">Benefícios</a></li>
              <li><a href="#specializations" className="text-gray-300 hover:text-white transition-colors duration-300">Especializações</a></li>
              <li><a href="#trust" className="text-gray-300 hover:text-white transition-colors duration-300">Segurança</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-300">Contato</a></li>
            </ul>
          </div>
          
          {/* Specializations */}
          <div>
            <h3 className="text-lg font-bold mb-4">Especializações</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Administração de Empresas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Tecnologia da Informação</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Pedagogia</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Psicologia</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">Engenharia</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="mt-1 mr-3 text-secondary-300" />
                <span className="text-gray-300">Serviços Online Global</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-3 text-secondary-300" />
                <span className="text-gray-300">Suporte WhatsApp</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3 text-secondary-300" />
                <span className="text-gray-300">info@educert.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Disclaimer */}
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-sm text-gray-400">
          <p className="mb-4">
            Aviso: Este serviço é apenas para fins educacionais e de novidade. 
            Não incentivamos o uso fraudulento.
          </p>
          <p>
            &copy; {currentYear} EduCert. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;