import React from 'react';
import { motion } from 'framer-motion';

const ShimmerButton = ({ 
  children, 
  onClick, 
  className = '',
  disabled = false,
  size = 'lg'
}) => {
  const sizes = {
    md: "px-6 py-3 md:px-8 md:py-4 text-base md:text-lg",
    lg: "px-8 py-4 md:px-12 md:py-6 text-lg md:text-xl",
    xl: "px-8 py-4 md:px-16 md:py-8 text-lg md:text-2xl"
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden rounded-2xl font-bold tracking-wider
        bg-gradient-to-r from-primary-accent/80 to-blue-500/80
        border-2 border-primary-accent/50
        text-white shadow-2xl
        transition-all duration-300
        hover:shadow-[0_0_40px_#2563EB80]
        hover:border-primary-accent
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizes[size]} ${className}
      `}
      whileHover={{ 
        scale: disabled ? 1 : 1.05,
        boxShadow: disabled ? undefined : "0 0 40px rgba(37, 99, 235, 0.6)"
      }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-accent/20 to-blue-500/20 rounded-2xl" />
      
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
        animate={{
          translateX: ["100%", "100%", "-100%", "-100%"]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
          ease: "easeInOut"
        }}
      />
      
      {/* Button content */}
      <span className="relative z-10 flex items-center justify-center gap-3">
        {children}
      </span>
      
      {/* Hover glow overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary-accent/0 via-primary-accent/20 to-primary-accent/0 opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
};

export default ShimmerButton;
