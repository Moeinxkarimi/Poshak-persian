import React, { useState } from 'react';
import type { Product } from '../data/catalog';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({ product, className = 'w-full h-48' }) => {
  const [imgError, setImgError] = useState(false);

  if (product.imageSrc && !imgError) {
    return (
      <div className={`relative overflow-hidden rounded-lg bg-surface-container-low ${className}`}>
        <img
          src={product.imageSrc}
          alt={product.alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-gradient-to-br from-[#f6f6f8] via-[#ffffff] to-[#ededf0] border border-outline-variant/20 flex items-center justify-center p-3 ${className}`}
      role="img"
      aria-label={product.alt}
    >
      {product.visualKind === 'laptop' && <LaptopStudioSvg />}
      {product.visualKind === 'vacuum' && <VacuumStudioSvg />}
      {product.visualKind === 'airfryer' && <AirFryerStudioSvg />}
      {product.visualKind === 'sneaker' && <SneakerStudioSvg />}
      {!product.visualKind && (
        <div className="flex flex-col items-center justify-center text-on-surface-variant gap-1">
          <span className="material-symbols-outlined text-3xl text-primary/70">inventory_2</span>
          <span className="text-xs font-medium text-center line-clamp-1">{product.brand}</span>
        </div>
      )}
    </div>
  );
};

function LaptopStudioSvg() {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="macLid" x1="40" y1="20" x2="200" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d8dce2" />
          <stop offset="100%" stopColor="#b2b8c2" />
        </linearGradient>
        <linearGradient id="macScreen" x1="52" y1="28" x2="188" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1b2436" />
          <stop offset="55%" stopColor="#2e4061" />
          <stop offset="100%" stopColor="#595b87" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="136" rx="88" ry="10" fill="#000000" fillOpacity="0.08" />
      <rect x="44" y="22" width="152" height="94" rx="8" fill="#1e2229" stroke="url(#macLid)" strokeWidth="3" />
      <rect x="51" y="29" width="138" height="80" rx="4" fill="url(#macScreen)" />
      <path d="M51 86C84 62 128 54 189 72V109H51V86Z" fill="#ba042e" fillOpacity="0.28" />
      <path d="M51 94C92 78 140 72 189 88V109H51V94Z" fill="#87f7d6" fillOpacity="0.16" />
      <circle cx="120" cy="25.5" r="1.6" fill="#64748b" />
      <path d="M24 118H216L208 131C206.5 133.2 204 134 201 134H39C36 134 33.5 133.2 32 131L24 118Z" fill="#cfd5dd" />
      <rect x="24" y="116" width="192" height="4" rx="2" fill="#e5e8ec" />
      <rect x="102" y="117" width="36" height="3" rx="1.5" fill="#9ea6b2" />
    </svg>
  );
}

function VacuumStudioSvg() {
  return (
    <svg viewBox="0 0 220 160" className="w-full h-full max-h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="vacBody" x1="55" y1="32" x2="165" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e8eaee" />
          <stop offset="100%" stopColor="#cfd4dc" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="134" rx="68" ry="12" fill="#000000" fillOpacity="0.1" />
      <ellipse cx="110" cy="90" rx="62" ry="44" fill="#cfd4dc" />
      <ellipse cx="110" cy="83" rx="62" ry="44" fill="url(#vacBody)" stroke="#d5d9e0" strokeWidth="1.5" />
      <ellipse cx="110" cy="83" rx="54" ry="37" fill="none" stroke="#e5e7eb" strokeWidth="1" />
      <ellipse cx="110" cy="79" rx="20" ry="14" fill="#e2e5ea" stroke="#c3c8d1" strokeWidth="1.5" />
      <ellipse cx="110" cy="76" rx="16" ry="11" fill="#ffffff" />
      <circle cx="110" cy="76" r="4" fill="#ba042e" fillOpacity="0.85" />
      <rect x="106" y="106" width="8" height="3" rx="1.5" fill="#6b7280" />
      <circle cx="144" cy="95" r="2.5" fill="#006954" />
    </svg>
  );
}

function AirFryerStudioSvg() {
  return (
    <svg viewBox="0 0 220 160" className="w-full h-full max-h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fryerBody" x1="65" y1="20" x2="155" y2="135" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#353941" />
          <stop offset="60%" stopColor="#1d2025" />
          <stop offset="100%" stopColor="#121417" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="140" rx="56" ry="9" fill="#000000" fillOpacity="0.12" />
      <rect x="64" y="22" width="92" height="114" rx="22" fill="url(#fryerBody)" />
      <ellipse cx="110" cy="28" rx="40" ry="8" fill="#464b54" />
      <rect x="82" y="39" width="56" height="22" rx="6" fill="#0f1114" stroke="#474d57" strokeWidth="1" />
      <text x="110" y="54" textAnchor="middle" fill="#ffdad9" fontSize="11" fontWeight="700" fontFamily="sans-serif">
        200°C
      </text>
      <path d="M68 80H152V118C152 128 144 134 134 134H86C76 134 68 128 68 118V80Z" fill="#262930" stroke="#474c56" strokeWidth="1.2" />
      <rect x="103" y="88" width="14" height="32" rx="7" fill="#c5cad2" />
      <rect x="106" y="92" width="8" height="24" rx="4" fill="#181a1e" />
      <rect x="92" y="74" width="36" height="3" rx="1.5" fill="#9ca3af" />
    </svg>
  );
}

function SneakerStudioSvg() {
  return (
    <svg viewBox="0 0 240 160" className="w-full h-full max-h-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="shoeUpper" x1="40" y1="45" x2="195" y2="115" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2e3239" />
          <stop offset="100%" stopColor="#181a1e" />
        </linearGradient>
      </defs>
      <ellipse cx="122" cy="134" rx="82" ry="10" fill="#000000" fillOpacity="0.1" />
      <path
        d="M44 108C44 92 52 72 64 56L84 68C96 76 112 72 124 54L142 64C158 78 188 86 198 100C202 106 202 114 196 118H52C46 118 44 114 44 108Z"
        fill="url(#shoeUpper)"
      />
      <path
        d="M42 114H202C204 121 198 128 186 128H56C44 128 40 122 42 114Z"
        fill="#ffffff"
        stroke="#d4d7dd"
        strokeWidth="1.5"
      />
      <path d="M52 125H192" stroke="#ba042e" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M96 96C116 98 144 88 164 78C152 94 128 106 98 105C92 104 91 96 96 96Z"
        fill="#ffffff"
      />
      <path d="M112 62L122 68M120 56L130 62M128 52L138 58" stroke="#e5e7eb" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
