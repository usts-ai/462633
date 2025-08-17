import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiLinkedin, FiArrowUp } from 'react-icons/fi';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const socialIcons = [
    { icon: <FiFacebook />, label: "Facebook" },
    { icon: <FiTwitter />, label: "Twitter" },
    { icon: <FiInstagram />, label: "Instagram" },
    { icon: <FiYoutube />, label: "Youtube" },
    { icon: <FiLinkedin />, label: "LinkedIn" }
  ];

  const footerLinks = {
    "Boutique": ["Nouveautés", "Meilleures ventes", "Promotions", "Collections", "Cadeaux"],
    "Service Client": ["Aide & FAQ", "Livraison", "Retours", "Garanties", "Nous contacter"],
    "À propos": ["Notre histoire", "Nos magasins", "Développement durable", "Carrières", "Presse"]
  };

  const currentYear = new Date().getFullYear();

  return (
    <motion.footer 
      className="bg-gradient-to-br from-gray-900 to-black text-white pt-16 pb-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <motion.h2 
              className="text-3xl font-bold mb-4" 
              whileHover={{ scale: 1.05 }}
            >
              Shop<span className="text-[#FF6F00]">Élite</span>
            </motion.h2>
            <p className="text-gray-300 mb-6">
              Le leader de la vente en ligne sur le marché francophone européen. 
              Qualité, style et innovation à portée de clic.
            </p>
            <div className="flex space-x-3 mt-4">
              {socialIcons.map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="bg-gray-800 hover:bg-[#E60023] text-white p-3 rounded-full transition-colors duration-300"
                  whileHover={{ 
                    scale: 1.2,
                    backgroundColor: "#E60023",
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={item.label}
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links], idx) => (
            <motion.div key={idx} variants={itemVariants} className="flex flex-col">
              <h3 className="text-xl font-semibold mb-4 text-gray-100">{title}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIdx) => (
                  <motion.li key={linkIdx}>
                    <motion.a 
                      href="#" 
                      className="text-gray-300 hover:text-[#FF6F00] transition-colors relative inline-block"
                      whileHover={{ 
                        color: "#FF6F00", 
                        x: 5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {link}
                      <motion.span
                        className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#FF6F00]"
                        whileHover={{ width: '100%' }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div variants={itemVariants} className="flex flex-col">
            <h3 className="text-xl font-semibold mb-4 text-gray-100">Newsletter</h3>
            <p className="text-gray-300 mb-4">
              Restez informé des nouveautés et promotions exclusives.
            </p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Votre adresse email" 
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-[#FF6F00]"
              />
              <motion.button
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#E60023] hover:bg-[#FF6F00] text-white px-4 py-1.5 rounded-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                S'abonner
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom section */}
        <motion.div variants={itemVariants} className="mt-12 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            &copy; {currentYear} ShopÉlite. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Conditions générales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </motion.div>

        {/* Scroll to top button */}
        <motion.div
          className="fixed bottom-6 right-6 z-40"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <motion.button
            onClick={scrollToTop}
            className="bg-[#E60023] text-white p-3 rounded-full shadow-lg"
            whileHover={{ 
              scale: 1.1,
              backgroundColor: "#FF6F00",
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.9 }}
            aria-label="Remonter en haut"
          >
            <FiArrowUp />
          </motion.button>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
