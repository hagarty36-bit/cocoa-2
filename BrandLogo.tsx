
import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'gold' | 'white' | 'dark';
}

const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', variant = 'gold' }) => {
  const colorClass = variant === 'gold' ? 'text-cocoa-gold' : variant === 'white' ? 'text-white' : 'text-cocoa-green';

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <h1 
        className={`text-3xl font-serif tracking-[0.45em] lowercase font-bold leading-none ${colorClass}`}
        style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400 }}
      >
        cocoa
      </h1>
    </div>
  );
};

export default BrandLogo;
