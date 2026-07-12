import React from "react";
import { motion } from "framer-motion";

const SectionWrapper = ({ id, children }) => {
  return (
    <section id={id} className="relative min-h-screen flex flex-col items-center justify-center py-4 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="container mx-auto px-4"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
