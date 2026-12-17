import React, { useState } from 'react';

interface BannerVisualProps {
  imageSrc?: string;
  alt: string;
  kind?: 'lifestyle' | 'laptop' | 'supermarket' | 'skincare' | 'gaming' | 'sports';
  className?: string;
}

export const BannerVisual: React.FC<BannerVisualProps> = ({
  imageSrc,
  alt,
  kind = 'lifestyle',
  className = 'w-full h-full object-cover',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageSrc && !imgError) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={className}
      />
    );
  }

  const palette: Record<NonNullable<BannerVisualProps['kind']>, string> = {
    lifestyle: 'from-[#282a3e] via-[#3d3f63] to-[#595b87]',
    laptop: 'from-[#1a1c22] via-[#2b303a] to-[#3f4654]',
    supermarket: 'from-[#004d3d] via-[#006954] to-[#00846b]',
    skincare: 'from-[#f4e8e6] via-[#ebd7d3] to-[#dec0bb]',
    gaming: 'from-[#1c1d28] via-[#2b2d42] to-[#41436e]',
    sports: 'from-[#24292e] via-[#363d44] to-[#4b5563]',
  };

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${palette[kind]} relative overflow-hidden`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 600 320"
        className="w-full h-full opacity-90"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="110" cy="70" r="95" fill="#ffffff" fillOpacity="0.06" />
        <circle cx="490" cy="250" r="130" fill="#ffffff" fillOpacity="0.08" />
        {kind === 'lifestyle' && (
          <g transform="translate(80, 48)">
            <rect x="0" y="30" width="160" height="160" rx="24" fill="#ffffff" fillOpacity="0.12" />
            <circle cx="80" cy="110" r="46" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="4" fill="none" />
            <path d="M54 118C68 100 94 100 108 118" stroke="#ffdad9" strokeWidth="5" strokeLinecap="round" fill="none" />
            <rect x="190" y="65" width="90" height="120" rx="18" fill="#ffffff" fillOpacity="0.1" />
          </g>
        )}
        {kind === 'laptop' && (
          <g transform="translate(65, 50)">
            <rect x="20" y="25" width="180" height="115" rx="12" fill="#ffffff" fillOpacity="0.12" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
            <rect x="0" y="144" width="220" height="12" rx="6" fill="#ffffff" fillOpacity="0.22" />
          </g>
        )}
        {kind === 'supermarket' && (
          <g transform="translate(65, 45)">
            <circle cx="85" cy="110" r="56" fill="#87f7d6" fillOpacity="0.2" />
            <circle cx="145" cy="125" r="40" fill="#ffffff" fillOpacity="0.16" />
            <rect x="45" y="75" width="75" height="90" rx="16" fill="#ffffff" fillOpacity="0.14" />
          </g>
        )}
        {kind === 'skincare' && (
          <g transform="translate(170, 35)">
            <rect x="30" y="48" width="54" height="120" rx="14" fill="#ffffff" fillOpacity="0.65" />
            <rect x="44" y="22" width="26" height="26" rx="6" fill="#ba042e" fillOpacity="0.7" />
            <rect x="108" y="80" width="70" height="88" rx="16" fill="#ffffff" fillOpacity="0.55" />
          </g>
        )}
        {kind === 'gaming' && (
          <g transform="translate(145, 55)">
            <rect x="20" y="45" width="170" height="96" rx="34" fill="#ffffff" fillOpacity="0.14" />
            <circle cx="65" cy="92" r="14" fill="#ffdad9" fillOpacity="0.4" />
            <circle cx="145" cy="92" r="14" fill="#cacbfe" fillOpacity="0.4" />
          </g>
        )}
        {kind === 'sports' && (
          <g transform="translate(150, 50)">
            <path d="M25 125C45 85 95 75 155 95L185 125H25Z" fill="#ffffff" fillOpacity="0.18" />
            <rect x="25" y="128" width="165" height="14" rx="7" fill="#ffffff" fillOpacity="0.3" />
          </g>
        )}
      </svg>
    </div>
  );
};
