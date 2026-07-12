import React from 'react';
import { motion } from 'framer-motion';
import { FaRedo } from 'react-icons/fa';

const ResetWelcomeButton = ({ onReset }) => {
  return (
    <motion.button
      onClick={onReset}
      className="fixed bottom-4 right-4 z-50 p-3 glass-dark rounded-full hover:bg-primary-accent/20 transition-all duration-300 group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2 }}
      title="Reset Welcome Screen"
    >
      <FaRedo className="w-5 h-5 text-primary-accent group-hover:rotate-180 transition-transform duration-500" />
    </motion.button>
  );
};

export default ResetWelcomeButton;
