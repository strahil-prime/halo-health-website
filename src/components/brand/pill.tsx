import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { SmartLink } from './smart-link';

/**
 * The CADIEUX pill button (Figma "Button"). On hover the label rolls up and
 * a fresh copy rolls in from below; on press it gives a little.
 */
export const pillVariants = cva(
  'group/pill relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full whitespace-nowrap transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-brand select-none active:scale-[0.97] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        /** Navy on light grounds. */
        solid:
          'bg-navy text-cream hover-fine:bg-[#2c4050] hover-fine:shadow-[0_14px_34px_-16px_rgb(34_50_63/0.7)]',
        /** Cream on photographs and navy. */
        cream:
          'bg-cream text-navy hover-fine:bg-white hover-fine:shadow-[0_14px_34px_-14px_rgb(0_0_0/0.45)]',
        /** Hairline, takes the text colour. */
        outline: 'border border-current text-current hover-fine:bg-current/8',
        /** Hairline on photographs. */
        glass:
          'border border-cream/90 text-cream backdrop-blur-[2px] hover-fine:bg-cream/14',
      },
      size: {
        lg: 'h-12 px-[22px] text-base',
        md: 'h-10 px-4 text-label',
        sm: 'h-9 px-3.5 text-label',
      },
    },
    defaultVariants: { variant: 'solid', size: 'lg' },
  },
);

export type PillVariants = VariantProps<typeof pillVariants>;

/** The rolling label. Screen readers read it once. */
export function RollLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative block overflow-hidden leading-[1.28]">
      <span className="block transition-transform duration-500 ease-brand group-hover/pill:-translate-y-full motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-brand group-hover/pill:translate-y-0 motion-reduce:transition-none"
      >
        {children}
      </span>
    </span>
  );
}

export function Pill({
  href,
  children,
  variant,
  size,
  className,
  icon,
  ...rest
}: PillVariants & {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  'aria-label'?: string;
}) {
  return (
    <SmartLink
      href={href}
      className={cn(
        pillVariants({ variant, size }),
        icon && 'gap-2',
        className,
      )}
      {...rest}
    >
      <RollLabel>{children}</RollLabel>
      {icon}
    </SmartLink>
  );
}
