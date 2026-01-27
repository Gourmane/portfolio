import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'zoom-in';
  delay?: number; // in seconds
  duration?: number; // in seconds
  threshold?: number; // 0 to 1
  once?: boolean;
  priority?: boolean;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  className = '', 
  variant = 'fade-up', 
  delay = 0,
  duration = 0.8,
  threshold = 0.2,
  once = true,
  priority = false
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (priority) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 10); // Small timeout to ensure transition plays after mount
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (once) observer.disconnect();
      } else if (!once) {
        setIsVisible(false);
      }
    }, { threshold });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold, once, priority]);

  const getInitialStyle = () => {
    switch (variant) {
      case 'fade-up': return 'translate-y-12 opacity-0';
      case 'fade-in': return 'opacity-0';
      case 'slide-left': return '-translate-x-12 opacity-0';
      case 'slide-right': return 'translate-x-12 opacity-0';
      case 'zoom-in': return 'scale-95 opacity-0';
      default: return 'opacity-0';
    }
  };

  const getFinalStyle = () => {
    switch (variant) {
      case 'fade-up': return 'translate-y-0 opacity-100';
      case 'fade-in': return 'opacity-100';
      case 'slide-left': return 'translate-x-0 opacity-100';
      case 'slide-right': return 'translate-x-0 opacity-100';
      case 'zoom-in': return 'scale-100 opacity-100';
      default: return 'opacity-100';
    }
  };

  return (
    <div 
      ref={ref}
      className={`transform transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${className} ${isVisible ? getFinalStyle() : getInitialStyle()}`}
      style={{ 
        transitionDuration: `${duration}s`, 
        transitionDelay: `${delay}s`,
        willChange: 'transform, opacity' 
      }}
    >
      {children}
    </div>
  );
};