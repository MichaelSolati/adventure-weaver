'use client';

'use client';

import {ChevronDown} from 'lucide-react';
import * as React from 'react';

import {cn} from '@/lib/utils';

/**
 * A vertical stacked set of interactive headings that each reveal a section of content.
 */
const Accordion = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({className, ...props}, ref) => (
  <div ref={ref} className={cn('w-full', className)} {...props} />
));
Accordion.displayName = 'Accordion';

/**
 * An item within the Accordion.
 */
const AccordionItem = React.forwardRef<
  HTMLDetailsElement,
  React.DetailsHTMLAttributes<HTMLDetailsElement> & {value?: string}
>(({className, ...props}, ref) => (
  <details ref={ref} className={cn('border-b', className)} {...props} />
));
AccordionItem.displayName = 'AccordionItem';

/**
 * The trigger for an AccordionItem. Clicking this toggles the content.
 */
const AccordionTrigger = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & {rightAdornment?: React.ReactNode}
>(({className, children, rightAdornment, ...props}, ref) => (
  <summary
    ref={ref}
    className={cn(
      'group flex flex-1 items-center justify-between py-4 font-medium transition-all hover:no-underline [&_svg]:rotate-0 [&_svg]:group-open:rotate-180',
      className,
    )}
    {...props}
  >
    <div className="flex flex-1 items-center">{children}</div>
    <div className="flex items-center">
      <ChevronDown className="h-4 w-4 shrink-0 text-secondary transition-transform duration-200 group-hover:text-primary" />
      {rightAdornment}
    </div>
  </summary>
));
AccordionTrigger.displayName = 'AccordionTrigger';

/**
 * The content of an AccordionItem.
 */
const AccordionContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({className, children, ...props}, ref) => (
  <div
    ref={ref}
    className={cn('overflow-hidden text-sm', className)}
    {...props}
  >
    <div className={cn('pb-4 pt-0', className)}>{children}</div>
  </div>
));
AccordionContent.displayName = 'AccordionContent';

export {Accordion, AccordionContent, AccordionItem, AccordionTrigger};
