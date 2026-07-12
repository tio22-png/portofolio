import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Typed from "typed.js";
import { FaDownload, FaEye } from "react-icons/fa";
import SectionWrapper from "../components/SectionWrapper";
import GlassmorphismButton from "../components/GlassmorphismButton";
import ScrollIndicator from "../components/ScrollIndicator";
import AnimatedSectionReveal from "../components/AnimatedSectionReveal";
import profile from "../assets/profile.jpg";

const Home = () => {
  const typedEl = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: ["Informatika", "UI/UX Designer", "Web Developer"],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 1000,
      loop: true,
      smartBackspace: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <SectionWrapper id="home">
      <div className="relative z-10 max-w-6xl mx-auto px-4 flex flex-col-reverse md:flex-row items-center md:justify-center gap-6 md:gap-12 mt-8 sm:mt-[-180px] pb-28 md:pb-0">
        {/* Text */}
        <AnimatedSectionReveal direction="left" className="text-center md:text-left space-y-6 md:max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            Hello, I'm <span className="text-primary-accent">Tio</span>
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl sm:text-2xl font-semibold text-primary-accent h-8"
          >
            <span ref={typedEl}></span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-300 text-lg leading-relaxed max-w-lg"
          >
            Passionate developer yang berfokus pada menciptakan pengalaman digital yang luar biasa melalui kode yang bersih dan design yang menarik.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center md:justify-start gap-4"
          >
            <GlassmorphismButton
              href="#projects"
              variant="accent"
              size="lg"
              icon={FaEye}
              className="w-full sm:w-auto"
            >
              View Portfolio
            </GlassmorphismButton>
            
            <GlassmorphismButton
              href="/cv.pdf"
              target="_blank"
              variant="secondary"
              size="lg"
              icon={FaDownload}
              className="w-full sm:w-auto"
            >
              Download CV
            </GlassmorphismButton>
          </motion.div>
        </AnimatedSectionReveal>

        {/* Profile Image */}
        <AnimatedSectionReveal direction="right" className="relative flex flex-col items-center">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-primary-accent/20 rounded-full blur-2xl animate-pulse-slow" />
            
            <motion.img
              src={profile}
              alt="Tio Profile"
              className="relative w-40 h-40 md:w-72 md:h-72 rounded-full object-cover border-4 border-primary-accent shadow-2xl hover:shadow-[0_0_30px_#2563EB] transition-all duration-500"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            />
            
            {/* Floating elements */}
            <motion.div
              className="absolute -top-4 -right-4 w-8 h-8 bg-primary-accent rounded-full opacity-80"
              animate={{ 
                y: [0, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 3,
                delay: 0.5
              }}
            />
            
            <motion.div
              className="absolute -bottom-2 -left-6 w-6 h-6 bg-blue-300 rounded-full opacity-60"
              animate={{ 
                y: [0, 8, 0],
                x: [0, 4, 0]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 4,
                delay: 1
              }}
            />
          </motion.div>
        </AnimatedSectionReveal>
      </div>
      
      {/* Scroll Indicator */}
      <ScrollIndicator targetId="about" />
    </SectionWrapper>
  );
};

export default Home;
