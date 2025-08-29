import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import TransferSection from '../components/home/TransferSection';
import Testimonials from '../components/home/Testimonials';
import CountrySection from '../components/home/CountrySection';
import CTA from '../components/home/CTA';
import Footer from '../components/layout/Footer';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <TransferSection />
        <CountrySection />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
