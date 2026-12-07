'use client';

import { Chevron } from '@/components/brand/icons';
import { SmartLink } from '@/components/brand/smart-link';
import { useLocale } from '@/components/site/locale-provider';
import { cn } from '@/lib/utils';

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  const { copy } = useLocale();
  const all: Crumb[] = [{ label: copy.ui.breadcrumbHome, href: '/' }, ...items];
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn('flex items-center text-caption', className)}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && <Chevron className="size-2.5 -rotate-90 opacity-60" />}
            {c.href && i < all.length - 1 ? (
              <SmartLink
                href={c.href}
                className="opacity-75 transition-opacity hover:opacity-100"
              >
                {c.label}
              </SmartLink>
            ) : (
              <span aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
