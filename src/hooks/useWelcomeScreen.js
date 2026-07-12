import { useState, useEffect } from 'react';

const useWelcomeScreen = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [hasVisited, setHasVisited] = useState(false);

  useEffect(() => {
    // Check if user has visited before
    const visited = localStorage.getItem('portfolio-visited');
    if (visited) {
      setHasVisited(true);
      // Comment out the next line to always show welcome screen for testing
      // setShowWelcome(false);
    }
  }, []);

  const handleWelcomeComplete = () => {
    // Mark as visited in localStorage
    localStorage.setItem('portfolio-visited', 'true');
    setHasVisited(true);
    setShowWelcome(false);
  };

  const resetWelcomeScreen = () => {
    // Function to reset welcome screen (useful for testing or manual reset)
    localStorage.removeItem('portfolio-visited');
    setHasVisited(false);
    setShowWelcome(true);
  };

  return {
    showWelcome,
    hasVisited,
    handleWelcomeComplete,
    resetWelcomeScreen
  };
};

export default useWelcomeScreen;
