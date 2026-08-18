import React from 'react';

export const VibrantGeometricDiamond: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`absolute top-0 right-0 w-64 h-64 overflow-hidden pointer-events-none opacity-20 dark:opacity-10 ${className}`}>
    <div className="absolute -top-32 -right-32 w-64 h-64 border-8 border-[#2E7D32] rotate-45 flex items-center justify-center">
      <div className="w-48 h-48 border-4 border-[#D4A72C] flex items-center justify-center">
        <div className="w-32 h-32 border-2 border-[#2E7D32]"></div>
      </div>
    </div>
  </div>
);

export const SundaPatternBackground: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden opacity-5 ${className}`}>
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="sunda-kawung" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="0" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="0" cy="60" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 15 30 Q 30 15 45 30 Q 30 45 15 30 Z" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M 30 15 Q 45 30 30 45 Q 15 30 30 15 Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sunda-kawung)" />
    </svg>
  </div>
);

export const SundaMountainSilhouette: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none w-full overflow-hidden leading-none ${className}`}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="h-12 w-full opacity-20">
      <path
        d="M0,0 C150,90 350,-40 500,60 C650,140 900,-20 1200,40 L1200,120 L0,120 Z"
        fill="currentColor"
      />
    </svg>
  </div>
);

export const SundaCornerOrnament: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 40 40"
    className={`h-8 w-8 text-[#D4A72C]/40 ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M2 2 L38 2 L38 6 L6 6 L6 38 L2 38 Z" fill="currentColor" />
    <circle cx="12" cy="12" r="3" fill="currentColor" />
    <path d="M12 20 Q 20 20 20 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const SundaDivider: React.FC<{ title?: string; className?: string }> = ({ title, className = '' }) => (
  <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#2E7D32]/30 to-transparent" />
    <div className="flex items-center gap-1.5 text-[#D4A72C]">
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
      {title && (
        <span className="text-xs font-bold tracking-wider uppercase text-[#17221A] dark:text-[#FFF8E7]">
          {title}
        </span>
      )}
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
      </svg>
    </div>
    <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#2E7D32]/30 to-transparent" />
  </div>
);

