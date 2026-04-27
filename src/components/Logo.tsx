import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  isScrolled?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', variant = 'dark', isScrolled = false }) => {
  const isLight = variant === 'light';
  const logoSrc = "/Icon-logo-final-transparent.png";

  return (
    <div className={`flex items-center gap-2.5 ${className} transition-all duration-300`}>
      <div className={`relative flex items-center transition-all duration-300 ${isScrolled ? 'h-7 md:h-8' : 'h-8 md:h-9'}`}>
        <img
          src={logoSrc}
          alt="AGERA Hausverwaltung"
          className="h-full w-auto object-contain"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = 'none';
          }}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-bold tracking-tight transition-all duration-300 ${isLight ? 'text-white' : 'text-[#1A2142]'} ${isScrolled ? 'text-base md:text-lg' : 'text-lg md:text-xl'}`}>AGERA</span>
        <span className={`font-medium uppercase tracking-[0.22em] opacity-70 mt-0.5 transition-all duration-300 ${isLight ? 'text-white' : 'text-[#1A2142]'} ${isScrolled ? 'text-[8px]' : 'text-[9px]'}`}>Hausverwaltung</span>
      </div>
    </div>
  );
};
