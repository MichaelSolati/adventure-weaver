'use client';

import {Badge} from '@/components/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/tooltip';
import {Citation} from '@/lib/types';

/**
 * A tooltip component that displays a list of citations.
 * It shows the number of citations in a badge and expands to show links on hover.
 */
export const CitationTooltip = ({
  citations,
}: {
  citations: Citation[] | undefined;
}) => {
  if (!citations || citations.length === 0) return null;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <Badge variant="secondary" className="ml-2 cursor-pointer">
            {citations.length}
          </Badge>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
          <p className="mb-2 font-bold">References:</p>
          <ul className="space-y-2">
            {citations.map((citation, index) => (
              <li key={index}>
                <a
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate text-primary hover:underline"
                  title={citation.url}
                >
                  {new URL(citation.url).hostname}
                </a>
              </li>
            ))}
          </ul>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
