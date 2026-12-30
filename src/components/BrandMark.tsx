import React from 'react';

interface BrandMarkProps {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}

/**
 * Refined architectural geometric mark inspired by GNG Cartons'
 * signature triangular trefoil emblem (G · N · G).
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'h-9 w-9',
  strokeColor = 'currentColor',
  accentColor = '#765747',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 6C24.8 17 20.5 26 20.5 32.5C20.5 38.85 25.65 44 32 44C38.35 44 43.5 38.85 43.5 32.5C43.5 26 39.2 17 32 6Z"
      stroke={strokeColor}
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M10 46.5C22.5 46.5 32 42.5 37.5 37C41.8 32.7 41.8 25.7 37.5 21.4C33.2 17.1 26.2 17.1 21.9 21.4C17.2 26.1 14 35 10 46.5Z"
      stroke={accentColor}
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M54 46.5C41.5 46.5 32 42.5 26.5 37C22.2 32.7 22.2 25.7 26.5 21.4C30.8 17.1 37.8 17.1 42.1 21.4C46.8 26.1 50 35 54 46.5Z"
      stroke={strokeColor}
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <circle cx="32" cy="31" r="2.2" fill={accentColor} />
  </svg>
);
