import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Country {
  id: number;
  name: string;
  currency: string;
  code: string;
  flag: string;
}

const CountrySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('popular');

  const countries: Country[] = [
    // Afrique de l'Ouest
    { id: 1, name: "Sénégal", currency: "XOF", code: "SN", flag: "https://images.pexels.com/photos/53389/flag-senegal-west-africa-state-53389.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 2, name: "Côte d'Ivoire", currency: "XOF", code: "CI", flag: "https://images.pexels.com/photos/8936773/pexels-photo-8936773.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 3, name: "Mali", currency: "XOF", code: "ML", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 4, name: "Ghana", currency: "GHS", code: "GH", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    
    // Afrique Centrale
    { id: 5, name: "Cameroun", currency: "XAF", code: "CM", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 6, name: "RD Congo", currency: "CDF", code: "CD", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 7, name: "Gabon", currency: "XAF", code: "GA", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    
    // Afrique de l'Est
    { id: 8, name: "Kenya", currency: "KES", code: "KE", flag: "https://images.pexels.com/photos/208340/pexels-photo-208340.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 9, name: "Rwanda", currency: "RWF", code: "RW", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 10, name: "Tanzanie", currency: "TZS", code: "TZ", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
    
    // Afrique Australe
    { id: 11, name: "Afrique du Sud", currency: "ZAR", code: "ZA", flag: "https://images.pexels.com/photos/296323/pexels-photo-296323.jpeg?auto=compress&cs=tinysrgb&w=600" },
    { id: 12, name: "Mozambique", currency: "MZN", code: "MZ", flag: "https://images.pexels.com/photos/3476860/pexels-photo-3476860.jpeg?auto=compress&cs=tinysrgb&w=600" },
  ];

  const popularCountries = countries.filter(c => [1, 2, 4, 5, 8, 11].includes(c.id));
  const westAfrica = countries.filter(c => [1, 2, 3, 4].includes(c.id));
  const centralAfrica = countries.filter(c => [5, 6, 7].includes(c.id));
  const eastAfrica = countries.filter(c => [8, 9, 10].includes(c.id));
  const southernAfrica = countries.filter(c => [11, 12].includes(c.id));

  const tabs = [
    { id: 'popular', name: 'Populaires' },
    { id: 'west', name: 'Afrique de l\'Ouest' },
    { id: 'central', name: 'Afrique Centrale' },
    { id: 'east', name: 'Afrique de l\'Est' },
    { id: 'southern', name: 'Afrique Australe' },
  ];

  const getCountriesForTab = (tabId: string) => {
    switch(tabId) {
      case 'popular': return popularCountries;
      case 'west': return westAfrica;
      case 'central': return centralAfrica;
      case 'east': return eastAfrica;
      case 'southern': return southernAfrica;
      default: return popularCountries;
    }
  };

  return (
    <section className="py-20 bg-[#0d1320] relative overflow-hidden">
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
            Notre couverture en <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">Afrique</span>
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            viewport={{ once: true }}
          >
            Envoyez de l'argent dans plus de 30 pays africains avec les meilleurs taux et frais du marché
          </motion.p>
        </motion.div>
        
        {/* Tabs */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex justify-center min-w-max">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 mx-1 rounded-full font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white' 
                    : 'text-white hover:bg-gray-800'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.name}
              </motion.button>
            ))}
          </div>
        </div>
        
        {/* Countries Grid */}
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
          viewport={{ once: true }}
        >
          {getCountriesForTab(activeTab).map((country, index) => (
            <motion.div 
              key={country.id}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/30 p-4 hover:border-[#00C9FF]/30 hover:bg-gray-800/70 transition-all cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <div className="aspect-video rounded-lg overflow-hidden mb-4 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00C9FF]/20 to-[#92FE9D]/20 z-10"></div>
                <img 
                  src={`https://images.pexels.com/photos/3532552/pexels-photo-3532552.jpeg?auto=compress&cs=tinysrgb&w=600`} 
                  alt={country.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-white group-hover:text-[#00C9FF] transition-colors">{country.name}</h3>
              <div className="flex justify-between items-center mt-1">
                <span className="text-sm text-gray-400">{country.currency}</span>
                <span className="text-sm text-[#00C9FF]">{country.code}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="text-[#00C9FF] hover:text-white border border-[#00C9FF] hover:bg-[#00C9FF]/20 px-6 py-2 rounded-full transition-all text-sm font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les pays disponibles
          </motion.button>
        </motion.div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-[#0f172a] to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#0f172a] to-transparent"></div>
      <div className="absolute bottom-20 -left-36 w-72 h-72 bg-[#00C9FF] rounded-full blur-[120px] opacity-10"></div>
      <div className="absolute top-20 right-0 w-72 h-72 bg-[#92FE9D] rounded-full blur-[120px] opacity-10"></div>
      
      {/* World Map Background - subtle, very low opacity */}
      <div className="absolute inset-0 opacity-5">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          viewBox="0 0 1200 800"
          fill="none"
          className="w-full h-full"
        >
          <path
            d="M200,400 Q400,350 600,400 T1000,400"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
};

export default CountrySection;
