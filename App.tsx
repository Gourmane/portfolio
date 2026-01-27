import React, { Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Accomplishments } from './components/Accomplishments';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ThreeBackground } from './components/ui/ThreeBackground';
import { GlobalLights } from './components/ui/GlobalLights';

const App: React.FC = () => {
  return (
    <div className="bg-brand-dark text-white font-sans selection:bg-brand-orange selection:text-black relative min-h-screen">
      {/* Global Background Layer */}
      <GlobalLights />
      <Suspense fallback={null}>
        <ThreeBackground />
      </Suspense>

      {/* Static Noise Overlay for Texture */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none z-10 mix-blend-overlay"></div>

      <div className="relative z-20">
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
  );
};

export default App;
