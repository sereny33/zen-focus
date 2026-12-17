import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/utils';

export function Eyebrow({ className, ...props }: ComponentProps<'p'>) {
  return (
    <p
      data-slot="eyebrow"
      className={cn(
        'm-0 font-mono text-xs font-semibold tracking-wider text-olive-muted',
        className,
      )}
      {...props}
    />
  );
}
