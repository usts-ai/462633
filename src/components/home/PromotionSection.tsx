import React from 'react';
import { motion } from 'framer-motion';

const PromotionSection: React.FC = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* First promotion card */}
          <motion.div 
            className="h-96 md:h-[450px] relative rounded-2xl overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src="https://images.pexels.com/photos/322207/pexels-photo-322207.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Nouveautés" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <div className="text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Nouveautés 2025</h3>
                <p className="mb-4 text-white/90">Découvrez nos 180 nouveaux produits de l'année</p>
                <motion.button
                  className="bg-white text-black px-6 py-3 rounded-md font-medium"
                  whileHover={{ scale: 1.05, backgroundColor: "#FF6F00", color: "#ffffff" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  Voir la collection
                </motion.button>
              </div>
            </div>
          </motion.div>
          
          {/* Second promotion card */}
          <motion.div 
            className="h-96 md:h-[450px] relative rounded-2xl overflow-hidden"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src="https://images.pexels.com/photos/1050244/pexels-photo-1050244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Soldes" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <div className="text-white">
                <div className="bg-[#E60023] inline-block px-3 py-1 rounded-md text-sm font-bold mb-3">OFFRES LIMITÉES</div>
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Jusqu'à 50% de réduction</h3>
                <p className="mb-4 text-white/90">Offres spéciales sur une sélection de produits</p>
                <div className="flex space-x-4 mb-4">
                  <CountdownTimer days={2} hours={11} minutes={45} seconds={20} />
                </div>
                <motion.button
                  className="bg-[#E60023] text-white px-6 py-3 rounded-md font-medium"
                  whileHover={{ scale: 1.05, backgroundColor: "#FF6F00" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  Voir les offres
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Newsletter subscription */}
        <motion.div 
          className="mt-16 bg-gradient-to-r from-[#FF6F00] to-[#E60023] rounded-2xl p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Abonnez-vous à notre newsletter</h3>
          <p className="mb-8 max-w-xl mx-auto text-white/90">
            Soyez le premier à découvrir nos nouveautés et profitez d'offres exclusives.
          </p>
          <div className="max-w-lg mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Votre adresse email" 
              className="flex-grow px-4 py-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-white"
            />
            <motion.button
              className="bg-black text-white px-6 py-3 rounded-md font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              S'abonner
            </motion.button>
          </div>
          <p className="mt-4 text-sm text-white/80">
            En vous abonnant, vous acceptez notre politique de confidentialité.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

interface CountdownTimerProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ days, hours, minutes, seconds }) => {
  return (
    <div className="flex space-x-3">
      <div className="flex flex-col items-center">
        <div className="bg-black/30 backdrop-blur-sm rounded-md w-14 h-14 flex items-center justify-center text-xl font-bold">
          {String(days).padStart(2, '0')}
        </div>
        <span className="text-xs mt-1">Jours</span>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="bg-black/30 backdrop-blur-sm rounded-md w-14 h-14 flex items-center justify-center text-xl font-bold">
          {String(hours).padStart(2, '0')}
        </div>
        <span className="text-xs mt-1">Heures</span>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="bg-black/30 backdrop-blur-sm rounded-md w-14 h-14 flex items-center justify-center text-xl font-bold">
          {String(minutes).padStart(2, '0')}
        </div>
        <span className="text-xs mt-1">Minutes</span>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="bg-black/30 backdrop-blur-sm rounded-md w-14 h-14 flex items-center justify-center text-xl font-bold">
          {String(seconds).padStart(2, '0')}
        </div>
        <span className="text-xs mt-1">Secondes</span>
      </div>
    </div>
  );
};

export default PromotionSection;
