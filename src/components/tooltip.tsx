'use client';

import * as React from 'react';

import {cn} from '@/lib/utils';

interface TooltipContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const TooltipContext = React.createContext<TooltipContextType | undefined>(
  undefined,
);

/**
 * A provider for the tooltip context.
 */
const TooltipProvider = ({children}: {children: React.ReactNode}) => {
  return (
    <TooltipContext.Provider value={{open: false, setOpen: () => {}}}>
      {children}
    </TooltipContext.Provider>
  );
};
TooltipProvider.displayName = 'TooltipProvider';

/**
 * The root tooltip component.
 */
const Tooltip = ({children}: {children: React.ReactNode}) => {
  const [open, setOpen] = React.useState(false);

  const handleMouseEnter = () => setOpen(true);
  const handleMouseLeave = () => setOpen(false);
  const handleFocus = () => setOpen(true);
  const handleBlur = () => setOpen(false);

  const contextValue = React.useMemo(() => ({open, setOpen}), [open, setOpen]);

  return (
    <TooltipContext.Provider value={contextValue}>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className="relative inline-block"
      >
        {children}
      </div>
    </TooltipContext.Provider>
  );
};
Tooltip.displayName = 'Tooltip';

const useTooltip = () => {
  const context = React.useContext(TooltipContext);
  if (context === undefined) {
    throw new Error('useTooltip must be used within a TooltipProvider');
  }
  return context;
};

/**
 * The trigger element for the tooltip.
 */
const TooltipTrigger = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({className, ...props}, ref) => (
  <span ref={ref} className={cn('inline-block', className)} {...props} />
));
TooltipTrigger.displayName = 'TooltipTrigger';

/**
 * The content of the tooltip.
 */
const TooltipContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {sideOffset?: number}
>(({className, sideOffset = 4, ...props}, ref) => {
  const {open} = useTooltip();

  if (!open) return null;

  return (
    <div
      ref={ref}
      className={cn(
        'z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95',
        'absolute', // Positioning will need to be more dynamic based on sideOffset and trigger position
        className,
      )}
      style={{marginTop: sideOffset}} // Basic offset, can be improved
      {...props}
    />
  );
});
TooltipContent.displayName = 'TooltipContent';

export {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger};
