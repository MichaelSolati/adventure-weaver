'use client';

import {Compass} from 'lucide-react';

interface AdventureLoadingProps {
  /** The message to display while loading. */
  message: string;
}

/**
 * A loading component with a spinning compass icon.
 */
export function AdventureLoading({message}: AdventureLoadingProps) {
  return (
    <div className="flex h-64 flex-col items-center justify-center text-center duration-500 animate-in fade-in-50">
      <div className="flex items-center space-x-4">
        <Compass className="h-8 w-8 animate-spin text-secondary [animation-duration:3s]" />
        <p className="font-headline text-xl text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}
