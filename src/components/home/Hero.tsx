import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="pt-28 pb-16 md:pt-40 md:pb-20 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3943882/pexels-photo-3943882.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <motion.div 
            className="lg:w-1/2 mb-10 lg:mb-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Transfert d'argent rapide et sécurisé à travers l'Afrique
            </motion.h2>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-300 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Envoyez de l'argent instantanément à vos proches, dans plus de 30 pays africains, 
              avec des frais réduits et une sécurité maximale.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <motion.button
                className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white font-medium px-8 py-4 rounded-full hover:shadow-lg transition-all"
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(0,201,255,0.5)" }}
                whileTap={{ scale: 0.95 }}
              >
                Commencer un transfert
              </motion.button>
              
              <motion.button
                className="bg-transparent border border-[#00C9FF] text-white font-medium px-8 py-4 rounded-full hover:bg-[#00C9FF]/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Comment ça marche
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-10 flex flex-col sm:flex-row items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="w-10 h-10 rounded-full border-2 border-[#0f172a] overflow-hidden">
                    <img
                      src={`https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100`}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                  </div>
                  <span className="ml-2 text-white">4.9</span>
                </div>
                <p className="text-gray-400 text-sm">Plus de 1 000 000 transferts réussis</p>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              <motion.div 
                className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-3xl p-1 shadow-xl"
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
              >
                <div className="bg-[#1e293b] rounded-3xl p-4 md:p-6 overflow-hidden">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold">Transfert rapide</h3>
                    <div className="w-10 h-10 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xl">AF</span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-sm text-gray-400 mb-1">Vous envoyez</p>
                    <div className="flex items-center justify-between bg-gray-800/80 rounded-xl p-3">
                      <input
                        type="text"
                        value="1,500.00"
                        className="bg-transparent text-xl font-medium text-white focus:outline-none w-2/3"
                        readOnly
                      />
                      <select className="bg-transparent text-white border border-gray-600 rounded-lg px-2 py-1">
                        <option>EUR</option>
                        <option>USD</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="mb-6 relative">
                    <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1e293b] border-4 border-[#0f172a] flex items-center justify-center z-10">
                      <svg className="w-5 h-5 text-[#00C9FF]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                      </svg>
                    </div>
                    
                    <p className="text-sm text-gray-400 mb-1">Le destinataire reçoit</p>
                    <div className="flex items-center justify-between bg-gray-800/80 rounded-xl p-3">
                      <input
                        type="text"
                        value="982,500.00"
                        className="bg-transparent text-xl font-medium text-[#00C9FF] focus:outline-none w-2/3"
                        readOnly
                      />
                      <select className="bg-transparent text-white border border-gray-600 rounded-lg px-2 py-1">
                        <option>XOF</option>
                        <option>XAF</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-800/80 rounded-xl mb-6">
                    <div>
                      <p className="text-sm text-gray-400">Frais</p>
                      <p className="text-white">2,99 €</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Taux de change</p>
                      <p className="text-white">1 € = 655.00 XOF</p>
                    </div>
                  </div>
                  
                  <motion.button
                    className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white font-medium w-full py-4 rounded-xl hover:shadow-lg transition-all"
                    whileHover={{ scale: 1.02, boxShadow: "0px 0px 15px rgba(0,201,255,0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Continuer
                  </motion.button>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#00C9FF] rounded-full blur-[100px] opacity-20"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              
              <motion.div 
                className="absolute -top-10 -left-10 w-40 h-40 bg-[#92FE9D] rounded-full blur-[100px] opacity-20"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{
                  duration: 7,
                  delay: 1,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
