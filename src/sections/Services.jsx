import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaMobile, FaRocket } from 'react-icons/fa';
import SectionWrapper from '../components/SectionWrapper';
import AnimatedSectionReveal from '../components/AnimatedSectionReveal';
import TiltCard from '../components/TiltCard';

const Services = () => {
  const services = [
    {
      icon: FaCode,
      title: "Web Development",
      description: "Membangun website modern dan responsif menggunakan teknologi terkini seperti React, Node.js, dan database modern.",
      features: ["Frontend Development", "Backend Development", "Database Design", "API Integration"]
    },
    {
      icon: FaPaintBrush,
      title: "UI/UX Design",
      description: "Merancang antarmuka yang menarik dan pengalaman pengguna yang intuitif untuk aplikasi web dan mobile.",
      features: ["User Interface Design", "User Experience Design", "Prototyping", "Design System"]
    },
    {
      icon: FaMobile,
      title: "Mobile Development",
      description: "Mengembangkan aplikasi mobile yang responsif dan user-friendly untuk platform Android dan iOS.",
      features: ["React Native", "Flutter", "Progressive Web App", "Mobile UI/UX"]
    },
    {
      icon: FaRocket,
      title: "Digital Solutions",
      description: "Memberikan solusi digital komprehensif untuk kebutuhan bisnis dan personal Anda.",
      features: ["Consultation", "Project Management", "Deployment", "Maintenance"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.25, 0.25, 0.75]
      }
    }
  };

  return (
    <SectionWrapper id="services">
      <AnimatedSectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-accent text-center mb-4">
          Services
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Layanan profesional yang saya tawarkan untuk membantu mewujudkan visi digital Anda
        </p>
      </AnimatedSectionReveal>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div key={service.title} variants={itemVariants}>
              <TiltCard className="h-full">
                <div className="glass-dark rounded-xl p-6 h-full hover:border-primary-accent/50 transition-all duration-300">
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-primary-accent/20 rounded-lg mr-4">
                      <Icon className="w-8 h-8 text-primary-accent" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={feature}
                        className="flex items-center text-sm text-gray-400"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="w-2 h-2 bg-primary-accent rounded-full mr-3"></div>
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
};

export default Services;
