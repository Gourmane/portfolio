import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-brand-dark/90 backdrop-blur-md border-b border-white/10 py-2 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center z-50">
            <a href="#" className="group flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-surface flex items-center justify-center border border-white/10 group-hover:border-brand-orange transition-colors duration-300 shadow-[0_0_10px_rgba(0,0,0,0.2)] group-hover:shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.4)]">
                <span className="w-2.5 h-2.5 bg-brand-orange rounded-full shadow-[0_0_5px_var(--brand-primary)]"></span>
              </div>
              <span className="text-white font-bold text-lg tracking-wide group-hover:text-brand-orange transition-colors">
                MOSTAFA.
              </span>
            </a>
          </div>

          {/* Desktop Menu - Centered */}
          <div className="hidden md:flex items-center space-x-1 absolute left-1/2 transform -translate-x-1/2 p-1.5 bg-brand-surface/50 rounded-full border border-white/10 backdrop-blur-md shadow-lg shadow-black/50">
            {["Home", "About", "Skills", "Projects" , 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="px-6 py-2 text-sm font-medium text-brand-text hover:text-white hover:bg-white/5 rounded-full transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4 z-50">
            <div className="hidden md:block">
              <Button
                size="sm"
                variant="outline"
                className="!border-white/10 hover:!border-brand-orange hover:!text-brand-orange"
              >
                Contact Me
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-brand-orange p-2 transition-colors"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-brand-dark z-40 transform transition-transform duration-500 ease-in-out md:hidden flex flex-col items-center justify-center ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand-orange/10 blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 blur-[100px]"></div>
        </div>

        <div className="space-y-8 text-center relative z-10">
          {["Home", "About", "Projects"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block text-4xl font-light text-white hover:text-brand-orange transition-colors hover:scale-110 transform duration-300"
            >
              {item}
            </a>
          ))}
          <div className="pt-8">
            <Button
              onClick={() => setIsOpen(false)}
              variant="primary"
              size="lg"
            >
              Contact Me
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
