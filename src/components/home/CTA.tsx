import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative z-10 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] to-[#1e293b] z-0"></div>
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3769138/pexels-photo-3769138.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center opacity-10 z-0"></div>
          
          <motion.div 
            className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full blur-[150px] opacity-20 z-0"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          
          <motion.div 
            className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-r from-[#92FE9D] to-[#00C9FF] rounded-full blur-[150px] opacity-20 z-0"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{
              duration: 10,
              delay: 1,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
          
          <div className="relative z-10 py-16 px-4 md:px-12 flex flex-col lg:flex-row items-center justify-between">
            <motion.div 
              className="lg:w-1/2 mb-10 lg:mb-0"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <motion.h2 
                className="text-3xl md:text-4xl font-bold mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                viewport={{ once: true }}
              >
                Prêt à simplifier vos <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">transferts d'argent</span> en Afrique ?
              </motion.h2>
              
              <motion.p 
                className="text-gray-300 text-lg mb-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                viewport={{ once: true }}
              >
                Rejoignez des milliers d'utilisateurs qui font confiance à AfriTransfer pour leurs transferts d'argent internationaux. Téléchargez notre application mobile et commencez à envoyer de l'argent instantanément.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                viewport={{ once: true }}
              >
                <motion.button
                  className="flex items-center bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-7 h-7 mr-3" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5227 19.4195C16.3858 20.5505 15.0265 20.4159 13.7199 19.9419C12.3569 19.4551 11.0957 19.4324 9.67481 19.9419C7.89614 20.6259 6.98283 20.459 5.95527 19.4195C1.48458 14.8165 2.18802 7.80374 7.29765 7.49442C8.72769 7.5605 9.72727 8.3143 10.5604 8.37818C11.7908 8.17586 12.9647 7.40155 14.2973 7.49442C15.9335 7.6195 17.1244 8.30303 17.9236 9.42198C14.7383 11.2058 15.4168 15.4576 18.3031 16.5212C17.7236 17.5949 17.0246 18.6549 17.5227 19.4195V19.4195Z" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M10.5603 8.37816C10.5603 6.16065 12.3007 4.30664 14.4459 4.30664" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div>
                    <p className="text-xs">Télécharger sur l'</p>
                    <p className="text-lg font-semibold -mt-1">App Store</p>
                  </div>
                </motion.button>
                
                <motion.button
                  className="flex items-center bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-7 h-7 mr-3" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.0002 2.00024C6.48024 2.00024 2.00024 6.48024 2.00024 12.0002C2.00024 17.5203 6.48024 22.0002 12.0002 22.0002C17.5203 22.0002 22.0002 17.5203 22.0002 12.0002C22.0002 6.48024 17.5203 2.00024 12.0002 2.00024ZM15.0603 15.6002C14.8203 15.7202 14.5603 15.6002 14.4403 15.3602L13.7603 14.0003C13.6403 13.7603 13.7603 13.4803 14.0203 13.3603L14.9003 12.9203C15.0603 12.8403 15.1603 12.6603 15.1603 12.4803V8.52025C15.1603 8.14025 14.7403 7.88027 14.4003 8.06027L6.24024 12.5202C6.08024 12.6102 6.00024 12.8003 6.00024 13.0003C6.00024 13.1803 6.08024 13.3603 6.24024 13.4603L14.4003 17.9203C14.7403 18.1003 15.1603 17.8403 15.1603 17.4603V16.4802C15.1603 16.3003 15.2403 16.1402 15.3803 16.0602L16.0403 15.7603C16.2803 15.6403 16.4003 15.3603 16.2803 15.1203L16.0603 14.7603C15.9403 14.5203 15.6603 14.4002 15.4203 14.5202L14.8403 14.8002C14.7003 14.8802 14.5203 14.8202 14.4403 14.6802C14.3403 14.5202 14.4003 14.3002 14.5803 14.2202L17.0402 13.0003C17.2802 12.8803 17.5603 13.0003 17.6803 13.2403L18.4603 14.6803C18.5803 14.9203 18.4603 15.2003 18.2003 15.3203L15.0603 16.8803V18.0003C15.0603 18.3803 14.6403 18.6402 14.3003 18.4602L5.36024 13.5803C5.00024 13.3803 5.00024 12.8602 5.36024 12.6602L14.3003 7.54024C14.6403 7.34024 15.0603 7.62027 15.0603 8.00027V9.48026C15.0603 9.66026 14.9803 9.82025 14.8403 9.92025L10.8003 12.0003C10.5603 12.1203 10.4403 12.4003 10.5603 12.6403L10.7803 13.0002C10.9003 13.2402 11.1803 13.3603 11.4203 13.2403L15.0603 11.3203V15.4403C15.0603 15.5003 15.0603 15.5602 15.0603 15.6002Z" fill="white"/>
                  </svg>
                  <div>
                    <p className="text-xs">Télécharger sur</p>
                    <p className="text-lg font-semibold -mt-1">Google Play</p>
                  </div>
                </motion.button>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2 flex justify-center items-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <motion.div
                  className="absolute -top-3 -left-3 w-20 h-20 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full opacity-20"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.4, 0.2]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                />
                
                <motion.div
                  className="relative z-10"
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                >
                  <div className="relative w-72 h-[500px] rounded-3xl overflow-hidden border-8 border-gray-800 shadow-2xl">
                    <img 
                      src="https://images.pexels.com/photos/7821712/pexels-photo-7821712.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                      alt="AfriTransfer mobile app" 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    <div className="absolute inset-x-0 top-0 h-6 bg-gray-800 rounded-t-lg"></div>
                    
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-center">
                      <div className="w-32 h-1 bg-white/30 rounded-full"></div>
                    </div>
                    
                    {/* App interface overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/70 to-[#1e293b]/70 flex flex-col">
                      <div className="p-4 flex justify-between items-center">
                        <div>
                          <h3 className="text-white text-lg font-bold">AfriTransfer</h3>
                          <p className="text-gray-300 text-xs">Bonjour, Amadou 👋</p>
                        </div>
                        
                        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                          </svg>
                        </div>
                      </div>
                      
                      <div className="mt-4 mx-4 p-4 bg-white/10 backdrop-blur-md rounded-xl">
                        <div className="flex justify-between items-center mb-2">
                          <p className="text-gray-300 text-sm">Solde disponible</p>
                          <div className="flex items-center text-[#00C9FF]">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                            <span className="text-xs">Afficher</span>
                          </div>
                        </div>
                        <h3 className="text-white text-2xl font-bold">€ 1,250.00</h3>
                      </div>
                      
                      <div className="mt-6 px-4">
                        <p className="text-white font-medium mb-3">Actions rapides</p>
                        <div className="grid grid-cols-4 gap-2">
                          {[
                            { icon: "💸", label: "Transfert" },
                            { icon: "🔄", label: "Recharger" },
                            { icon: "📊", label: "Activité" },
                            { icon: "⚙️", label: "Réglages" }
                          ].map((item, index) => (
                            <div key={index} className="flex flex-col items-center">
                              <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-1">
                                <span className="text-xl">{item.icon}</span>
                              </div>
                              <span className="text-white text-xs">{item.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mt-8 px-4">
                        <p className="text-white font-medium mb-3">Activité récente</p>
                        <div className="space-y-3">
                          {[
                            { name: "Fatou Diallo", amount: "€ 200.00", sent: true, time: "Aujourd'hui" },
                            { name: "Jean Mensah", amount: "€ 50.00", sent: false, time: "Hier" },
                            { name: "Aminata Koné", amount: "€ 100.00", sent: true, time: "26 Août" }
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 backdrop-blur-sm">
                              <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center mr-3">
                                  <span className="text-white font-bold">{item.name.charAt(0)}</span>
                                </div>
                                <div>
                                  <p className="text-white text-sm">{item.name}</p>
                                  <p className="text-gray-400 text-xs">{item.time}</p>
                                </div>
                              </div>
                              <p className={`font-medium ${item.sent ? 'text-red-400' : 'text-green-400'}`}>
                                {item.sent ? '-' : '+'}{item.amount}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-3 -right-3 w-16 h-16 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] rounded-full opacity-20"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.3, 0.2]
                  }}
                  transition={{ 
                    duration: 5, 
                    delay: 1,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
