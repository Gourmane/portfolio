import React from 'react';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { Project } from '../types';
import { ScrollReveal } from './ui/ScrollReveal';
import { TiltCard } from './ui/TiltCard';

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Full Stack",
    tags: ["React", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
  },
  {
    id: 2,
    title: "Modern Portfolio",
    category: "Design",
    tags: ["Astro", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: 3,
    title: "SaaS Dashboard",
    category: "Product",
    tags: ["Next.js", "TypeScript"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-4 sm:px-6 lg:px-8 relative z-20">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <ScrollReveal variant="fade-up" className="mb-20 flex flex-col items-center text-center">
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-6 leading-none">
            Selected <span className="text-brand-orange">Works</span>
          </h2>
          <p className="text-lg text-brand-text max-w-lg mb-8 mx-auto">
            A collection of projects where I've blended technical precision with innovative design thinking to solve complex problems.
          </p>
          <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden mx-auto">
            <div className="h-full w-12 bg-brand-orange/80 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} variant="fade-up" delay={index * 0.1}>
              <TiltCard className="group h-full rounded-[2.5rem] bg-brand-surface/40 backdrop-blur-xl border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-brand-orange/30 transition-all duration-500">

                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-secondary">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-surface via-transparent to-transparent opacity-80" />

                  {/* Floating Action Buttons */}
                  <div className="absolute top-6 right-6 flex gap-3">
                    <div className="translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                      <div className="bg-white/10 backdrop-blur-md text-white p-3 rounded-full hover:bg-brand-orange hover:text-brand-dark transition-all cursor-pointer border border-white/10">
                        <Github size={20} />
                      </div>
                    </div>
                    <div className="translate-y-[-10px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="bg-brand-orange text-brand-dark p-3 rounded-full shadow-[0_0_20px_rgba(var(--brand-primary-rgb),0.4)] hover:scale-110 transition-transform cursor-pointer">
                        <ArrowUpRight size={24} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-10 relative">
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-brand-orange/10 text-brand-orange text-[10px] font-black tracking-[0.2em] uppercase rounded-full border border-brand-orange/20">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-brand-orange transition-colors duration-300">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-2.5">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-white/5 text-brand-text text-xs font-semibold rounded-xl border border-white/5 group-hover:border-brand-orange/10 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Decorative element */}
                  <div className="absolute bottom-0 right-0 p-6 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                    <ExternalLink size={100} className="text-white" />
                  </div>
                </div>

              </TiltCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
