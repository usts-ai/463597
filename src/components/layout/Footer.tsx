import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-[#0f172a] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xl">AF</span>
              </div>
              <h3 className="text-xl font-bold">AfriTransfer</h3>
            </div>
            <p className="text-gray-400 mb-4">
              La solution simple, sécurisée et rapide pour transférer de l'argent partout en Afrique.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social, index) => (
                <motion.a 
                  key={index}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-3">
              {['Comment ça marche', 'Tarifs et frais', 'Questions fréquentes', 'Contactez-nous'].map((item, index) => (
                <li key={index}>
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-[#00C9FF] transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {['Transfert d\'argent', 'Suivi des transferts', 'Conversion de devises', 'Transferts récurrents', 'Programme de parrainage'].map((item, index) => (
                <li key={index}>
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-[#00C9FF] transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-4">Inscrivez-vous à notre newsletter</h3>
            <p className="text-gray-400 mb-4">Recevez les dernières actualités et offres spéciales</p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l-full rounded-r-full sm:rounded-r-none focus:outline-none flex-grow"
              />
              <motion.button 
                type="submit"
                className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white px-4 py-2 rounded-l-full rounded-r-full sm:rounded-l-none"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'abonner
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { delay: 0.5 } }}
          viewport={{ once: true }}
        >
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AfriTransfer. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            {['Mentions légales', 'Politique de confidentialité', 'Conditions d\'utilisation', 'Cookies'].map((item, index) => (
              <motion.a 
                key={index}
                href="#" 
                className="hover:text-[#00C9FF] transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
