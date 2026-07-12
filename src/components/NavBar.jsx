import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  const LinkItem = ({ name, href }) => (
    <a
      href={href}
      className="px-3 py-2 rounded hover:text-primary-accent transition-colors"
      onClick={() => setOpen(false)}
    >
      {name}
    </a>
  );

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary/80 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#home" className="text-xl font-bold text-primary-accent">
          MyPortfolio
        </a>

        {/* Desktop */}
        <div className="hidden md:flex gap-6 text-sm uppercase tracking-wide">
          {links.map((link) => (
            <LinkItem key={link.name} {...link} />
          ))}
        </div>

        {/* Mobile */}
        <button
          className="md:hidden text-2xl"
          aria-label="Toggle Menu"
          onClick={toggleMenu}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobileNav"
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden bg-primary border-t border-gray-700 overflow-hidden"
          >
            <div className="flex flex-col items-center py-4 space-y-4">
              {links.map((link) => (
                <LinkItem key={link.name} {...link} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default NavBar;
