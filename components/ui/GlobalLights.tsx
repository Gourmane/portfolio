import React, { useEffect, useState } from 'react';

export const GlobalLights: React.FC = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 20,
                y: (e.clientY / window.innerHeight) * 20,
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Dynamic Lighting Layer with Parallax */}
            <div
                className="absolute inset-0 transition-transform duration-1000 ease-out"
                style={{ transform: `translate(${mousePosition.x * -1}px, ${mousePosition.y * -1}px)` }}
            >
                {/* Top Left Glow (A bit orange) */}
                <div className="absolute top-[-10%] left-[10%] w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-[120px] animate-pulse-slow" />

                {/* Center Right Glow (A bit white/ice) */}
                <div className="absolute top-[30%] right-[-10%] w-[1000px] h-[800px] bg-white/5 rounded-full blur-[120px]" />

                {/* Bottom Left Glow (A bit orange) */}
                <div className="absolute bottom-[20%] left-[-10%] w-[800px] h-[800px] bg-brand-orange/5 rounded-full blur-[120px]" />

                {/* Bottom Right Glow (A bit white) */}
                <div className="absolute bottom-[-10%] right-[10%] w-[1000px] h-[800px] bg-white/5 rounded-full blur-[120px]" />
            </div>

            <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
};
