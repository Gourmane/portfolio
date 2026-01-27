import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  size = 'md',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-full tracking-tight relative overflow-hidden";
  
  const variants = {
    primary: "bg-[#FFD233] text-[#0B0B0B] hover:bg-[#E6BC2D] hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,210,51,0.2)]",
    secondary: "bg-brand-surface border border-white/10 text-white hover:bg-white/5 hover:border-[#FFD233]/50 hover:shadow-[0_0_15px_rgba(255,210,51,0.1)]",
    outline: "border border-white/10 text-white hover:bg-[#FFD233]/10 hover:border-[#FFD233] hover:text-[#FFD233] hover:shadow-[0_0_15px_rgba(255,210,51,0.1)]",
    ghost: "bg-transparent text-current hover:bg-white/5 hover:text-[#FFD233]",
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-base",
    lg: "px-9 py-4 text-lg",
    icon: "p-3",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center">
        {children}
        {icon && <span className="ml-2 group-hover:translate-x-1 transition-transform">{icon}</span>}
      </span>
      {/* Subtle shine effect */}
      {variant === 'primary' && <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>}
    </button>
  );
};