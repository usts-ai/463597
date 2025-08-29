import React from 'react';
import { motion } from 'framer-motion';

const TransferSection: React.FC = () => {
  const steps = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
        </svg>
      ),
      title: "Créez votre compte",
      description: "Inscrivez-vous en quelques minutes avec votre numéro de téléphone et une pièce d'identité valide."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
      ),
      title: "Alimentez votre compte",
      description: "Ajoutez des fonds via carte bancaire, virement ou avec un partenaire local."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path>
        </svg>
      ),
      title: "Initiez un transfert",
      description: "Sélectionnez le destinataire, le montant et la devise pour envoyer des fonds instantanément."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: "Suivi et réception",
      description: "Suivez votre transfert en temps réel jusqu'à ce que le destinataire reçoive les fonds."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-[#0d1320] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-[#0f172a] to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#0f172a] to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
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
            Comment envoyer de l'argent avec <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">AfriTransfer</span>
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            viewport={{ once: true }}
          >
            Un processus simple et sécurisé en quatre étapes faciles pour transférer de l'argent à travers l'Afrique.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              className="relative"
              variants={itemVariants}
              transition={{ duration: 0.5 }}
            >
              {/* Line connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%_-_15px)] w-full h-0.5 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] transform -translate-y-1/2 z-0"></div>
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <motion.div 
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-[#00C9FF]/20 to-[#92FE9D]/20 flex items-center justify-center mb-6"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <div className="w-16 h-16 rounded-full bg-[#1e293b] border border-[#00C9FF]/30 flex items-center justify-center text-[#00C9FF]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] flex items-center justify-center text-white">
                      {step.icon}
                    </div>
                  </div>
                </motion.div>
                
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white font-medium px-8 py-4 rounded-full hover:shadow-lg transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(0,201,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer maintenant
          </motion.button>
        </motion.div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-40 left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100" viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none">
          <path 
            d="M0 50C200 20 400 0 720 0C1040 0 1240 20 1440 50V100H0V50Z" 
            fill="#0d1320" 
            fillOpacity="0.3"
          />
        </svg>
      </div>
      
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-[#00C9FF] rounded-full blur-[150px] opacity-5"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#92FE9D] rounded-full blur-[120px] opacity-5"></div>
    </section>
  );
};

export default TransferSection;
