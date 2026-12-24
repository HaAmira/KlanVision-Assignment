/**
 * Minimal geometric corporate wordmark for Neon Global Trade.
 * Uses clean architectural shapes (no heavy glow clichés) to convey precision & global routing.
 */
export default function Logo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-white' : 'text-navy-900';
  const subText = isLight ? 'text-slate-300' : 'text-slate-500';
  const markBg = isLight ? '#0f294a' : '#0b1f3a';
  const markBorder = isLight ? 'rgba(34, 211, 238, 0.35)' : 'rgba(11, 31, 58, 0.12)';
  const accent = isLight ? '#22d3ee' : '#0891b2';

  return (
    <span className={`group inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 ease-out group-hover:scale-105"
      >
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="8"
          fill={markBg}
          stroke={markBorder}
          strokeWidth="1.5"
        />
        {/* Crisp stylized N trade-lane vector */}
        <path
          d="M12 28V12L28 28V12"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <circle cx="28" cy="12" r="2.75" fill={accent} />
        <circle cx="12" cy="28" r="2" fill={accent} fillOpacity="0.8" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.18rem] font-extrabold tracking-[0.06em] uppercase ${primaryText}`}
        >
          Neon
        </span>
        <span className={`text-[0.65rem] font-semibold tracking-[0.18em] uppercase ${subText} mt-1`}>
          Global Trade
        </span>
      </span>
    </span>
  );
}
