import React from 'react';

interface GuavaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export default function GuavaLogo({ className = '', size = 'md', showText = true }: GuavaLogoProps) {
  const sizes = {
    sm: { icon: 'h-4 w-auto', text: 'text-[10px]' },
    md: { icon: 'h-6 w-auto', text: 'text-[14px]' },
    lg: { icon: 'h-10 w-auto', text: 'text-[24px]' }
  };

  return (
    <div className={`flex items-center gap-2 group ${className}`}>
      <svg 
        viewBox="0 0 120 100" 
        className={sizes[size].icon}
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Main 'g' shape loop - Stylized orange */}
        <path 
          d="M60 50 C60 33 47 20 30 20 C13 20 0 33 0 50 C0 67 13 80 30 80 C47 80 60 67 60 50 Z" 
          stroke="#FFA500" 
          strokeWidth="10"
        />
        <path 
          d="M60 50 L60 80 C60 90 50 100 35 100" 
          stroke="#FFA500" 
          strokeWidth="10" 
          strokeLinecap="round"
        />
        {/* The Unified Green Dot */}
        <circle cx="55" cy="15" r="12" fill="#32CD32" />
      </svg>
      
      {showText && (
        <span className={`font-headline font-black tracking-[0.2em] text-[#32CD32] ${sizes[size].text}`}>
          GUAVA
        </span>
      )}
    </div>
  );
}
