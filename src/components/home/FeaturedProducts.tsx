import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Product, products } from '../../data/products';
import { FiShoppingBag, FiHeart, FiEye, FiStar } from 'react-icons/fi';

const FeaturedProducts: React.FC = () => {
  const featuredProducts = products.slice(0, 4);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const productVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Produits Populaires</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection des produits les plus appréciés par nos clients, alliant style, qualité et innovation.
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.button 
            className="bg-black hover:bg-gray-900 text-white px-8 py-3 rounded-md font-medium text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les produits
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div 
      className="bg-white rounded-lg overflow-hidden shadow-lg relative"
      variants={productVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -10 }}
    >
      {/* New tag */}
      {product.isNew && (
        <div className="absolute top-4 left-4 z-10">
          <motion.div 
            className="bg-[#4CAF50] text-white px-3 py-1 rounded-md text-sm font-medium"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            NOUVEAU
          </motion.div>
        </div>
      )}
      
      {/* Discount tag */}
      {product.originalPrice && (
        <div className="absolute top-4 right-4 z-10">
          <motion.div 
            className="bg-[#E60023] text-white px-3 py-1 rounded-md text-sm font-medium"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
          </motion.div>
        </div>
      )}
      
      {/* Product Image */}
      <div className="h-64 relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        
        {/* Overlay Actions */}
        <motion.div 
          className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center space-x-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button 
            className="bg-white p-3 rounded-full text-gray-800 hover:bg-[#E60023] hover:text-white transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiShoppingBag />
          </motion.button>
          <motion.button 
            className="bg-white p-3 rounded-full text-gray-800 hover:bg-[#E60023] hover:text-white transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiHeart />
          </motion.button>
          <motion.button 
            className="bg-white p-3 rounded-full text-gray-800 hover:bg-[#E60023] hover:text-white transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FiEye />
          </motion.button>
        </motion.div>
      </div>
      
      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <FiStar 
              key={i} 
              className={`${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'} ${
                i === Math.floor(product.rating) && product.rating % 1 > 0 ? 'text-yellow-400 opacity-70' : ''
              }`} 
            />
          ))}
          <span className="ml-2 text-gray-600 text-sm">{product.rating.toFixed(1)}</span>
        </div>
        
        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-2">{product.category}</p>
        
        <div className="flex items-center">
          <span className="font-bold text-lg text-[#E60023]">
            {product.price.toFixed(2)} €
          </span>
          {product.originalPrice && (
            <span className="ml-2 text-gray-500 line-through text-sm">
              {product.originalPrice.toFixed(2)} €
            </span>
          )}
        </div>
      </div>
      
      {/* Stock status */}
      {!product.inStock && (
        <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center">
          <p className="text-[#E60023] font-bold text-lg">Rupture de stock</p>
        </div>
      )}
    </motion.div>
  );
};

export default FeaturedProducts;
