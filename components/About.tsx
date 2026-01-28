import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { ScrollReveal } from './ui/ScrollReveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <ScrollReveal variant="fade-up" className="flex flex-col items-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none mb-6">
            About <span className="text-brand-orange">Me</span>
          </h2>
          <div className="h-1.5 w-20 bg-brand-orange/50 mx-auto rounded-full" />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image Column */}
          <div className="relative">
            <ScrollReveal variant="slide-right" delay={0.2} className="relative mx-auto lg:mx-0 max-w-sm lg:max-w-md w-full z-10">
              <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl border border-white/10 bg-brand-surface group">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 opacity-90 hover:opacity-100 filter contrast-110 saturate-0 hover:saturate-100"
                />
                {/* Cinematic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/80 via-transparent to-brand-orange/10 mix-blend-overlay pointer-events-none"></div>
              </div>

              {/* Experience Badge */}
              <ScrollReveal variant="zoom-in" delay={0.5} className="absolute -bottom-8 -right-4 md:-bottom-10 md:-right-10 w-32 h-32 md:w-40 md:h-40 z-20">
                {/* Badge Background */}
                <div className="absolute inset-0 bg-brand-surface rounded-full border-[2px] border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center overflow-hidden group cursor-default">

                  {/* Inner Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>

                  {/* Content */}
                  <div className="relative z-10 text-center flex flex-col items-center justify-center h-full w-full">
                    <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-orange-gradient leading-none mb-1 group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">1+</span>
                    <span className="text-[9px] md:text-[10px] font-bold text-brand-blue tracking-[0.2em] uppercase group-hover:text-brand-orange transition-colors">Years Exp</span>
                  </div>
                </div>

                {/* Ambient Glow behind badge */}
                <div className="absolute inset-4 bg-brand-orange/20 blur-2xl -z-10 rounded-full"></div>
              </ScrollReveal>
            </ScrollReveal>

          </div>

          {/* Text Column */}
          <ScrollReveal variant="slide-left" delay={0.4} className="text-lg md:text-2xl leading-relaxed text-brand-text font-light space-y-8">
            <p>
              I'm a junior {' '}
              <span className="inline-block px-3 py-1 mx-1 rounded-lg bg-white/5 text-white border border-white/10 font-semibold transform -rotate-1 shadow-[0_0_15px_rgba(0,0,0,0.1)] whitespace-nowrap hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                Full-Stack Developer
              </span>
              {' '} in training at OFPPT, driven by curiosity and a passion for building things on the web.
            </p>

            <p>
              From designing responsive interfaces to developing back-end logic, I enjoy turning ideas into {' '}
              <span className="inline-block px-3 py-1 mx-1 rounded-lg bg-brand-orange/10 text-brand-orange border border-brand-orange/30 font-semibold transform rotate-1 shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.1)] whitespace-nowrap hover:bg-brand-orange/20 hover:border-brand-orange/50 transition-all cursor-default">
                functional applications
              </span>.
            </p>

            <p>
              When I'm not coding, you'll probably find me playing football or editing videos -- both help fuel my creativity and team spirit.
            </p>

            <div className="pt-8">
              <a href="#contact">
                <Button
                  className="!px-8 !py-4"
                  variant="primary"
                  icon={<ArrowRight size={20} />}
                >
                  Get in touch
                </Button>
              </a>
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};
