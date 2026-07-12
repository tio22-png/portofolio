import React from "react";
import SectionWrapper from "../components/SectionWrapper";
import AnimatedSectionReveal from "../components/AnimatedSectionReveal";
import SkillIcon from "../components/SkillIcon";
import { motion } from "framer-motion";
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaGitAlt, 
  FaFigma 
} from "react-icons/fa";
import { 
  SiTailwindcss, 
  SiTypescript, 
  SiNextdotjs, 
  SiMongodb, 
  SiFirebase, 
  SiVite 
} from "react-icons/si";

const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      { icon: FaHtml5, name: "HTML5", color: "#E34F26" },
      { icon: FaCss3Alt, name: "CSS3", color: "#1572B6" },
      { icon: FaJs, name: "JavaScript", color: "#F7DF1E" },
      { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
      { icon: FaReact, name: "React", color: "#61DAFB" },
      { icon: SiNextdotjs, name: "Next.js", color: "#000000" },
      { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
    ]
  },
  {
    title: "Backend Development",
    skills: [
      { icon: FaNodeJs, name: "Node.js", color: "#339933" },
      { icon: FaPython, name: "Python", color: "#3776AB" },
      { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
      { icon: SiFirebase, name: "Firebase", color: "#FFCA28" },
    ]
  },
  {
    title: "Tools & Others",
    skills: [
      { icon: FaGitAlt, name: "Git", color: "#F05032" },
      { icon: FaFigma, name: "Figma", color: "#F24E1E" },
      { icon: SiVite, name: "Vite", color: "#646CFF" },
    ]
  }
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  return (
    <SectionWrapper id="skills">
      <AnimatedSectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-primary-accent text-center mb-4">
          Technical Skills
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Teknologi dan tools yang saya gunakan untuk mengembangkan solusi digital
        </p>
      </AnimatedSectionReveal>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="space-y-12 max-w-6xl mx-auto"
      >
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            variants={categoryVariants}
            className="glass-dark rounded-2xl p-8 hover:border-primary-accent/50 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold text-primary-accent mb-8 text-center">
              {category.title}
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 justify-items-center">
              {category.skills.map((skill, skillIndex) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: categoryIndex * 0.3 + skillIndex * 0.1,
                    duration: 0.5
                  }}
                  viewport={{ once: true }}
                >
                  <SkillIcon {...skill} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
};

export default Skills;
