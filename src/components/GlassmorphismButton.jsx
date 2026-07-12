import React from 'react';
import { motion } from 'framer-motion';

const GlassmorphismButton = ({ 
  children, 
  href, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  icon: Icon,
  className = '',
  ...props 
}) => {
  const baseClasses = "relative overflow-hidden rounded-lg font-medium transition-all duration-300 transform hover:scale-105 active:scale-95";
  
  const variants = {
    primary: "glass text-white hover:bg-primary-accent/20 border-primary-accent/30",
    secondary: "glass-dark text-white hover:bg-white/10 border-white/20",
    accent: "bg-primary-accent/90 text-white hover:bg-primary-accent border-primary-accent/50"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const buttonClasses = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const ButtonContent = () => (
    <motion.span
      className="relative z-10 flex items-center justify-center gap-2"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
        whileHover={{
          translateX: "100%",
          transition: { duration: 0.6, ease: "easeInOut" }
        }}
      />
    </motion.span>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={buttonClasses}
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
        {...props}
      >
        <ButtonContent />
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={buttonClasses}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      {...props}
    >
      <ButtonContent />
    </motion.button>
  );
};

export default GlassmorphismButton;
