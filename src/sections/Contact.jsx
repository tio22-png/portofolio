import React from "react";
import SectionWrapper from "../components/SectionWrapper";
import AnimatedSectionReveal from "../components/AnimatedSectionReveal";
import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  const socialLinks = [
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/tio_s.22/profilecard/?igsh=eWpweDVzZ3VrZDlj",
      username: "@tio_s.22",
      color: "#E4405F",
      label: "Instagram"
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/+6287759314843",
      username: "+6287759314843",
      color: "#25D366",
      label: "WhatsApp"
    },
    {
      icon: FaTiktok,
      href: "https://www.tiktok.com/@tayo.030?_t=ZS-8yGNRvpEld2&_r=1",
      username: "@tayo.030",
      color: "#000000",
      label: "TikTok"
    },
    {
      icon: SiGmail,
      href: "mailto:hanggoronursetio@gmail.com",
      username: "hanggoronursetio@gmail.com",
      color: "#EA4335",
      label: "Gmail"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.25, 0.25, 0.75]
      }
    }
  };

  return (
    <SectionWrapper id="contact">
      <AnimatedSectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-accent text-center mb-4">
          Contact Me
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Mari terhubung! Pilih platform yang paling nyaman untuk Anda
        </p>
      </AnimatedSectionReveal>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto"
      >
        {socialLinks.map((social, index) => {
          const Icon = social.icon;
          return (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.1,
                y: -10,
                boxShadow: `0 20px 40px ${social.color}30`
              }}
              whileTap={{ scale: 0.95 }}
              className="group glass-dark rounded-2xl p-6 flex flex-col items-center text-center hover:border-primary-accent/50 transition-all duration-300"
            >
              <div 
                className="p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${social.color}20` }}
              >
                <Icon 
                  className="text-4xl md:text-5xl text-white group-hover:text-primary-accent transition-colors duration-300" 
                />
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-primary-accent transition-colors duration-300">
                {social.label}
              </h3>
              
              <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300 break-all">
                {social.username}
              </p>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </motion.a>
          );
        })}
      </motion.div>

      <AnimatedSectionReveal delay={0.8}>
        <div className="text-center mt-12">
          <p className="text-gray-400 italic text-lg mb-4">
            Touch the icon to contact me.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary-accent to-transparent mx-auto" />
        </div>
      </AnimatedSectionReveal>
    </SectionWrapper>
  );
};

export default Contact;