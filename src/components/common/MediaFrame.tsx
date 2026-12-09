import React, { useState } from 'react';
import { resolveAssetUrl } from '../../utils/portfolioLogic';

interface MediaFrameProps {
  src?: string;
  alt: string;
  title?: string;
  category?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  variant?: 'project' | 'product' | 'service' | 'portrait';
}

export function MediaFrame({
  src = '',
  alt,
  title = '',
  category = '',
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = 'object-cover',
  eager = false,
  variant = 'project',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);
  const resolved = src ? resolveAssetUrl(src, import.meta.env.BASE_URL || './') : '';
  const showImage = Boolean(resolved) && !failed;

  if (showImage) {
    return (
      <div className={`relative overflow-hidden bg-[#15100E] ${aspectClass} ${className}`}>
        <img
          src={resolved}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#15100E] p-6 ${aspectClass} ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 22% 28%, rgba(255, 107, 36, 0.22), transparent 56%), radial-gradient(circle at 82% 78%, rgba(201, 74, 28, 0.14), transparent 52%)',
      }}
    >
      {/* Subtle architectural SVG motif matching creative discipline */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 200"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        fill="none"
      >
        {variant === 'service' || variant === 'portrait' ? (
          <>
            <circle cx="160" cy="100" r="64" stroke="#FF6B24" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx="160" cy="100" r="38" stroke="#F8F4F0" strokeOpacity="0.2" strokeWidth="1" />
            <line x1="28" y1="100" x2="292" y2="100" stroke="#F8F4F0" strokeOpacity="0.12" strokeWidth="1" />
            <line x1="160" y1="18" x2="160" y2="182" stroke="#F8F4F0" strokeOpacity="0.12" strokeWidth="1" />
          </>
        ) : variant === 'product' ? (
          <>
            <rect x="44" y="28" width="232" height="144" stroke="#FF6B24" strokeOpacity="0.35" strokeWidth="1" />
            <rect x="64" y="46" width="192" height="108" stroke="#F8F4F0" strokeOpacity="0.15" strokeWidth="1" />
            <line x1="44" y1="28" x2="276" y2="172" stroke="#FF6B24" strokeOpacity="0.18" strokeWidth="1" />
          </>
        ) : (
          <>
            <rect x="24" y="24" width="272" height="152" stroke="#F8F4F0" strokeOpacity="0.14" strokeWidth="1" />
            <path d="M24 52 H46 M24 24 V46 M296 52 H274 M296 24 V46 M24 148 H46 M24 176 V154 M296 148 H274 M296 176 V154" stroke="#FF6B24" strokeOpacity="0.65" strokeWidth="1.25" />
            <circle cx="160" cy="100" r="28" stroke="#FF6B24" strokeOpacity="0.45" strokeWidth="1" />
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A69A92]">
        <span>{category || 'Studio Frame'}</span>
        <span className="font-mono-tabular text-[#FF6B24]">EH</span>
      </div>

      <div className="relative z-10">
        {title && (
          <p className="font-serif-editorial italic text-lg text-[#F8F4F0]/90 line-clamp-2">
            {title}
          </p>
        )}
      </div>
    </div>
  );
}
