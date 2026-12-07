import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.3,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
} as const;

export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M13 8H3M7 4 3 8l4 4" />
    </svg>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  );
}

export function Chevron(props: IconProps) {
  return (
    <svg viewBox="0 0 10 6" width={10} height={6} {...base} {...props}>
      <path d="M1 1l4 4 4-4" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width={20} height={20} {...base} {...props}>
      <path d="M4 7.5h12M4 12.5h12" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width={20} height={20} {...base} {...props}>
      <path d="m5 5 10 10M15 5 5 15" />
    </svg>
  );
}

export function Pause(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M6 4v8M10 4v8" />
    </svg>
  );
}

export function Play(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width={16} height={16} {...base} {...props}>
      <path d="M5.5 4v8l6-4-6-4Z" />
    </svg>
  );
}

/** Programme icons (Figma Card/Programme). Drawn to animate on hover. */
export function ProgrammeGlyph({
  name,
  ...props
}: IconProps & { name: 'clipboard' | 'drop' | 'heart' | 'moon' | 'dumbbell' }) {
  const paths: Record<typeof name, string[]> = {
    clipboard: [
      'M8 4.5h8a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1Z',
      'M10 3.5h4v2.5h-4z',
      'M9.5 10h5M9.5 13h5M9.5 16h3',
    ],
    drop: [
      'M12 3.5c3 4 5.5 7.2 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 10.7 9 7.5 12 3.5Z',
      'M9.5 15a2.6 2.6 0 0 0 2.5 2',
    ],
    heart: [
      'M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4Z',
      'M7.5 12.5h2.6l1.2-2 1.8 4 1.2-2h2.2',
    ],
    moon: ['M17.5 14.5A7 7 0 0 1 9.5 6.5a7 7 0 1 0 8 8Z'],
    dumbbell: ['M4 12h16', 'M6.5 8.5v7M9 7.5v9M15 7.5v9M17.5 8.5v7'],
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      {...base}
      strokeWidth={1.2}
      {...props}
    >
      {paths[name].map((d) => (
        <path key={d} d={d} pathLength={1} className="glyph-path" />
      ))}
    </svg>
  );
}
