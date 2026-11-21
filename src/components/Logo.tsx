import Link from 'next/link';

interface LogoProps {
  variant?: 'full' | 'mark' | 'vertical';
  className?: string;
  href?: string;
}

export function LogoMark({size = 38}: {size?: number}) {
  return (
    <svg
      className="logo-mark-svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="64" height="64" className="logo-svg-bg" rx="6" />
      <rect x="4" y="4" width="56" height="56" className="logo-svg-rule-outer" strokeWidth="1.5" rx="3" />
      <rect x="7" y="7" width="50" height="50" className="logo-svg-rule-inner" strokeWidth="1" rx="2" />
      <g className="logo-svg-peel" strokeWidth="0.5">
        <path d="M 20 18 Q 32 14 44 18 L 46 36 Q 32 40 18 36 Z" />
        <path
          d="M 29 22 L 35 22 L 35 25 L 33 25 L 33 30 L 35 30 L 35 33 L 29 33 L 29 30 L 31 30 L 31 25 L 29 25 Z"
          className="logo-svg-monogram"
        />
        <rect x="30" y="37" width="4" height="19" className="logo-svg-handle" rx="1" />
        <path d="M 14 26 Q 10 23 13 19 Q 17 21 15 26 Z" className="logo-svg-wheat-accent" />
        <path d="M 50 26 Q 54 23 51 19 Q 47 21 49 26 Z" className="logo-svg-wheat-accent" />
        <path d="M 13 33 Q 9 30 11 27 Q 15 28 14 33 Z" className="logo-svg-wheat-paper" />
        <path d="M 51 33 Q 55 30 53 27 Q 49 28 50 33 Z" className="logo-svg-wheat-paper" />
      </g>
    </svg>
  );
}

export function Logo({variant = 'full', className = '', href = '/'}: LogoProps) {
  const content = (
    <span className={`brand-lockup notranslate ${className}`} translate="no">
      <LogoMark />
      {variant !== 'mark' && (
        <span className="brand-text-block notranslate" translate="no">
          <span className="brand-wordmark notranslate" translate="no">IMPASTARIO</span>
          <span className="brand-tagline notranslate" translate="no">Registro dell’Impasto</span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="brand-link" aria-label="Impastario Home">
        {content}
      </Link>
    );
  }

  return content;
}
