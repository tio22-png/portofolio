import React from "react";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const ProjectCard = ({ title, description, image }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, amount: 0.2 }}
      className="h-full"
    >
      <TiltCard className="h-full">
        <div className="glass-dark rounded-xl overflow-hidden shadow-2xl flex flex-col h-[500px] hover:border-primary-accent/50 transition-all duration-300">
          <div className="relative overflow-hidden">
            <img
              src={image}
              alt={title}
              className="h-48 w-full object-cover transition-transform duration-500 hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          
          <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-xl font-semibold mb-3 text-primary-accent line-clamp-1">
              {title}
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6 text-sm line-clamp-4 flex-grow">
              {description}
            </p>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default ProjectCard;
