import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  country: string;
  content: string;
  image: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Amadou Diallo",
      role: "Entrepreneur",
      country: "Sénégal",
      content: "AfriTransfer m'a permis de gérer facilement mes transferts d'argent entre la France et le Sénégal. L'application est intuitive et les frais sont très compétitifs.",
      image: "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 5
    },
    {
      id: 2,
      name: "Fatou Camara",
      role: "Étudiante",
      country: "Côte d'Ivoire",
      content: "En tant qu'étudiante à l'étranger, je reçois régulièrement de l'argent de ma famille. AfriTransfer a rendu ce processus tellement simple et rapide !",
      image: "https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 5
    },
    {
      id: 3,
      name: "Jean-Pierre Mukendi",
      role: "Commerçant",
      country: "RD Congo",
      content: "Le meilleur service de transfert d'argent que j'ai utilisé. Les fonds arrivent toujours dans les temps et le service client est très réactif.",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 4
    },
    {
      id: 4,
      name: "Aisha Mensah",
      role: "Médecin",
      country: "Ghana",
      content: "AfriTransfer m'a fait gagner beaucoup de temps et d'argent. Je recommande vivement ce service pour tous vos besoins de transfert en Afrique.",
      image: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=600",
      rating: 5
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 relative overflow-hidden">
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
            Ce que disent <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">nos utilisateurs</span>
          </motion.h2>
          <motion.p 
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            viewport={{ once: true }}
          >
            Découvrez les témoignages de nos utilisateurs satisfaits à travers l'Afrique
          </motion.p>
        </motion.div>
        
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Testimonial Cards */}
            <div className="overflow-hidden relative">
              <motion.div 
                className="flex transition-all duration-500 ease-in-out"
                animate={{ x: `-${activeTestimonial * 100}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={testimonial.id} className="min-w-full px-4">
                    <motion.div 
                      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/30"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex items-center mb-6">
                        <div className="mr-4">
                          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00C9FF]">
                            <img 
                              src={testimonial.image} 
                              alt={testimonial.name} 
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <div>
                          <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                          <p className="text-gray-400">{testimonial.role}, {testimonial.country}</p>
                          <div className="flex mt-1">
                            {[...Array(5)].map((_, i) => (
                              <svg 
                                key={i} 
                                className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}`} 
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <svg className="absolute top-0 left-0 w-10 h-10 text-[#00C9FF]/20 transform -translate-y-4 -translate-x-2" fill="currentColor" viewBox="0 0 32 32">
                          <path d="M10 8c-2.2 0-4 1.8-4 4v10c0 2.2 1.8 4 4 4h10c2.2 0 4-1.8 4-4v-6.586l4.293 4.293 1.414-1.414-16-16-1.414 1.414L10 6.414V8zm2 0h6.586L12 14.586V10c0-1.103.897-2 2-2zm-2 12v-6.586L16.586 20H12c-1.103 0-2-.897-2-2z"></path>
                        </svg>
                        <p className="text-gray-300 text-lg leading-relaxed pl-6">{testimonial.content}</p>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </div>
            
            {/* Navigation Buttons */}
            <motion.button 
              className="absolute top-1/2 -left-4 transform -translate-y-1/2 w-12 h-12 rounded-full bg-[#1e293b] border border-gray-700 flex items-center justify-center text-white hover:bg-[#00C9FF]/20 hover:border-[#00C9FF] transition-all z-10"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"></path>
              </svg>
            </motion.button>
            
            <motion.button 
              className="absolute top-1/2 -right-4 transform -translate-y-1/2 w-12 h-12 rounded-full bg-[#1e293b] border border-gray-700 flex items-center justify-center text-white hover:bg-[#00C9FF]/20 hover:border-[#00C9FF] transition-all z-10"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"></path>
              </svg>
            </motion.button>
          </div>
          
          {/* Pagination Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full ${activeTestimonial === index ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]' : 'bg-gray-600'}`}
                onClick={() => setActiveTestimonial(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Background decorative elements */}
      <div className="absolute top-1/3 -right-36 w-72 h-72 bg-[#00C9FF] rounded-full blur-[120px] opacity-10"></div>
      <div className="absolute bottom-1/3 -left-36 w-72 h-72 bg-[#92FE9D] rounded-full blur-[120px] opacity-10"></div>
    </section>
  );
};

export default Testimonials;
