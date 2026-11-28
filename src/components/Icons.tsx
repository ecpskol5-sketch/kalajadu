import React from 'react';

export const TridentLogo: React.FC<{ className?: string; size?: number }> = ({ className = 'w-9 h-9', size }) => (
  <svg
    viewBox="0 0 100 120"
    fill="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="tridentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ef4444" />
        <stop offset="50%" stopColor="#dc2626" />
        <stop offset="100%" stopColor="#7f1d1d" />
      </linearGradient>
      <filter id="tridentGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <g filter="url(#tridentGlow)" fill="url(#tridentGrad)">
      {/* Central Blade */}
      <path d="M50 2 L58 35 L54 48 L46 48 L42 35 Z" />
      <path d="M50 8 L54 32 L50 36 L46 32 Z" fill="#f87171" opacity="0.6" />
      {/* Left Prongs */}
      <path d="M44 48 C36 44 26 36 20 22 C22 28 27 38 34 46 C24 40 14 36 6 38 C14 46 26 56 42 56 Z" />
      {/* Right Prongs */}
      <path d="M56 48 C64 44 74 36 80 22 C78 28 73 38 66 46 C76 40 86 36 94 38 C86 46 74 56 58 56 Z" />
      {/* Central Skull Ornament */}
      <circle cx="50" cy="58" r="7" />
      <ellipse cx="48" cy="57" rx="1.5" ry="2" fill="#000" />
      <ellipse cx="52" cy="57" rx="1.5" ry="2" fill="#000" />
      <path d="M47 62 L53 62 L52 64 L48 64 Z" fill="#000" />
      {/* Shaft & Binding Cords */}
      <rect x="47" y="66" width="6" height="30" rx="1" />
      {/* Ring at bottom */}
      <circle cx="50" cy="104" r="10" stroke="url(#tridentGrad)" strokeWidth="4" fill="none" />
    </g>
  </svg>
);

export const YantraIcon: React.FC<{ className?: string; size?: number }> = ({ className = 'w-7 h-7', size }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    stroke="currentColor"
    className={className}
    style={size ? { width: size, height: size } : undefined}
    aria-hidden="true"
  >
    <circle cx="50" cy="50" r="46" strokeWidth="2.5" strokeDasharray="3 3" />
    <circle cx="50" cy="50" r="41" strokeWidth="2" />
    {/* Upward triangle */}
    <polygon points="50,15 82,70 18,70" strokeWidth="2" />
    {/* Downward triangle */}
    <polygon points="50,85 82,30 18,30" strokeWidth="2" />
    {/* Center bindu */}
    <circle cx="50" cy="50" r="4" fill="currentColor" />
  </svg>
);

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.72 14.82 12.16 15.87C14.19 16.75 14.6 16.57 15.05 16.53C15.5 16.49 16.49 15.94 16.7 15.36C16.9 14.78 16.9 14.28 16.84 14.18C16.78 14.07 16.62 14.01 16.38 13.89C16.14 13.77 14.95 13.19 14.73 13.11C14.51 13.03 14.35 12.99 14.19 13.23C14.03 13.48 13.57 14.01 13.43 14.18C13.29 14.34 13.15 14.36 12.91 14.24C12.67 14.12 11.89 13.87 10.97 13.05C10.25 12.41 9.76 11.62 9.62 11.38C9.48 11.14 9.61 11.01 9.73 10.89C9.84 10.78 9.97 10.6 10.1 10.45C10.22 10.3 10.26 10.19 10.34 10.03C10.42 9.87 10.38 9.73 10.32 9.61C10.26 9.49 9.8 8.35 9.6 7.89C9.42 7.43 9.23 7.5 9.09 7.49C8.95 7.49 8.79 7.48 8.63 7.48L8.53 7.33Z" />
  </svg>
);

export const TridentDivider: React.FC<{ title?: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="flex items-center justify-center gap-3 my-4">
    <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-r from-transparent via-red-800 to-red-600" />
    <span className="text-red-500 font-cinzel text-lg tracking-widest flex items-center gap-2">
      <span className="text-red-600 text-sm">🔱</span>
      {title && <span className="font-semibold text-xs tracking-[0.25em] uppercase text-red-400">{title}</span>}
      <span className="text-red-600 text-sm">🔱</span>
    </span>
    <div className="h-[1px] w-12 sm:w-24 bg-gradient-to-l from-transparent via-red-800 to-red-600" />
  </div>
);
