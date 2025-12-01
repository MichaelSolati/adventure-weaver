'use client';

import * as React from 'react';

import {ANY_IS_OK} from '@/lib/types';
import {cn} from '@/lib/utils';

/**
 * A visual separator component.
 */
const Separator = React.forwardRef<
  HTMLHRElement | HTMLDivElement,
  React.HTMLAttributes<HTMLHRElement | HTMLDivElement> & {
    orientation?: 'horizontal' | 'vertical';
    decorative?: boolean;
  }
>(
  (
    {className, orientation = 'horizontal', decorative = true, ...props},
    ref,
  ) => {
    const Comp = orientation === 'horizontal' ? 'hr' : 'div';
    return (
      <Comp
        ref={ref as ANY_IS_OK}
        role={decorative ? 'none' : 'separator'}
        aria-orientation={orientation}
        className={cn(
          'shrink-0 bg-border',
          orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]',
          className,
        )}
        {...props}
      />
    );
  },
);
Separator.displayName = 'Separator';

export {Separator};
