import type { Locale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/** Circular flags for the language switcher (Figma "Flag" 141:324). */
export function Flag({
  lang,
  className,
}: {
  lang: Locale;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn('size-4 shrink-0 overflow-hidden rounded-full', className)}
    >
      <defs>
        <clipPath id={`flag-${lang}`}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#flag-${lang})`}>
        {lang === 'en' ? (
          <>
            <rect width="24" height="24" fill="#1F3A75" />
            <rect
              x="-3.627"
              y="24.657"
              width="40"
              height="4.2"
              transform="rotate(-45 -3.627 24.657)"
              fill="#fff"
            />
            <rect
              x="-0.657"
              y="-3.627"
              width="40"
              height="4.2"
              transform="rotate(45 -0.657 -3.627)"
              fill="#fff"
            />
            <rect
              x="-2.637"
              y="25.647"
              width="40"
              height="1.4"
              transform="rotate(-45 -2.637 25.647)"
              fill="#C8102E"
            />
            <rect
              x="-1.647"
              y="-2.637"
              width="40"
              height="1.4"
              transform="rotate(45 -1.647 -2.637)"
              fill="#C8102E"
            />
            <rect y="8.5" width="24" height="7" fill="#fff" />
            <rect x="8.5" width="7" height="24" fill="#fff" />
            <rect y="9.9" width="24" height="4.2" fill="#C8102E" />
            <rect x="9.9" width="4.2" height="24" fill="#C8102E" />
          </>
        ) : lang === 'sr' ? (
          <>
            <rect width="24" height="8" fill="#C6363C" />
            <rect y="8" width="24" height="8" fill="#0C4076" />
            <rect y="16" width="24" height="8" fill="#fff" />
            <ellipse
              cx="8.5"
              cy="12"
              rx="2.5"
              ry="3"
              fill="#C6363C"
              stroke="#E8C26B"
              strokeWidth="0.6"
            />
          </>
        ) : (
          <>
            <rect width="24" height="8" fill="#fff" />
            <rect y="8" width="24" height="8" fill="#0039A6" />
            <rect y="16" width="24" height="8" fill="#D52B1E" />
          </>
        )}
        <circle
          cx="12"
          cy="12"
          r="11.5"
          fill="none"
          stroke="#22323F"
          strokeOpacity="0.16"
        />
      </g>
    </svg>
  );
}
