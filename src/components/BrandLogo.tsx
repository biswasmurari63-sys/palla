import React from 'react';

interface BrandLogoProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  theme = 'dark',
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const textColor = theme === 'dark' ? '#111111' : '#FFFFFF';
  const widthMap = {
    sm: 112,
    md: 132,
    lg: 168,
  };
  const w = widthMap[size];
  const h = showTagline ? Math.round(w * 0.56) : Math.round(w * 0.42);

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        width={w}
        height={h}
        viewBox={showTagline ? '0 0 220 120' : '0 0 220 92'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="PA'LA PACA"
        role="img"
      >
        {/* Top line: PA'LA */}
        <text
          x="110"
          y="33"
          textAnchor="middle"
          fill={textColor}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="33"
          letterSpacing="3"
        >
          PA&apos;LA
        </text>

        {/* Bottom line left: PA */}
        <text
          x="16"
          y="80"
          fill={textColor}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="44"
          letterSpacing="2"
        >
          PA
        </text>

        {/* Clothes Hanger C icon in purple & neon green */}
        {/* Purple hook */}
        <path
          d="M126 52C126 46.8 130.5 43.5 135.5 44.5C139.5 45.3 141.5 49 139.8 52.8C138.4 55.8 134 57.5 134 61"
          stroke="#A855F7"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Purple left shoulder & Neon green right/bottom bar of hanger */}
        <path
          d="M134 61L104 75.5C101.2 76.8 102.1 80.5 105.2 80.5H136"
          stroke="#A855F7"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M134 61L163 75.5C165.8 76.8 164.9 80.5 161.8 80.5H122"
          stroke="#84CC16"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bottom line right: A */}
        <text
          x="168"
          y="80"
          fill={textColor}
          fontFamily="'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="44"
        >
          A
        </text>

        {showTagline && (
          <g>
            <line
              x1="14"
              y1="106"
              x2="38"
              y2="106"
              stroke={theme === 'dark' ? '#555555' : '#A3A3A3'}
              strokeWidth="1.2"
            />
            <text
              x="110"
              y="110"
              textAnchor="middle"
              fill={theme === 'dark' ? '#333333' : '#D4D4D4'}
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="600"
              fontSize="10.5"
              letterSpacing="2.4"
            >
              WEAR THE DIFFERENCE
            </text>
            <line
              x1="182"
              y1="106"
              x2="206"
              y2="106"
              stroke={theme === 'dark' ? '#555555' : '#A3A3A3'}
              strokeWidth="1.2"
            />
          </g>
        )}
      </svg>
    </div>
  );
};
