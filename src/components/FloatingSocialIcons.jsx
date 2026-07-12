import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaWhatsapp, FaTiktok, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const FloatingSocialIcons = () => {
  const socialLinks = [
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/tio_s.22/profilecard/?igsh=eWpweDVzZ3VrZDlj",
      color: "#E4405F",
      label: "Instagram"
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/+6287759314843",
      color: "#25D366",
      label: "WhatsApp"
    },
    {
      icon: FaTiktok,
      href: "https://www.tiktok.com/@tayo.030?_t=ZS-8yGNRvpEld2&_r=1",
      color: "#000000",
      label: "TikTok"
    },
    {
      icon: SiGmail,
      href: "mailto:hanggoronursetio@gmail.com",
      color: "#EA4335",
      label: "Gmail"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <motion.div
      className="fixed left-6 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex flex-col space-y-4">
        {socialLinks.map((social, index) => {
          const Icon = social.icon;
          return (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-3 glass rounded-full hover:scale-110 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.2,
                boxShadow: `0 0 20px ${social.color}40`
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <Icon 
                className="w-6 h-6 text-white group-hover:text-primary-accent transition-colors duration-300" 
              />
              
              {/* Tooltip */}
              <motion.div
                className="absolute left-full ml-4 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
              >
                {social.label}
                <div className="absolute right-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent border-r-gray-900"></div>
              </motion.div>
            </motion.a>
          );
        })}
        
        {/* Vertical line */}
        <motion.div
          className="w-px h-20 bg-gradient-to-b from-primary-accent to-transparent mx-auto"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
};

export default FloatingSocialIcons;
