import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import AnimatedSectionReveal from "../components/AnimatedSectionReveal";
import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import about from "../assets/about.jpg";

const About = () => {
  return (
    <SectionWrapper id="about">
      <AnimatedSectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-accent text-center mb-12">
          About Me
        </h2>
      </AnimatedSectionReveal>

      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
        {/* Image */}
        <AnimatedSectionReveal direction="left" className="lg:w-1/3">
          <div className="relative">
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-primary-accent/20 rounded-full blur-2xl animate-pulse-slow" />
            
            <motion.img
              src={about}
              alt="About Tio"
              whileHover={{ scale: 1.05 }}
              className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-primary-accent shadow-2xl hover:shadow-[0_0_30px_#2563EB] transition-all duration-500 mx-auto"
            />
          </div>
        </AnimatedSectionReveal>

        {/* Text Content */}
        <AnimatedSectionReveal direction="right" className="lg:w-2/3 space-y-6">
          <div className="glass-dark rounded-2xl p-8 hover:border-primary-accent/50 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-primary-accent mb-6">
              Mengenal Lebih Dekat
            </h3>
            
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Hi, saya <span className="text-primary-accent font-semibold">Hanggoro Nursetio Margono</span>, 
                tapi kebanyakan orang memanggil saya <span className="text-primary-accent font-semibold">Tio</span>. 
                Saya lahir di Kediri pada 14 Maret 2003, dan saat ini tinggal di Blitar.
              </p>
              
              <p>
                Saya adalah mahasiswa di <span className="text-primary-accent font-semibold">Politeknik Negeri Malang (Polinema)</span>, 
                mengambil jurusan Teknologi Informasi. Saya sangat passionate tentang teknologi dan selalu eager 
                untuk mempelajari hal-hal baru.
              </p>
              
              <p>
                Selain coding, saya juga suka bermain game dan sangat tertarik dengan olahraga, 
                terutama <span className="text-primary-accent font-semibold">sepak bola</span> dan 
                <span className="text-primary-accent font-semibold"> tenis meja</span>. 
                Saya selalu mencari peluang untuk berkembang baik secara personal maupun profesional.
              </p>
            </div>

            {/* Skills highlight */}
            <div className="mt-8 pt-6 border-t border-gray-700">
              <h4 className="text-lg font-semibold text-white mb-4">Focus Areas</h4>
              <div className="flex flex-wrap gap-3">
                {['Web Development', 'UI/UX Design', 'React.js', 'Node.js', 'Mobile Development'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-primary-accent/20 text-primary-accent rounded-full text-sm font-medium border border-primary-accent/30 hover:bg-primary-accent/30 transition-colors duration-300"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSectionReveal>
      </div>
    </SectionWrapper>
  );
};

export default About;
