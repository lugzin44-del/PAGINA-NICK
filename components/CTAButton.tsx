
import React from 'react';

interface CTAButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export const CTAButton: React.FC<CTAButtonProps> = ({ children, href = "#pricing", className = '' }) => {
  return (
    <a
      href={href}
      className={`block w-full max-w-md mx-auto text-center font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg shadow-lg p-4 text-xl md:text-2xl transition-transform transform hover:scale-105 ${className}`}
    >
      {children}
    </a>
  );
};
