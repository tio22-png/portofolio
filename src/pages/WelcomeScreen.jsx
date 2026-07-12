import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay, FaRocket } from 'react-icons/fa';
import AnimatedBackground from '../components/AnimatedBackground';
import ShimmerButton from '../components/ShimmerButton';

const WelcomeScreen = ({ onStart }) => {
  const [isStarting, setIsStarting] = useState(false);

  const handleStart = () => {
    setIsStarting(true);
    // Add a small delay for the exit animation
    setTimeout(() => {
      onStart();
    }, 800);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 1 }
    },
    exit: {
      opacity: 0,
      scale: 1.1,
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smoother animation
        staggerChildren: 0.3
      }
    }
  };

  const titleLineVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3
      }
    }
  };

  return (
    <AnimatePresence>
      {!isStarting && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Animated Background */}
          <AnimatedBackground />
          
          {/* Main Content */}
          <motion.div 
            className="relative z-10 text-center px-6 max-w-4xl mx-auto"
            layout
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Main Title */}
            <motion.div
              variants={titleVariants}
              initial="hidden"
              animate="visible"
              className="mb-8"
              layout
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.h1 
                variants={titleLineVariants}
                className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4"
                layout
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                  Welcome to
                </span>
              </motion.h1>
              <motion.h1 
                variants={titleLineVariants}
                className="text-4xl md:text-6xl lg:text-7xl font-bold"
                layout
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <span className="bg-gradient-to-r from-primary-accent via-blue-400 to-primary-accent bg-clip-text text-transparent">
                  My Portfolio
                </span>
              </motion.h1>
            </motion.div>

            {/* Start Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                transition: {
                  delay: 1.2,
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94],
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              layout
              className="mt-16 flex justify-center"
            >
              <ShimmerButton
                onClick={handleStart}
                size="xl"
                className="group"
              >
                <FaRocket className="group-hover:rotate-12 transition-transform duration-300" />
                START JOURNEY
                <FaPlay className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </ShimmerButton>
            </motion.div>

            {/* Loading indicator when starting */}
            <AnimatePresence>
              {isStarting && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-2 h-2 bg-primary-accent rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <p className="text-gray-400 mt-4 text-lg">Loading portfolio...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>


        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;
