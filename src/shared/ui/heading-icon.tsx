import type { ComponentProps } from 'react';
import { cn } from '@/shared/lib/utils';

export function HeadingIcon({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="heading-icon"
      className={cn(
        'grid size-[31px] shrink-0 place-items-center rounded-[9px] bg-olive-tint text-olive-accent',
        className,
      )}
      {...props}
    />
  );
}
