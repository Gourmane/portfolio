import React from 'react';
import { Award, Zap, BookOpen } from 'lucide-react';
import { ScrollReveal } from './ui/ScrollReveal';

export const Accomplishments: React.FC = () => {
  return (
    <section id="accomplishments" className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <ScrollReveal variant="fade-up" className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter leading-none mb-6">
            Key <span className="text-brand-orange">Milestones</span>
          </h2>
          <div className="h-1.5 w-20 bg-brand-orange/50 mx-auto rounded-full" />
        </ScrollReveal>

        <div className="space-y-12">
          {/* Milestone 1 */}
          <ScrollReveal variant="slide-right">
            <div className="group relative bg-brand-surface/40 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-brand-orange/30 transition-all duration-500">
              <div className="flex gap-6 items-start">
                <div className="bg-brand-orange/10 p-4 rounded-2xl text-brand-orange group-hover:scale-110 transition-transform duration-500">
                  <Award size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">Innovative Dev Award</h3>
                  <p className="text-brand-text leading-relaxed">
                    Recognized with the "Innovative Dev Award" for an interactive website at the Dev Conference Sylhet 2022.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Milestone 2 */}
          <ScrollReveal variant="slide-left" delay={0.2}>
            <div className="group relative bg-brand-surface/40 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-brand-orange/30 transition-all duration-500 ml-0 md:ml-12">
              <div className="flex gap-6 items-start">
                <div className="bg-white/5 p-4 rounded-2xl text-brand-blue group-hover:scale-110 transition-transform duration-500">
                  <Zap size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">Performance Optimization</h3>
                  <p className="text-brand-text leading-relaxed">
                    Contributed to Web Design GDN by optimizing website performance, resulting in a 30% decrease in page load times.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Milestone 3 */}
          <ScrollReveal variant="slide-right" delay={0.4}>
            <div className="group relative bg-brand-surface/40 backdrop-blur-md border border-white/5 p-8 rounded-3xl hover:border-brand-orange/30 transition-all duration-500">
              <div className="flex gap-6 items-start">
                <div className="bg-white/5 p-4 rounded-2xl text-brand-text group-hover:scale-110 transition-transform duration-500">
                  <BookOpen size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-brand-orange transition-colors">Published Content</h3>
                  <p className="text-brand-text leading-relaxed">
                    Published a guest article on Medium discussing the importance of responsive design in modern web development.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

