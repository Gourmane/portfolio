import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onLoadingComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';

    const duration = 1500; // 1.5 seconds
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsExiting(true);
            onLoadingComplete();
            setTimeout(() => {
              setIsRemoved(true);
              document.body.style.overflow = '';
            }, 800); // Wait for slide animation
          }, 300);
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, interval);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = '';
    };
  }, [onLoadingComplete]);

  if (isRemoved) return null;

  return (
    <div 
      className={`fixed inset-0 z-[999] bg-brand-dark flex flex-col items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isExiting ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Background Decorative Element */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Logo or Icon */}
        <div className="mb-12 relative">
          <div className="w-16 h-16 rounded-full border-2 border-white/5 flex items-center justify-center relative">
            <div 
               className="absolute inset-0 rounded-full border-2 border-t-brand-orange border-r-transparent border-b-transparent border-l-transparent animate-spin"
               style={{ animationDuration: '1s' }}
            />
            <span className="text-brand-orange font-black text-xl">M</span>
          </div>
        </div>

        {/* Percentage Counter */}
        <div className="overflow-hidden h-24 flex items-center justify-center">
          <span className="text-7xl md:text-9xl font-black text-white tracking-tighter tabular-nums">
            {Math.round(progress)}
            <span className="text-brand-orange ml-2">%</span>
          </span>
        </div>

        {/* Loading Bar */}
        <div className="mt-8 w-64 h-[1px] bg-white/10 relative overflow-hidden">
          <div 
            className="absolute inset-0 bg-brand-orange transition-transform duration-100 ease-out origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Subtitle */}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex gap-1">
             <span className="w-1 h-1 rounded-full bg-brand-orange animate-pulse" style={{ animationDelay: '0s' }}></span>
             <span className="w-1 h-1 rounded-full bg-brand-orange animate-pulse" style={{ animationDelay: '0.2s' }}></span>
             <span className="w-1 h-1 rounded-full bg-brand-orange animate-pulse" style={{ animationDelay: '0.4s' }}></span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-white/40">
            Initializing Experience
          </span>
        </div>
      </div>

      {/* Footer Text */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <p className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-medium whitespace-nowrap">
          Mostafa Gourmane &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
};
