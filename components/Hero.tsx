import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Download } from 'lucide-react';
import { Button } from './ui/Button';
import { ScrollReveal } from './ui/ScrollReveal';

export const Hero: React.FC = () => {
  const [taglineIndex, setTaglineIndex] = useState(0);

  const taglines = [
    "Building Ideas into Digital Experiences",
    "Code, Create, Solve",
    "From Concept to Code",
    "Crafting Clean & Scalable Web Solutions",
    "Where Creativity Meets Code"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 selection:bg-brand-orange selection:text-black">

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">

        <ScrollReveal variant="fade-up" delay={0} priority>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-brand-surface/50 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(0,0,0,0.2)] hover:border-brand-orange/50 transition-colors duration-300">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse shadow-[0_0_10px_rgba(var(--brand-primary-rgb),0.5)]"></span>
            <span className="text-xs font-semibold text-brand-ice tracking-widest uppercase">Available for work</span>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={0.1} priority>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-white tracking-tighter leading-[1.1] mb-8 drop-shadow-2xl">
            Turning ideas <br />
            into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-[#FFFFFF] to-brand-orange bg-[200%_auto] animate-shine">digital reality.</span>
          </h1>
        </ScrollReveal>

        <style>{`
          @keyframes shine {
            to {
              background-position: 200% center;
            }
          }
          .animate-shine {
            animation: shine 4s linear infinite;
          }
          @keyframes slideUpFade {
            0% { opacity: 0; transform: translateY(15px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-tagline {
            animation: slideUpFade 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          }
        `}</style>

        <ScrollReveal variant="fade-up" delay={0.2} priority>
          <div className="h-10 sm:h-12 mb-6 relative flex items-center justify-center overflow-hidden">
            <p
              key={taglineIndex}
              className="text-2xl sm:text-3xl font-bold text-white tracking-tight animate-tagline absolute w-full"
            >
              {taglines[taglineIndex]}
            </p>
          </div>

          <p className="text-brand-text text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-light">
            I build accessible, pixel-perfect, and performant web experiences.
            Specialized in React, Node.js, and modern UI engineering.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={0.3} priority>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#projects">
              <Button variant="primary" className="min-w-[180px] h-14 rounded-full text-lg" icon={<ArrowRight size={20} />}>
                View Work
              </Button>
            </a>
            <a href="/resume.pdf" target="_blank">
              <Button variant="outline" className="min-w-[180px] h-14 rounded-full border-white/10 hover:bg-white/5 text-brand-ice" icon={<Download size={20} />}>
                Download CV
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Decorative Sparkles with cinematic colors */}
      <div className="absolute bottom-20 right-20 text-white/5 pointer-events-none animate-pulse">
        <Sparkles size={100} strokeWidth={0.5} />
      </div>
      <div className="absolute top-40 left-10 text-brand-orange/10 pointer-events-none rotate-45">
        <Sparkles size={50} strokeWidth={1} />
      </div>

    </section>
  );
};
