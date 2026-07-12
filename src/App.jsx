import React from "react";
import { AnimatePresence } from "framer-motion";
import NavBar from "./components/NavBar";
import BackToTop from "./components/BackToTop";
import ParticlesBackground from "./components/ParticlesBackground";
import CursorGlow from "./components/CursorGlow";
import FloatingSocialIcons from "./components/FloatingSocialIcons";
import ThemeToggle from "./components/ThemeToggle";
import ResetWelcomeButton from "./components/ResetWelcomeButton";
import WelcomeScreen from "./pages/WelcomeScreen";
import useWelcomeScreen from "./hooks/useWelcomeScreen";
import Home from "./sections/Home";
import About from "./sections/About";
import Services from "./sections/Services";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";

const App = () => {
  const { showWelcome, handleWelcomeComplete, resetWelcomeScreen } = useWelcomeScreen();

  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome ? (
          <WelcomeScreen 
            key="welcome"
            onStart={handleWelcomeComplete} 
          />
        ) : (
          <div key="main">
            <ParticlesBackground />
            <CursorGlow />
            <FloatingSocialIcons />
            <ThemeToggle />
            <ResetWelcomeButton onReset={resetWelcomeScreen} />
            <NavBar />
            <main className="pt-16">
              <Home />
              <About />
              <Services />
              <Projects />
              <Skills />
              <Contact />
            </main>
            <BackToTop />
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
