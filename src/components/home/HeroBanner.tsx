import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { bannerData } from '../../data/products';

const HeroBanner: React.FC = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  
  // Automatic banner rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % bannerData.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent z-10"></div>
      
      {/* Rotating banners */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentBanner}
          className="absolute inset-0 h-full w-full"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <img 
            src={bannerData[currentBanner].image} 
            alt={bannerData[currentBanner].title}
            className="object-cover w-full h-full"
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Content */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBanner}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ 
                  duration: 0.8,
                  delay: 0.2
                }}
              >
                <motion.h1 
                  className="text-4xl md:text-6xl font-bold text-white mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {bannerData[currentBanner].title}
                </motion.h1>
                
                <motion.p 
                  className="text-xl md:text-2xl text-gray-200 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  {bannerData[currentBanner].subtitle}
                </motion.p>
                
                <motion.button
                  className="bg-[#E60023] hover:bg-[#FF6F00] text-white font-semibold px-8 py-3 rounded-md text-lg transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  {bannerData[currentBanner].cta}
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Banner indicators */}
      <div className="absolute bottom-10 left-0 right-0 z-20 flex justify-center space-x-3">
        {bannerData.map((_, index) => (
          <motion.button
            key={index}
            className={`h-2.5 rounded-full ${
              currentBanner === index ? 'w-8 bg-[#E60023]' : 'w-2.5 bg-white/60'
            }`}
            onClick={() => setCurrentBanner(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
