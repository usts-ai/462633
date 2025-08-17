import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { stats } from '../../data/products';

const StatsSection: React.FC = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-[#E60023]/90 to-[#FF6F00]/90 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            animate={{
              x: [Math.random() * 100, Math.random() * -100],
              y: [Math.random() * 100, Math.random() * -100],
            }}
            transition={{
              repeat: Infinity,
              repeatType: 'reverse',
              duration: 20 + Math.random() * 10,
            }}
            style={{
              width: `${100 + Math.random() * 200}px`,
              height: `${100 + Math.random() * 200}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0.1 + Math.random() * 0.15,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 text-center"
        >
          {stats.map(stat => (
            <motion.div 
              key={stat.id} 
              variants={itemVariants}
              className="relative"
            >
              <AnimatedCounter value={stat.value} />
              <p className="text-lg font-medium mt-2 text-white/90">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

interface AnimatedCounterProps {
  value: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value }) => {
  // Extract the numeric part and the suffix (like K, +, etc.)
  const numericMatch = value.match(/(\d+)(\D*)/);
  const numericValue = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const suffix = numericMatch ? numericMatch[2] : '';
  
  const [count, setCount] = useState(0);

  // Effect for counting animation
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  
  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = Math.min(numericValue, 2000); // Cap at 2000 for performance
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16); // 60fps approx
      
      const timer = setInterval(() => {
        start += increment;
        if (start > end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [inView, numericValue]);

  return (
    <motion.div 
      ref={ref}
      className="text-4xl md:text-5xl font-bold"
    >
      {count}{suffix}
    </motion.div>
  );
};

export default StatsSection;
