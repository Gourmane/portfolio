import React from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { ScrollReveal } from './ui/ScrollReveal';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="relative pt-32 pb-12 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center text-center">

        {/* Contact CTA */}
        <ScrollReveal variant="fade-up" className="max-w-3xl mb-24">
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
            Let's build <br />
            <span className="text-transparent bg-clip-text bg-orange-gradient">something great.</span>
          </h2>
          <p className="text-lg text-brand-text mb-12 max-w-xl mx-auto leading-relaxed">
            Have a project in mind? Let's turn your ideas into digital reality.
            I'm currently available for freelance work and collaborations.
          </p>

          <a
            href="mailto:mh.gourmane@gmail.com"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-brand-orange text-brand-dark rounded-full font-bold text-lg tracking-tight hover:bg-brand-red transition-all duration-300 shadow-[0_0_30px_rgba(var(--brand-primary-rgb),0.15)] hover:shadow-[0_0_50px_rgba(var(--brand-primary-rgb),0.3)] transform hover:-translate-y-1"
          >
            <span>Start a conversation</span>
            <Mail size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </ScrollReveal>

        {/* Footer Bottom Layout */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">

          {/* Copyright */}
          <div className="text-brand-blue text-sm">
            &copy; {new Date().getFullYear()} Mostafa. All rights reserved.
          </div>

          {/* Socials Grid */}
          <div className="flex items-center gap-8">
            <SocialLink href="https://www.linkedin.com/in/mostafa-gourmane-a8a701395/" icon={<Linkedin size={20} />} label="LinkedIn" />
            <SocialLink href="https://github.com/Gourmane" icon={<Github size={20} />} label="GitHub" />
            <SocialLink href="https://x.com/staykamyg" icon={<XLogo className="w-5 h-5" />} label="X" />
            <SocialLink href="https://www.instagram.com/mostafa_gourmane/" icon={<Instagram size={20} />} label="Instagram" />
          </div>
        </div>

      </div>
    </footer>
  );
};

const XLogo = ({ className = '' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="currentColor"
  >
    <path d="M18.244 2H21l-6.8 7.767L22 22h-6.29l-4.626-6.66L4.8 22H2l7.31-8.35L2.1 2h6.39l4.18 6.04L18.244 2Zm-1.1 18h1.73L8.77 4H7.01l10.134 16Z" />
  </svg>
);

const SocialLink = ({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-brand-blue hover:text-brand-orange transition-colors p-2 hover:bg-white/5 rounded-full"
    aria-label={label}
  >
    {icon}
  </a>
);
