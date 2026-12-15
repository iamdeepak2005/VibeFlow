import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', size = 'md' }) => {
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg md:text-xl';
  const ringSize =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-[22px] h-[22px]';

  return (
    <span className={`inline-flex items-center gap-1.5 select-none ${className}`}>
      <span
        className={`font-display font-black tracking-[0.14em] text-white uppercase inline-flex items-center ${textSize}`}
      >
        <span>VIBE FL</span>
        <span className={`relative inline-flex items-center justify-center mx-[1px] ${ringSize}`}>
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-full h-full"
            aria-hidden="true"
          >
            <ellipse
              cx="16"
              cy="16"
              rx="13"
              ry="9.5"
              transform="rotate(-18 16 16)"
              stroke="#5EEAD4"
              strokeOpacity="0.45"
              strokeWidth="1.8"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="9.5"
              ry="7"
              transform="rotate(-18 16 16)"
              stroke="#67E8F9"
              strokeOpacity="0.75"
              strokeWidth="2"
            />
            <circle cx="16" cy="16" r="4.5" stroke="#FFFFFF" strokeWidth="2.2" />
          </svg>
        </span>
        <span>W</span>
      </span>
    </span>
  );
};
