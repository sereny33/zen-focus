import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/utils';

export function SectionLabel({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="section-label"
      className={cn(
        'flex items-center justify-between font-mono text-xs font-semibold tracking-wider text-olive-subtle',
        className,
      )}
      {...props}
    />
  );
}
