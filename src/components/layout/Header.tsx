import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: 'auto',
      transition: {
        duration: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f172a]/95 py-2 shadow-lg' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <div className="flex items-center">
            <motion.div 
              className="w-10 h-10 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center mr-2"
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-white font-bold text-xl">AF</span>
            </motion.div>
            <motion.h1 
              className="text-xl md:text-2xl font-bold text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              AfriTransfer
            </motion.h1>
          </div>
        </motion.div>

        {/* Menu pour desktop */}
        <motion.nav 
          className="hidden md:flex items-center space-x-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {['Accueil', 'Transférer', 'Tarifs', 'Aide', 'À propos'].map((item, index) => (
            <motion.a 
              key={index}
              href="#"
              className="text-white hover:text-[#00C9FF] font-medium transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 8px rgba(0,201,255,0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            Se connecter
          </motion.button>
        </motion.nav>

        {/* Bouton hamburger pour mobile */}
        <motion.div 
          className="md:hidden flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button 
            className="text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <motion.div 
          className="md:hidden bg-[#0f172a]/95 shadow-lg"
          initial="hidden"
          animate="visible"
          variants={menuVariants}
          exit="hidden"
        >
          <div className="container mx-auto px-4 py-4">
            {['Accueil', 'Transférer', 'Tarifs', 'Aide', 'À propos'].map((item, index) => (
              <motion.a 
                key={index}
                href="#"
                className="block text-white py-3 border-b border-gray-700 hover:text-[#00C9FF]"
                variants={itemVariants}
              >
                {item}
              </motion.a>
            ))}
            <motion.button 
              className="mt-4 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white w-full py-3 rounded-full font-medium hover:shadow-lg transition-all"
              variants={itemVariants}
            >
              Se connecter
            </motion.button>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
