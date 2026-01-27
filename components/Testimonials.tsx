import React from 'react';
import { Quote } from 'lucide-react';
import { ScrollReveal } from './ui/ScrollReveal';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">

        <ScrollReveal variant="fade-up" className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4 leading-none uppercase">
            Client <span className="text-brand-orange">Feedback</span>
          </h2>
          <div className="h-1 w-20 bg-brand-orange/50 mx-auto rounded-full" />
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={0.2}>
          <div className="relative bg-brand-surface/40 backdrop-blur-xl border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-2xl overflow-hidden group">
            {/* Quote Icon */}
            <div className="absolute top-10 left-10 text-brand-orange opacity-20 group-hover:opacity-40 transition-opacity duration-500">
              <Quote size={80} />
            </div>

            <div className="relative z-10">
              <p className="text-2xl md:text-4xl text-white font-light italic leading-relaxed mb-12 text-center md:text-left">
                "Working with Moskur was an absolute pleasure. Their attention to detail and commitment to delivering exceptional web solutions is truly commendable."
              </p>

              <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-10 border-t border-white/5">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-orange shadow-[0_0_20px_rgba(255,210,51,0.3)]">
                    <img src="https://i.pravatar.cc/150?img=11" alt="Author" className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-xl font-bold text-white">Foysal Khan</h4>
                    <p className="text-brand-text text-sm tracking-widest uppercase">CEO at Tech Daga Design</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`w-12 h-12 rounded-full overflow-hidden border ${i === 1 ? 'border-brand-orange bg-brand-orange/10' : 'border-white/10 opacity-40 grayscale hover:opacity-100 hover:grayscale-0'} transition-all cursor-pointer`}>
                      <img src={`https://i.pravatar.cc/150?img=${i + 12}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Background Accent */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-orange/10 transition-colors duration-1000"></div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

