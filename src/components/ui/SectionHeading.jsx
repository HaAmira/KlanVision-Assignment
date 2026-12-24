/**
 * Consistent editorial section header used across all corporate homepage bands.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClasses = align === 'center' ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <p
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] mb-3 ${
            isDark ? 'text-neon-glow' : 'text-neon-cyan'
          }`}
        >
          <span
            aria-hidden="true"
            className={`inline-block h-px w-6 ${isDark ? 'bg-neon-glow' : 'bg-neon-cyan'}`}
          />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`text-3xl sm:text-4xl font-bold tracking-tight leading-[1.16] ${
          isDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[1.0625rem] leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
