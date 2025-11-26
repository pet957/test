import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import Logo from '../ui/Logo';

const Header = ({ menuOpen, setMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { name: 'Início', href: '#home' },
    { name: 'Benefícios', href: '#features' },
    { name: 'Especializações', href: '#specializations' },
    { name: 'Segurança', href: '#trust' },
    { name: 'Contato', href: '#contact' },
  ];
  
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container flex items-center justify-between">
        <Logo scrolled={scrolled} />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex space-x-8">
            {navItems.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.href}
                  className={`font-medium transition-colors duration-300 ${
                    scrolled ? 'text-primary-600 hover:text-secondary-300' : 'text-white hover:text-secondary-300'
                  }`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-2xl focus:outline-none z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? (
            <FiX className={scrolled ? "text-primary-600" : "text-white"} />
          ) : (
            <FiMenu className={scrolled ? "text-primary-600" : "text-white"} />
          )}
        </button>
        
        {/* Mobile Navigation */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-primary-600 z-40 md:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full">
              <ul className="flex flex-col space-y-8 text-center">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href}
                      className="text-white text-2xl font-medium hover:text-secondary-300 transition-colors duration-300"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;