import React from 'react';
import { motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

const ScrollIndicator = ({ targetId = "about" }) => {
  const scrollToSection = () => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10">
      <motion.div
        className="cursor-pointer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        onClick={scrollToSection}
      >
        <motion.div
          className="flex flex-col items-center space-y-2 text-primary-accent"
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
        >
          <span className="text-sm font-medium">Scroll</span>
          <motion.div
            className="p-2 rounded-full border-2 border-primary-accent hover:bg-primary-accent hover:text-white transition-colors duration-300 flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ScrollIndicator;
