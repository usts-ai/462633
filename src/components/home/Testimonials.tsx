import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../../data/products';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const totalTestimonials = testimonials.length;

  const nextSlide = () => {
    setCurrent(current === totalTestimonials - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? totalTestimonials - 1 : current - 1);
  };

  return (
    <section className="py-20 bg-gray-100 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce que disent nos clients</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez pourquoi des milliers de clients nous font confiance pour leurs achats en ligne.
          </p>
        </motion.div>

        <div className="relative">
          {/* Testimonial slides */}
          <div className="overflow-hidden relative">
            <div className="flex justify-center">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-xl max-w-3xl relative"
              >
                {/* Quote marks */}
                <div className="absolute -top-4 -left-4 text-6xl text-[#E60023]/20 font-serif">"</div>
                <div className="absolute -bottom-4 -right-4 text-6xl text-[#E60023]/20 font-serif rotate-180">"</div>
                
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <motion.img 
                      src={testimonials[current].avatar} 
                      alt={testimonials[current].name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-[#FF6F00]/20"
                      whileHover={{ scale: 1.1, borderColor: 'rgba(255, 111, 0, 0.5)' }}
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="flex mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i}
                          className={`${i < testimonials[current].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                          size={18}
                        />
                      ))}
                    </div>
                    <p className="text-gray-700 text-lg mb-4 italic">
                      "{testimonials[current].text}"
                    </p>
                    <h4 className="font-bold text-lg">{testimonials[current].name}</h4>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Navigation dots */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === current ? 'w-8 bg-[#E60023]' : 'w-2.5 bg-gray-300'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <motion.button
            className="absolute top-1/2 left-4 md:-left-4 -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
            onClick={prevSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiChevronLeft size={24} className="text-gray-700" />
          </motion.button>
          
          <motion.button
            className="absolute top-1/2 right-4 md:-right-4 -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiChevronRight size={24} className="text-gray-700" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
