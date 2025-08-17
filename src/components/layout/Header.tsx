import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiShoppingCart, FiUser, FiMenu, FiX, FiHeart } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(3);
  const [wishlistCount, setWishlistCount] = useState(2);

  // Animation de détection de scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <motion.header 
        className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <motion.span 
              className={`text-2xl md:text-3xl font-bold ${isScrolled ? 'text-[#E60023]' : 'text-white'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Shop<span className="text-[#FF6F00]">Élite</span>
            </motion.span>
          </motion.div>

          {/* Navigation - Desktop */}
          <div className="hidden md:flex space-x-6">
            {['Accueil', 'Nouveautés', 'Catégories', 'Promotions', 'À propos'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className={`relative font-medium ${isScrolled ? 'text-gray-800 hover:text-[#E60023]' : 'text-white hover:text-[#FF6F00]'}`}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                {item}
                <motion.span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E60023]"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Icons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.div className="relative cursor-pointer" whileHover={{ scale: 1.1 }}>
              <FiSearch className={`text-xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
            </motion.div>
            
            <motion.div className="relative cursor-pointer" whileHover={{ scale: 1.1 }}>
              <FiHeart className={`text-xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              {wishlistCount > 0 && (
                <motion.span
                  className="absolute -top-2 -right-2 bg-[#4CAF50] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {wishlistCount}
                </motion.span>
              )}
            </motion.div>
            
            <motion.div className="relative cursor-pointer" whileHover={{ scale: 1.1 }}>
              <FiShoppingCart className={`text-xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              {cartCount > 0 && (
                <motion.span
                  className="absolute -top-2 -right-2 bg-[#E60023] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.div>
            
            <motion.div className="cursor-pointer" whileHover={{ scale: 1.1 }}>
              <FiUser className={`text-xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
            </motion.div>
          </div>

          {/* Mobile menu icon */}
          <div className="md:hidden flex items-center">
            <motion.div className="relative cursor-pointer mr-4" whileHover={{ scale: 1.1 }}>
              <FiShoppingCart className={`text-xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              {cartCount > 0 && (
                <motion.span
                  className="absolute -top-2 -right-2 bg-[#E60023] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.div>
            
            <motion.button
              onClick={toggleMenu}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {mobileMenuOpen ? 
                <FiX className={`text-2xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} /> :
                <FiMenu className={`text-2xl ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              }
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed top-0 left-0 right-0 h-screen z-40 bg-white pt-20 px-6"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="flex flex-col space-y-6 text-lg">
              {['Accueil', 'Nouveautés', 'Catégories', 'Promotions', 'À propos'].map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="font-medium text-gray-800 border-b border-gray-200 pb-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>
            
            <div className="mt-8 flex justify-around">
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <FiUser className="text-2xl text-gray-800" />
                <span className="text-sm mt-1">Compte</span>
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <FiHeart className="text-2xl text-gray-800" />
                <span className="text-sm mt-1">Favoris</span>
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <FiSearch className="text-2xl text-gray-800" />
                <span className="text-sm mt-1">Recherche</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
