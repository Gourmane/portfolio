import React from 'react';
import { Github, Linkedin, Twitter, Instagram, Mail } from 'lucide-react';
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
            href="mailto:contact@moskur.dev"
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-brand-orange text-brand-dark rounded-full font-bold text-lg tracking-tight hover:bg-brand-red transition-all duration-300 shadow-[0_0_30px_rgba(255,210,51,0.15)] hover:shadow-[0_0_50px_rgba(255,210,51,0.3)] transform hover:-translate-y-1"
          >
            <span>Start a conversation</span>
            <Mail size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </ScrollReveal>

        {/* Footer Bottom Layout */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">

          {/* Copyright */}
          <div className="text-brand-blue text-sm">
            &copy; {new Date().getFullYear()} Moskur. All rights reserved.
          </div>

          {/* Socials Grid */}
          <div className="flex items-center gap-8">
            <SocialLink href="https://linkedin.com" icon={<Linkedin size={20} />} label="LinkedIn" />
            <SocialLink href="https://github.com" icon={<Github size={20} />} label="GitHub" />
            <SocialLink href="https://twitter.com" icon={<Twitter size={20} />} label="Twitter" />
            <SocialLink href="https://instagram.com" icon={<Instagram size={20} />} label="Instagram" />
          </div>
        </div>

      </div>
    </footer>
  );
};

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