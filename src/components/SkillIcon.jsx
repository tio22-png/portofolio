import React from "react";
import { motion } from "framer-motion";

const SkillIcon = ({ icon: Icon, name }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="flex flex-col items-center space-y-2"
    >
      <div className="text-4xl text-primary-accent">
        <Icon />
      </div>
      <p className="text-sm text-gray-300">{name}</p>
    </motion.div>
  );
};

export default SkillIcon;
