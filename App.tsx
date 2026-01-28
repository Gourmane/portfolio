import React, { Suspense, useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { ThreeBackground } from './components/ui/ThreeBackground';
import { GlobalLights } from './components/ui/GlobalLights';
import { AccentPicker } from './components/ui/AccentPicker';
import { Preloader } from './components/ui/Preloader';

const App: React.FC = () => {
  const [contentKey, setContentKey] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadingComplete = useCallback(() => {
    // Trigger content animations once loading is done
    setIsLoaded(true);
    setContentKey(prev => prev + 1);
  }, []);

  return (
    <div className="bg-brand-dark text-white font-sans selection:bg-brand-orange selection:text-black relative min-h-screen">
      {/* Cinematic Preloader */}
      <Preloader onLoadingComplete={handleLoadingComplete} />

      {/* Global Background Layer */}
      <GlobalLights />
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      {/* Static Noise Overlay for Texture */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none z-10 mix-blend-overlay"></div>

      {/* Content Layer - Only visible/animating once loaded */}
      <div className={`relative z-20 ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}>
        <div key={contentKey}>
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
          </main>
          <Footer />
        </div>
      </div>

      {/* Dynamic Accent Color Picker */}
      <AccentPicker />
    </div>
  );
};

export default App;
