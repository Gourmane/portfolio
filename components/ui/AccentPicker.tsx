import React, { useState, useRef } from 'react';

export const AccentPicker: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : '255, 210, 51';
  };

  const hslToHex = (h: number, s: number, l: number) => {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const updateColor = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY) - rect.top;
    
    const clampedX = Math.max(0, Math.min(x, rect.width));
    const clampedY = Math.max(0, Math.min(y, rect.height));
    
    const h = Math.round((clampedX / rect.width) * 360);
    const s = 90; // Fixed high saturation
    const l = 60; // Fixed lightness for primary
    
    const primaryHex = hslToHex(h, s, l);
    const secondaryHex = hslToHex(h, s, l - 10); // Darker version for gradients/hovers
    const rgbValues = hexToRgb(primaryHex);

    document.documentElement.style.setProperty('--brand-primary', primaryHex);
    document.documentElement.style.setProperty('--brand-secondary', secondaryHex);
    document.documentElement.style.setProperty('--brand-primary-rgb', rgbValues);
  };

  const resetColors = () => {
    document.documentElement.style.setProperty('--brand-primary', '#FFD233');
    document.documentElement.style.setProperty('--brand-secondary', '#E6BC2D');
    document.documentElement.style.setProperty('--brand-primary-rgb', '255, 210, 51');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-3 pointer-events-none">
      {isOpen && (
        <div 
          className="w-56 rounded-2xl border border-white/10 bg-brand-surface/90 backdrop-blur-xl p-4 shadow-2xl animate-fade-up pointer-events-auto"
          onMouseMove={(e) => e.buttons === 1 && updateColor(e)}
          onMouseDown={updateColor}
        >
          <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3 flex justify-between items-center">
            <span>Interface Accent</span>
            <div className="flex gap-1.5 items-center">
               <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse shadow-[0_0_8px_rgba(var(--brand-primary-rgb),0.5)]"></span>
               <span className="text-brand-orange">Dynamic</span>
            </div>
          </div>
          
          <div 
            ref={containerRef}
            className="w-full h-32 rounded-xl cursor-crosshair relative overflow-hidden active:scale-[0.98] transition-transform duration-200 shadow-inner"
            style={{
              background: 'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
            <div className="absolute inset-0 border border-white/10 rounded-xl" />
          </div>
          
          <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/5">
             <p className="text-[10px] text-white/50 leading-relaxed italic text-center">
                "Drag to transform the entire atmosphere of your portfolio instantly."
             </p>
          </div>
          
          <button 
            onClick={resetColors}
            className="mt-3 w-full py-2 text-[10px] text-white/30 hover:text-brand-orange transition-colors uppercase tracking-[0.2em] font-bold"
          >
            Reset to classic
          </button>
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full border border-white/10 flex items-center justify-center transition-all duration-500 shadow-2xl pointer-events-auto group relative overflow-hidden ${
          isOpen ? 'bg-brand-orange text-brand-dark rotate-[135deg]' : 'bg-brand-surface/80 text-white backdrop-blur-md hover:border-brand-orange/50 hover:scale-110'
        }`}
      >
        <div className="absolute inset-0 bg-brand-orange/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="relative z-10">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange rounded-full flex items-center justify-center text-[11px] text-brand-dark font-black animate-bounce shadow-[0_0_15px_rgba(var(--brand-primary-rgb),0.5)]">
            !
          </span>
        )}
      </button>
    </div>
  );
};
