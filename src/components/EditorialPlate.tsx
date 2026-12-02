import { useState } from 'react';

interface EditorialPlateProps {
  image?: string;
  alt: string;
  title: string;
  index: string;
  categoryLabel: string;
  plateTheme?: 'web' | 'mobile' | 'seo' | 'marketing';
  plateHighlight?: string;
  plateSublabel?: string;
  aspectClass?: string;
  priority?: boolean;
}

export default function EditorialPlate({
  image,
  alt,
  title,
  index,
  categoryLabel,
  plateTheme = 'web',
  plateHighlight,
  plateSublabel,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialPlateProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#1D1D1D]`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden dark-surface-sheen flex flex-col justify-between p-6 sm:p-7 select-none text-white`}
      role="img"
      aria-label={alt}
    >
      {/* Clean geometric blueprint SVG with warm orange accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        className="absolute inset-0 w-full h-full text-[#FD853A]/20 pointer-events-none"
        fill="none"
      >
        <line x1="0" y1="80" x2="400" y2="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <line x1="0" y1="220" x2="400" y2="220" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />

        {plateTheme === 'web' && (
          <>
            <rect x="48" y="42" width="304" height="216" rx="16" stroke="currentColor" strokeWidth="1.5" />
            <line x1="48" y1="86" x2="352" y2="86" stroke="currentColor" strokeWidth="1.2" />
            <rect x="68" y="106" width="120" height="128" rx="10" stroke="currentColor" strokeWidth="1.2" />
            <rect x="206" y="106" width="126" height="56" rx="10" stroke="currentColor" strokeWidth="1.2" />
            <rect x="206" y="178" width="126" height="56" rx="10" stroke="currentColor" strokeWidth="1.2" />
          </>
        )}

        {plateTheme === 'mobile' && (
          <>
            <rect x="134" y="24" width="132" height="252" rx="26" stroke="currentColor" strokeWidth="1.5" />
            <line x1="178" y1="42" x2="222" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <rect x="150" y="64" width="100" height="72" rx="12" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="200" cy="196" r="34" stroke="currentColor" strokeWidth="1.3" />
          </>
        )}

        {plateTheme === 'seo' && (
          <>
            <path
              d="M 48 232 L 116 196 L 184 176 L 252 118 L 348 56"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="116" cy="196" r="5" fill="currentColor" />
            <circle cx="184" cy="176" r="5" fill="currentColor" />
            <circle cx="252" cy="118" r="5" fill="currentColor" />
            <circle cx="348" cy="56" r="6" fill="currentColor" />
          </>
        )}

        {plateTheme === 'marketing' && (
          <>
            <polygon points="72,48 328,48 286,120 114,120" stroke="currentColor" strokeWidth="1.4" />
            <polygon points="118,134 282,134 252,194 148,194" stroke="currentColor" strokeWidth="1.4" />
            <polygon points="154,208 246,208 226,256 174,256" stroke="currentColor" strokeWidth="1.4" />
          </>
        )}
      </svg>

      {/* Top Row */}
      <div className="relative z-10 flex items-center justify-between text-xs text-white/75">
        <span className="font-medium">{categoryLabel}</span>
        <span className="text-[#FD853A] font-bold tabular-nums">پروژه {index}</span>
      </div>

      {/* Center Focal Stat */}
      <div className="relative z-10 my-auto py-4 text-center">
        {plateHighlight ? (
          <>
            <div className="text-4xl sm:text-5xl font-black text-[#FD853A] tabular-nums tracking-tight">
              {plateHighlight}
            </div>
            {plateSublabel && (
              <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-[250px] mx-auto leading-relaxed">
                {plateSublabel}
              </p>
            )}
          </>
        ) : (
          <div className="text-xl font-bold text-white max-w-[260px] mx-auto leading-snug">
            {title}
          </div>
        )}
      </div>

      {/* Bottom Row */}
      <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-white/60">
        <span className="truncate max-w-[75%]">{title}</span>
        <span className="shrink-0 text-[#FEB273]">مطالعه موردی</span>
      </div>
    </div>
  );
}
