import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Small label with a dot, above headlines (Figma "Eyebrow"). */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn('flex items-center gap-2 text-label', className)}>
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      {children}
    </p>
  );
}
